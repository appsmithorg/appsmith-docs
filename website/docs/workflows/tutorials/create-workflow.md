---
description: Build and deploy a workflow that sends an email through your SMTP datasource, then trigger it with a webhook.
title: Create Your First Workflow
sidebar_label: Build Your First Workflow
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Create Your First Workflow</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

In this tutorial, you will create a workflow that accepts an email address and sends a notification. You will configure your own SMTP datasource, test the workflow, and start a deployed run through a webhook.

For an introduction to triggers, queries, and runs, see the [Workflows Overview](/workflows).

:::important Deploy workflow changes
Saving edits or running a test in the editor does not publish the workflow. After changing workflow code or queries, select **Deploy** before starting a run from an app, webhook, or schedule. Deploy again after each later change. See [Deploy workflow changes](/workflows#deploy-workflow-changes).
:::

## Before you begin

- Check the [workflow prerequisites](/workflows#before-you-begin).
- Have SMTP connection details and a sender address that your email provider allows you to use. See [SMTP](/connect-data/reference/using-smtp).
- Have an email address where you can receive the test message and a REST client or terminal for making an HTTP request.

## Create workflow

1. In your workspace, select **Create New** > **Workflow**.
2. Name the workflow `Send_Email`.
3. Open the **Main** JS object. Its `executeWorkflow(data)` function is the entry point. The `data` object contains the input supplied when a run starts.

You will add a query to send the email, then call that query from `executeWorkflow`.

## Add processing logic

### Configure the email query

1. Add an [SMTP datasource](/connect-data/reference/using-smtp#connection-parameters) in your workspace using your provider's host, port, username, and password.
2. In the workflow, create a query using that datasource and name it `qs_send_email`.
3. Configure the query:

<!-- vale Google.OptionalPlurals = NO -->

| Field | Value |
| --- | --- |
| From email | A sender address allowed by your SMTP provider. |
| To email(s) | `{{this.params.email}}` |
| Subject | `Hello from Appsmith Workflows` |
| Body type | `Plain text` |
| Body | `Your workflow sent this notification successfully.` |

<!-- vale Google.OptionalPlurals = YES -->

The query reads `this.params.email` from the object passed to its `.run()` call.

### Call the query

Replace the code in **Main** with:

```javascript
export default {
  async executeWorkflow(data) {
    if (typeof data?.email !== "string" || !data.email.trim()) {
      throw new Error("Provide an email address in the workflow input.");
    }

    await qs_send_email.run({ email: data.email.trim() });
    console.log("Email query completed.");
    return true;
  }
};
```

Await the email query so the workflow waits for it to complete. If the query fails, let the error propagate so the run is marked as failed.

### Test in the editor

1. Open the test values for **Main.executeWorkflow** using **Run**.
2. Enter the following JSON, replacing the address with your own:

```json
{
  "email": "you@example.com"
}
```

3. Run the function and check its run details. Verify that the query completes and the message arrives in your inbox.
4. Test with `{}`. The run should fail with the input validation message before sending an email.

For help with test values and logs, see [Debug Workflows](/workflows/how-to-guides/debug-workflow).

## Enable Webhook trigger

1. Open the workflow settings using the gear icon.
2. Enable **Webhook trigger** and copy the generated URL.
3. Select **Deploy** to publish the workflow.

The generated URL includes a credential. Store it with your integration's configuration and avoid placing it in public source code. If you regenerate the URL, update the system that calls it.

## Test workflow

Send an HTTP `POST` request to the generated webhook URL with a JSON body:

```json
{
  "email": "you@example.com"
}
```

For example, set `WORKFLOW_WEBHOOK_URL` in your terminal to the URL you copied, then run:

```bash
curl --request POST "$WORKFLOW_WEBHOOK_URL" \
  --header 'Content-Type: application/json' \
  --data '{"email":"you@example.com"}'
```

Replace the example email address before sending the request. With the default webhook response, the response data contains a `workflowRunId` identifying the new run.

Open **Run History**, locate the run, and verify that it completes. Check your inbox for the notification. A response containing a run ID confirms that the run started; use run history to check whether processing succeeded.

## Next steps

- [Trigger the workflow from an Appsmith app](/workflows/how-to-guides/trigger-workflow-from-appsmith-app).
- [Run a daily sales report on a schedule](/workflows/how-to-guides/send-scheduled-reports).
- [Create a webhook-driven signup workflow](/workflows/how-to-guides/process-signup-webhooks).
- [Apply business rules to refund requests](/workflows/how-to-guides/set-up-automatic-processing), then [add human approvals](/workflows/how-to-guides/create-approval-workflow).
