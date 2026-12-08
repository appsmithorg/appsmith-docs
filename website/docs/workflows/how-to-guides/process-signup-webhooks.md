---
description: Accept signup events through a webhook, store a contact in PostgreSQL, and send a welcome email.
title: Process Signup Webhooks
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Process Signup Webhooks</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

Use a webhook to start a workflow when another system reports a new signup. This example stores a contact in PostgreSQL, sends a welcome email, and records whether the email query completed.

:::important Deploy workflow changes
Saving edits or running a test in the editor does not publish the workflow. After changing workflow code or queries, select **Deploy** before starting a run from an app, webhook, or schedule. Deploy again after each later change. See [Deploy workflow changes](/workflows#deploy-workflow-changes).
:::

## Prerequisites

- Meet the [workflow prerequisites](/workflows#before-you-begin) and complete the [first-workflow tutorial](/workflows/tutorials/create-workflow).
- Configure PostgreSQL and SMTP datasources in the workspace.
- Have a REST client or terminal and an email address you control.

## Prepare a contacts table

Run this SQL once in your PostgreSQL datasource:

```sql
CREATE TABLE public.workflow_demo_contacts (
  email text PRIMARY KEY,
  name text NOT NULL,
  welcome_sent boolean NOT NULL DEFAULT false
);
```

Create a workflow named `Welcome_New_Contact`.

## Create workflow queries

### upsertContact

Add a PostgreSQL query named `upsertContact`, with prepared statements enabled:

```sql
INSERT INTO public.workflow_demo_contacts (email, name)
VALUES ({{this.params.email}}, {{this.params.name}})
ON CONFLICT (email) DO UPDATE
SET name = EXCLUDED.name
RETURNING email, name, welcome_sent;
```

This returns an array containing the new or existing contact. Updating a contact's name does not reset `welcome_sent`.

### sendWelcomeEmail

Add an SMTP query named `sendWelcomeEmail`:

<!-- vale Google.OptionalPlurals = NO -->

| Field | Value |
| --- | --- |
| From email | Your provider-approved sender address. |
| To email(s) | `{{this.params.email}}` |
| Subject | `Welcome!` |
| Body type | `Plain text` |
| Body | `Hello {{this.params.name}}, thanks for signing up.` |

<!-- vale Google.OptionalPlurals = YES -->

### markWelcomeSent

Add a PostgreSQL query named `markWelcomeSent`:

```sql
UPDATE public.workflow_demo_contacts
SET welcome_sent = true
WHERE email = {{this.params.email}}
RETURNING email, welcome_sent;
```

## Add processing logic

Replace **Main** with:

```javascript
export default {
  async executeWorkflow(data) {
    if (typeof data?.email !== "string" || !data.email.trim() ||
        typeof data?.name !== "string" || !data.name.trim()) {
      throw new Error("Provide email and name in the signup event.");
    }

    const rows = await upsertContact.run({
      email: data.email.trim().toLowerCase(),
      name: data.name.trim()
    });
    const contact = rows[0];
    if (!contact) {
      throw new Error("The contact query did not return a row.");
    }

    if (contact.welcome_sent) {
      console.log("Welcome email already recorded as sent.");
      return true;
    }

    await sendWelcomeEmail.run({ email: contact.email, name: contact.name });
    const updated = await markWelcomeSent.run({ email: contact.email });
    if (updated.length !== 1) {
      throw new Error("Could not record the welcome email result.");
    }
    return true;
  }
};
```

A repeated event updates the name but skips the email if `welcome_sent` is already true. The email and database update are separate operations: concurrent events, or a failure after email delivery but before recording it, can still cause duplicate messages. Use your source system's event IDs and a concurrency or delivery mechanism if you need stronger deduplication.

## Enable and call the webhook

1. Open workflow settings and enable **Webhook trigger**.
2. Copy the generated URL and deploy the workflow.
3. Send an HTTP `POST` with `Content-Type: application/json` and this body. Replace the email address with your own:

```json
{
  "email": "you@example.com",
  "name": "Alex"
}
```

With `WORKFLOW_WEBHOOK_URL` set to your copied URL, an example request is:

```bash
curl --request POST "$WORKFLOW_WEBHOOK_URL" \
  --header 'Content-Type: application/json' \
  --data '{"email":"you@example.com","name":"Alex"}'
```

Use the returned run ID to inspect **Run History**. A successful trigger response confirms that processing started; check the run, contact row, and inbox for the final outcome.

Once the test succeeds, configure your signup system to send its event to the webhook URL. Map its payload to the `email` and `name` fields, or adapt the workflow to the actual payload shape. Protect the generated URL because it contains a credential.

## Test outcomes

| Test | Expected outcome |
| --- | --- |
| New email and name | Contact saved, welcome email sent, `welcome_sent` set to true. |
| Same email after a successful run | Name updated; no second welcome email. |
| Missing name or email | Run fails before the database query. |
| SMTP failure | Contact remains with `welcome_sent = false`; investigate the error before retrying. |

## Troubleshooting

- **Input validation fails:** Inspect the source system's JSON. Some services nest signup details under another property.
- **Email is not sent again during testing:** The contact is already marked as welcomed. Use another test address or reset only that demo record.
- **Database or SMTP query fails:** Inspect the failed activity in [Run History](/workflows/reference/run-history).

## See also

- [Workflow Triggers](/workflows/reference/workflow-triggers) for webhook configuration and custom responses.
- [Pass Parameters to Workflows](/workflows/reference/pass-parameters-to-workflows) for input mapping.
