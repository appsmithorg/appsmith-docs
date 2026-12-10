---
description: Reference for starting workflows from apps and retrieving or resolving approval requests.
title: Workflow Queries
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Workflow Queries</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

Workflow queries connect an Appsmith app to a workflow. Use the same workspace for the examples in these guides; see [Permissions to trigger a workflow](/workflows/how-to-guides/trigger-workflow-from-appsmith-app#permissions-to-trigger-a-workflow) for cross-workspace access. They let an app start a run, list approval requests, or resolve a request.

Inside a workflow, an **ApprovalRequest** query creates a request and waits for a decision. In an app, **Get Requests** reads requests and **Resolve Requests** submits a decision. These are different operations.

## Workflow name

Select the workflow the app query should interact with. Use the same workflow for the queries that list and resolve its requests.

## Request type

Choose **Trigger Workflow**, **Get Requests**, or **Resolve Requests**.

### Trigger Workflow

Starts a run of the deployed workflow.

#### Trigger data

A JSON object passed as the `data` argument to `Main.executeWorkflow(data)`. For example:

```json
{
  "order_id": "ORD-1001"
}
```

For widget bindings and `.run(...)` parameters, see [Pass Parameters to Workflows](/workflows/reference/pass-parameters-to-workflows).

By default, the query response contains a `workflowRunId`. It identifies the started run, rather than confirming that every activity succeeded. A workflow that calls [response()](/workflows/reference/workflow-functions#response) can supply a custom response.

### Get requests

Lists approval requests accessible to the signed-in user. It reads existing requests; it does not create them.

#### Request names

An optional list of request names to include.

#### Request name

The name configured in the approval query's **Approval Request Name** field or the JavaScript function's `requestName` property. For the refund example, use `Refund approval`.

This is the request's name, not the query's name (`approval_request`). See [assignRequest()](/workflows/reference/workflow-functions#assignrequest) for creating a request in JavaScript.

#### Request status

Choose **Pending** or **Resolved**. These describe whether a request has received a decision. A resolved request can have an **Approve** or **Reject** resolution, depending on its allowed resolutions.

#### Limit

The maximum number of requests to return. The default is `10`.

#### Skip

The number of requests to skip for pagination. The default is `0`.

Use the returned request's `id` to resolve it. Request `metadata` contains the context attached when the request was created, such as the order ID and amount.

### Resolve requests

Submits a decision for an existing pending request. The waiting workflow can then continue with the selected resolution.

#### Request Id

The `id` of the approval request being resolved. This is separate from the workflow run ID and your business record's order ID.

#### Resolution

One of the allowed resolution strings supplied when creating the request. Values must match exactly: if the request allows `Approve` and `Reject`, do not send `Approved` or `Rejected`.

#### Metadata

An optional JSON object containing information supplied with the decision. For example:

```json
{
  "reason": "This order is outside the refund period."
}
```

The workflow receives this object as `decision.resolutionMetadata` after its awaited approval call resumes. This is separate from the request metadata supplied at creation.

## ApprovalRequest queries in workflows

To create a request through the workflow editor, add an **ApprovalRequest** query and configure:

| Field | Purpose |
| --- | --- |
| Approval Request Name | A stable name the app can use when filtering requests. |
| Approvers | Users or groups who can act on the request. |
| Metadata | A JSON object with the context the approver needs. |
| Allowed resolutions | Comma-separated decisions, such as `Approve, Reject`. |

Call it from `Main.executeWorkflow`:

```javascript
const decision = await approval_request.run({
  order: { order_id: "ORD-1002", amount: 49 }
});
```

Set that query's **Metadata** to `{{this.params.order}}`. The call waits for a resolution and returns an object with `resolution` and optional `resolutionMetadata`.

The JavaScript alternative is `appsmith.workflows.assignRequest(...)`. Use one method for a given approval step; calling both creates separate requests.

## See also

- [Create Approval Workflow](/workflows/how-to-guides/create-approval-workflow) for the complete refund example and generated app page.
- [Workflow Functions](/workflows/reference/workflow-functions) for JavaScript signatures.
