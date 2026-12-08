---
description: Extend a refund-request workflow with automatic decisions, human approval, database updates, and customer notifications.
title: Create Approval Workflow
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Create Approval Workflow</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

This guide extends the [automatic processing example](/workflows/how-to-guides/set-up-automatic-processing) into a refund-request workflow with two paths:

- Requests below $10 are approved automatically.
- Requests of $10 or more pause until an assigned approver chooses **Approve** or **Reject** in an Appsmith app.

Both paths record the decision and notify the customer. The demo updates a database record; integrate a payment provider separately if you need to issue the refund itself.

:::important Deploy workflow changes
Saving edits or running a test in the editor does not publish the workflow. After changing workflow code or queries, select **Deploy** before starting a run from an app, webhook, or schedule. Deploy again after each later change. See [Deploy workflow changes](/workflows#deploy-workflow-changes).
:::

## Prerequisites

- Meet the [workflow prerequisites](/workflows#before-you-begin).
- Complete [Prepare sample data](/workflows/how-to-guides/set-up-automatic-processing#prepare-sample-data) and [Create workflow queries](/workflows/how-to-guides/set-up-automatic-processing#create-workflow-queries). You need the `workflow_demo_orders` table and queries named `getOrderDetails`, `updateOrderStatus`, and `notifyCustomer` in this workflow.
- Have an Appsmith app in the same workspace to display approval requests.
- Choose an approver who belongs to your Appsmith instance. For testing, assign requests to your own account.

You can edit the existing `Process_Refund_Request` workflow. Reset the demo rows to `Pending` before testing, or use a row marked `Needs approval` by the automatic version.

## Create workflow

In the workflow, open the `approval_request` query. If it is not present, add an **ApprovalRequest** query and name it `approval_request`.

This query creates the request and waits for a resolution when called with `await approval_request.run(...)`.

Configure it as follows:

| Field | Value |
| --- | --- |
| Approval Request Name | `Refund approval` |
| Approvers | Select the user or group that should review the request. |
| Allowed resolutions | `Approve, Reject` |
| Metadata | `{{this.params.order}}` |

The metadata contains the order details passed to the query at runtime. Keep the request name stable so the app can filter requests by that name. The query name `approval_request` and request name `Refund approval` serve different purposes.

## Create & handle requests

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
    if (!["Pending", "Needs approval"].includes(order.status)) {
      throw new Error("This request has already been decided.");
    }

    const amount = Number(order.amount);
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error("The order amount is invalid.");
    }

    let status = "Approved";
    let reason = "";
    if (amount >= 10) {
      const decision = await approval_request.run({
        order: {
          order_id: order.order_id,
          amount,
          customer_email: order.customer_email
        }
      });
      if (!["Approve", "Reject"].includes(decision?.resolution)) {
        throw new Error("Unexpected approval resolution.");
      }
      status = decision.resolution === "Approve" ? "Approved" : "Rejected";
      reason = decision.resolutionMetadata?.reason || "";
    }

    const updated = await updateOrderStatus.run({
      order_id: order.order_id,
      status
    });
    if (updated.length !== 1) {
      throw new Error("The request changed before the decision was saved.");
    }

    await notifyCustomer.run({
      order_id: order.order_id,
      customer_email: order.customer_email,
      status,
      reason
    });
    console.log("Refund request decision recorded:", status);
    return true;
  }
};
```

The workflow pauses at the awaited approval query. No database update or notification after that line runs until a user resolves the request. Reviewer-supplied data comes from `decision.resolutionMetadata`; it does not come from the original workflow input.

## Create the approval app page

1. Deploy the workflow.
2. Open **Configure approval requests** from the menu next to **Deploy**.
3. Select an app in the same workspace, then select **Generate New Page**.
4. Open the generated page in the app. It includes a table and queries to retrieve pending requests, retrieve resolved requests, and resolve a selected request.
5. Deploy the app and open it as the assigned approver.

Use the generated **Resolve** action to select **Approve** or **Reject**. The resolution must match one of the values configured in the approval query.

### Include a reason

A reason is optional in this example. To collect one in a custom approval interface, add an Input widget named `ReasonInput` and set the **Metadata** field of the app's **Resolve requests** query to:

```javascript
{{ { reason: ReasonInput.text } }}
```

The query sends this object as resolution metadata. The workflow reads it from `decision.resolutionMetadata.reason` and includes it in the notification. Leave metadata empty if you do not need a reason.

For the fields used to retrieve and resolve requests, see [Workflow Queries](/workflows/reference/workflow-queries).

## Test both paths

Start deployed runs [from an app](/workflows/how-to-guides/trigger-workflow-from-appsmith-app) or through a [webhook](/workflows/reference/workflow-triggers#webhook-trigger). Pass an order ID:

```json
{
  "order_id": "ORD-1002"
}
```

Use the demo records to check the following:

| Test | Expected outcome |
| --- | --- |
| `ORD-1001` ($9), initially Pending | Approved without creating a human approval request. |
| `ORD-1002` ($49), then choose Approve | Run waits, then saves **Approved** and sends an email. |
| `ORD-1003` ($25), then choose Reject | Run waits, then saves **Rejected** and sends an email. |
| Unknown ID or missing `order_id` | Run fails before creating a request. |
| Already Approved or Rejected | Run fails before requesting another decision. |

Check the database status, email, and [Run History](/workflows/reference/run-history) for each run. Reset a test row to `Pending` before reusing it. Test runs in the editor also execute real queries; use the deployed app for the complete approver experience.

## Troubleshooting

- **No request appears:** Check that the amount is at least $10, that the run reached `approval_request`, and that you are signed in as an assigned approver. If you filter by request name, use `Refund approval`.
- **Run remains waiting:** Verify that the app resolves the selected request ID and uses exactly `Approve` or `Reject`.
- **No reason in the email:** Configure the resolution query's **Metadata** field. Request metadata and resolution metadata are separate objects.
- **Email fails after the decision is saved:** Inspect the failed query and resend the notification separately. The workflow does not roll back the saved decision.

Concurrent runs can create more than one approval for the same order before a decision is saved. Add a request-claiming or deduplication mechanism before using this pattern with production payments.

## See also

- [Workflow Functions](/workflows/reference/workflow-functions#assignrequest) for the JavaScript alternative to an approval query.
- [Terminate a run](/workflows/reference/run-history#terminate-a-run) to stop a run that is waiting for approval.
