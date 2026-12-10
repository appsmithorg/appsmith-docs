---
description: Test workflow inputs, inspect query results, and diagnose failures during development and deployed runs.
title: Debug Workflows
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Debug Workflows</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

Test a workflow in the editor before deploying it. Use logs to check its inputs and query results, then use **Run History** to investigate deployed runs.

## Prerequisites

- Meet the [workflow prerequisites](/workflows#before-you-begin).
- Configure the queries called by the workflow. The refund examples use a PostgreSQL demo table and an SMTP datasource; see [Set Up Automatic Processing](/workflows/how-to-guides/set-up-automatic-processing).

## Set up and run workflow with test values

Editor test runs execute the configured queries, including database updates and emails. Use test records and recipients you control.

1. Open the workflow's **Main** JS object and select **Run**.
2. In **Test values for function arguments**, enter the object expected by `executeWorkflow(data)`. For the refund example:

```json
{
  "order_id": "ORD-1001"
}
```

3. Run the function with these values.
4. Open the run details on the right and inspect the activities in order. Look for the first failure and review the input and result of that activity.

Editor test runs are separate from the deployed runs listed in **Run History**. You can stop an in-progress test run with **Terminate run** in its run details.

## Inspect inputs and query results

Add logs that answer a specific question:

```javascript
console.log("Looking up order:", data.order_id);
const rows = await getOrderDetails.run({ order_id: data.order_id });
console.log("Matching rows:", rows.length);
```

For a PostgreSQL SELECT query, use `rows[0]` to access the first row. Check that it exists before reading its properties. Avoid logging credentials or entire customer records.

Await queries before reading their results. If you catch an error to add context, rethrow it so the run remains failed:

```javascript
try {
  await getOrderDetails.run({ order_id: data.order_id });
} catch (error) {
  console.error("Order lookup failed.");
  throw error;
}
```

Returning `false` from `executeWorkflow` does not mark a run as failed.

## Test each outcome

For a workflow that updates records or requests approval, test more than the successful path:

| Scenario | What to check |
| --- | --- |
| Valid input | Expected queries run and the record has the intended status. |
| Missing or invalid input | Run fails before making changes. |
| No matching record | Workflow handles an empty result instead of reading an undefined row. |
| Query failure | Failure remains visible; subsequent dependent activities do not run. |
| Approval required | Run waits, then continues with the selected resolution. |
| Already processed record | The workflow does not repeat the business action. |

For the refund examples, reset only demo records before repeating a test. A failed run may already have completed earlier activities; stopping or failing the run does not undo database changes or emails.

## Publish fixes before testing deployed runs

Editor tests execute the draft. App, webhook, and scheduled runs use the deployed workflow. After changing code or queries, select **Deploy**, then trigger a new run to verify the fix.

If an editor test succeeds but triggered runs still use old behavior, deploy the workflow again. Deploying the calling app does not publish workflow changes. See [Deploy workflow changes](/workflows#deploy-workflow-changes).

## Investigate deployed runs

1. Deploy the workflow after making changes.
2. Trigger it from the app, webhook, or schedule.
3. Open **Run History** and select the matching run using its ID and timestamp.
4. Inspect the activity logs. For a failure, address the first failing activity and check whether earlier activities already changed data.

See [Run History](/workflows/reference/run-history) for run details and [Terminate a run](/workflows/reference/run-history#terminate-a-run) to stop work that is still in progress.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| `data.order_id` is missing | The app query's Trigger data or webhook JSON body uses the expected property name. |
| Query parameter is empty | The `.run({ order_id: ... })` argument matches the query's `{{this.params.order_id}}` binding. |
| A result property is undefined | The query returns an array, object, or empty result; handle the actual shape. |
| Run waits for approval | Resolve the request as an assigned approver using an allowed resolution. |
| Changes do not appear in deployed runs | Deploy the workflow after editing it. |
| Notification fails after an update | Inspect the committed record and recover the notification separately. |
