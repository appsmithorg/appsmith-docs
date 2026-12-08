---
description: Create a workflow query, pass app inputs to a workflow, and trigger it from a button.
title: Trigger Workflow from Appsmith App
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Trigger Workflow from Appsmith App</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

Use a workflow query to start a deployed workflow from an Appsmith app. For example, a support agent can enter an order ID and submit a refund request.

:::important Deploy workflow changes
Saving edits or running a test in the editor does not publish the workflow. After changing workflow code or queries, select **Deploy** before starting a run from an app, webhook, or schedule. Deploy again after each later change. See [Deploy workflow changes](/workflows#deploy-workflow-changes).
:::

## Prerequisites

- Meet the [workflow prerequisites](/workflows#before-you-begin).
- Have a deployed workflow and an app in the same workspace.
- Know the workflow's expected input. The example below uses the `order_id` input from [Set Up Automatic Processing](/workflows/how-to-guides/set-up-automatic-processing).

## Connect Workflow with Appsmith App

:::tip
An AI client connected through MCP Server can create this query for you with the `create_workflow_trigger` tool, then wire it to an app event. See [MCP Server](/getting-started/setup/instance-configuration/mcp-server).
:::

1. In the app, add an Input widget named `OrderIdInput` and a Button widget named `SubmitRequestButton`.
2. Under **Queries**, create a new query and choose **Workflow Queries**.
3. Name it `triggerRefundWorkflow` and configure it:

| Field | Value |
| --- | --- |
| Workflow name | The deployed refund-request workflow in this workspace. |
| Request type | `Trigger Workflow` |
| Trigger data | The expression below. |

```javascript
{{ { order_id: OrderIdInput.text } }}
```

4. Set the Button's **onClick** action to run `triggerRefundWorkflow`.
5. Enter a test order ID such as `ORD-1001`, then click the button.

The workflow receives the object as the `data` argument of `Main.executeWorkflow(data)`. It reads the order ID with `data.order_id`.

## Check the result

With the default workflow response, the query returns a `workflowRunId`, for example:

```json
{
  "workflowRunId": "EXAMPLE_RUN_ID"
}
```

This confirms that a run started. Check **Run History** in the workflow to see whether processing completed, failed, or is waiting for approval. Do not display a final business outcome such as “Refund approved” based only on the trigger response.

If the workflow calls `appsmith.workflows.response()`, the query receives that custom response instead. See [Workflow Functions](/workflows/reference/workflow-functions#response).

**Deployment checkpoint:** Deploy the workflow after changing its logic or queries. Deploy the app separately after changing its widgets or query bindings. Publish both when you changed both.

## Permissions to trigger a workflow

A workflow query always triggers the published version of the workflow. Who can run it depends on where the workflow is:

- **Workflow in the app's workspace**: any user who can run the workflow query in the app can trigger the workflow. They don't need a separate permission on the workflow.
- **Workflow in another workspace**: the query triggers the workflow only for users who have **Edit** permission on it, either through the Developer or Administrator role in the workflow's workspace or through a custom role's **Workflows** tab. Other users get a permissions error.

To keep a workflow query working for all app users, keep the workflow in the same workspace as the app. For more information about roles and permissions, see [Granular Access Control](/advanced-concepts/granular-access-control).

## Troubleshooting

#### Workflow query fails with a permissions error

The workflow query fails with an error that says the workflow doesn't exist or "you don't have required permissions" when the workflow is in a different workspace from the app and the user running the query doesn't have **Edit** permission on the workflow. To fix it, do one of the following:

- Move the workflow into the app's workspace. This is the safer fix.
- Give the app's users **Edit** permission on the workflow. Edit also lets them change the workflow.



- **Editor test uses new logic, but the app triggers old behavior:** Deploy the workflow again, then trigger a new run. Deploying the app alone is not enough.
- **Workflow is not listed:** Confirm that the app and workflow are in the same workspace and that your account has access to the workflow.
- **Missing input:** Check **Trigger data**, the widget name, and the property read by `executeWorkflow`.
- **Run starts but fails:** Use the run ID to find the failed activity in [Run History](/workflows/reference/run-history).

## See also

- [Pass Parameters to Workflows](/workflows/reference/pass-parameters-to-workflows) for passing query parameters from JavaScript.
- [Create Approval Workflow](/workflows/how-to-guides/create-approval-workflow) to build the approval interface.
