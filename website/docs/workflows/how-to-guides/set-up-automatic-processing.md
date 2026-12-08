---
description: Create a reproducible refund-request example with PostgreSQL queries, business rules, and SMTP notifications.
title: Set Up Automatic Processing
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Set Up Automatic Processing</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

This guide shows how to record refund decisions automatically. Requests below $10 are approved; requests of $10 or more are marked **Needs approval**. The workflow reads the amount from the database, updates the request, and emails the customer.

The example records a decision in a demo table. To transfer money, integrate your payment provider separately after approval. Use [Create Approval Workflow](/workflows/how-to-guides/create-approval-workflow) to extend the same example with a human decision.

:::important Deploy workflow changes
Saving edits or running a test in the editor does not publish the workflow. After changing workflow code or queries, select **Deploy** before starting a run from an app, webhook, or schedule. Deploy again after each later change. See [Deploy workflow changes](/workflows#deploy-workflow-changes).
:::

## Prerequisites

- Meet the [workflow prerequisites](/workflows#before-you-begin) and complete the [first-workflow tutorial](/workflows/tutorials/create-workflow).
- Connect a [PostgreSQL datasource](/connect-data/reference/querying-postgres) for the demo data and an [SMTP datasource](/connect-data/reference/using-smtp) for notifications.
- Use a test database and email addresses you control.

The PostgreSQL datasource below stores your example business data. It is separate from Appsmith's instance database configuration.

## Prepare sample data

Create and run a PostgreSQL query with this SQL. Replace all three email addresses with addresses where you can receive test messages:

```sql
CREATE TABLE public.workflow_demo_orders (
  order_id text PRIMARY KEY,
  amount numeric(10, 2) NOT NULL CHECK (amount >= 0),
  customer_email text NOT NULL,
  status text NOT NULL DEFAULT 'Pending'
);

INSERT INTO public.workflow_demo_orders
  (order_id, amount, customer_email)
VALUES
  ('ORD-1001', 9.00, 'you@example.com'),
  ('ORD-1002', 49.00, 'you@example.com'),
  ('ORD-1003', 25.00, 'you@example.com');
```

Run this setup once. Each row represents a refund request awaiting a decision.

## Create workflow queries

Create a workflow named `Process_Refund_Request`. Add the following queries using the PostgreSQL datasource. Keep prepared statements enabled.

### getOrderDetails

```sql
SELECT order_id, amount, customer_email, status
FROM public.workflow_demo_orders
WHERE order_id = {{this.params.order_id}};
```

A PostgreSQL SELECT query returns an array of rows. The workflow below uses the first row and handles a missing order.

### updateOrderStatus

```sql
UPDATE public.workflow_demo_orders
SET status = {{this.params.status}}
WHERE order_id = {{this.params.order_id}}
  AND status IN ('Pending', 'Needs approval')
RETURNING order_id, status;
```

The condition prevents a request already marked **Approved** or **Rejected** from being changed by this query. It does not make the whole workflow a database transaction.

### notifyCustomer

Create an SMTP query named `notifyCustomer`:

<!-- vale Google.OptionalPlurals = NO -->

| Field | Value |
| --- | --- |
| From email | Your provider-approved sender address. |
| To email(s) | `{{this.params.customer_email}}` |
| Subject | `Refund request {{this.params.order_id}}: {{this.params.status}}` |
| Body type | `Plain text` |
| Body | `Your refund request {{this.params.order_id}} is {{this.params.status}}. {{this.params.reason}}` |

<!-- vale Google.OptionalPlurals = YES -->

## Configure automated processing

Replace **Main** with:

```javascript
export default {
  async executeWorkflow(data) {
    if (typeof data?.order_id !== "string" || !data.order_id.trim()) {
      throw new Error("Provide order_id in the workflow input.");
    }

    const rows = await getOrderDetails.run({ order_id: data.order_id });
    const order = rows[0];
    if (!order) {
      throw new Error("Order not found.");
    }
    if (order.status !== "Pending") {
      throw new Error("This request has already been processed.");
    }

    const amount = Number(order.amount);
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error("The order amount is invalid.");
    }

    const status = amount < 10 ? "Approved" : "Needs approval";
    const updated = await updateOrderStatus.run({
      order_id: order.order_id,
      status
    });
    if (updated.length !== 1) {
      throw new Error("The request changed before it could be updated.");
    }

    await notifyCustomer.run({
      order_id: order.order_id,
      customer_email: order.customer_email,
      status,
      reason: ""
    });
    console.log("Refund request decision recorded:", status);
    return true;
  }
};
```

The caller supplies only an order ID. The workflow retrieves the amount and recipient from the database.

## Test and deploy

Run the following test input in the editor:

```json
{
  "order_id": "ORD-1001"
}
```

Verify these outcomes:

| Test | Expected outcome |
| --- | --- |
| `ORD-1001` ($9) | Status becomes **Approved** and a notification is sent. |
| `ORD-1002` ($49) | Status becomes **Needs approval** and a notification is sent. This version does not pause for a reviewer. |
| An unknown order ID | Run fails before updating a record or sending email. |
| `{}` | Run fails with an input validation error. |
| A request already processed | Run fails before sending another notification. |

To repeat a demo, reset only that test row's status to `Pending` in the database. Select **Deploy**, then [trigger the workflow from an app](/workflows/how-to-guides/trigger-workflow-from-appsmith-app) or a [webhook](/workflows/reference/workflow-triggers#webhook-trigger) with the same JSON input.

## Troubleshooting

- **Order not found:** Confirm the order ID and that the datasource points to the database where you created the demo table.
- **Email fails after the update:** The database change is already committed. Inspect the failure and resend the notification separately; rerunning the workflow does not roll back the earlier change.
- **A request needs review:** Follow [Create Approval Workflow](/workflows/how-to-guides/create-approval-workflow) to add the approval step.

For production, define how to handle concurrent requests and recover partial failures across database, payment, and notification operations.

## See also

- [Pass Parameters to Workflows](/workflows/reference/pass-parameters-to-workflows).
- [Debug Workflows](/workflows/how-to-guides/debug-workflow).
