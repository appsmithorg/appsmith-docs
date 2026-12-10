---
description: Reference for the workflow entry point, JavaScript approval requests, and custom trigger responses.
title: Workflow Functions
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Workflow Functions</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

Use these functions inside a workflow's **Main** JS object. Queries execute through `.run(...)`; the `appsmith.workflows` functions below provide approval and response operations.

## executeWorkflow()

The entry point invoked when a workflow starts. Define it in the **Main** JS object:

```javascript
export default {
  async executeWorkflow(data) {
    if (typeof data?.email !== "string" || !data.email.trim()) {
      throw new Error("Provide an email address.");
    }
    await qs_send_email.run({ email: data.email.trim() });
    return true;
  }
};
```

This example uses the SMTP query from [Create Your First Workflow](/workflows/tutorials/create-workflow).

### Signature

```typescript
executeWorkflow(data: Record<string, unknown>): Promise<unknown>
```

### Parameters

#### data {#data-json}

The input supplied by the trigger. An app query passes its **Trigger data** object; a webhook passes its request body. Read properties with normal JavaScript, such as `data.order_id`.

### Return type

The function is asynchronous. Completing it without an uncaught error ends processing successfully. Returning `false` does not mark a run as failed. Throw an error when input is invalid or an operation cannot complete, and await queries whose results are needed.

The return value does not define an HTTP response to the caller. Use [response()](#response) when a caller needs a custom response.

## assignRequest()

Creates an approval request and pauses the workflow until an assigned user resolves it. This is the JavaScript alternative to an **ApprovalRequest** query.

### Example

```javascript
const decision = await appsmith.workflows.assignRequest({
  requestName: "Refund approval",
  resolutions: ["Approve", "Reject"],
  requestToUsers: ["approver@example.com"],
  metadata: { order_id: "ORD-1002", amount: 49 }
});

if (decision.resolution === "Approve") {
  console.log("Request approved.");
} else if (decision.resolution === "Reject") {
  console.log("Request rejected.");
} else {
  throw new Error("Unexpected approval resolution.");
}
```

Place this code inside `executeWorkflow` and replace the example approver address with an existing user's email. A request remains waiting until it is resolved or the run is terminated.

### Signature

```typescript
appsmith.workflows.assignRequest({
  requestName: string,
  resolutions: string[],
  requestToUsers?: string[],
  requestToGroups?: string[],
  message?: string,
  metadata?: Record<string, unknown>
}): Promise<{
  workflowInstanceId: string,
  resolution: string,
  resolutionMetadata?: Record<string, unknown>
}>
```

### Parameters

#### requestName {#requestname-string}

A required name identifying the type of approval, such as `Refund approval`. The app can filter requests by this value.

#### resolutions {#resolutions-string}

The allowed decisions. For example, `["Approve", "Reject"]`. The **Resolve Requests** query must submit one of these exact strings.

#### requestToUsers {#requesttousers-string-optional}

Email addresses of users in the Appsmith instance who can resolve the request. Supply at least one user or group.

#### requestToGroups {#requesttogroups-string-optional}

Names of user groups that can resolve the request. Supply at least one user or group. The workflow resumes after the first allowed resolution; assigning several approvers does not require all of them to respond.

#### message {#message-string-optional}

Optional text describing the request.

#### metadata {#metadata-json-optional}

Optional context attached when creating the request. For example, the order ID and amount to show to an approver. This differs from metadata submitted with the decision.

### Return type

The promise resolves after a decision is submitted:

| Property | Meaning |
| --- | --- |
| `workflowInstanceId` | The workflow run identifier. |
| `resolution` | The decision, such as `Approve` or `Reject`. |
| `resolutionMetadata` | Optional metadata submitted by the resolving app query, such as `{ "reason": "Outside the refund period" }`. |

Read reviewer data with `decision.resolutionMetadata?.reason`.

## response()

Supplies an HTTP status and response body to the service or app that triggered the workflow. It does not stop workflow processing; subsequent awaited operations can still run.

### Signature

```typescript
appsmith.workflows.response({
  statusCode: number,
  body: unknown
}): Promise<void>
```

### Example

```javascript
await appsmith.workflows.response({
  statusCode: 200,
  body: { message: "Request accepted for processing." }
});
```

Put this inside `executeWorkflow` at the point where you want to send a response. A response sent before later activities complete cannot confirm their success. Avoid waiting for a human approval before responding to an HTTP caller; the caller may time out while the run waits.

## See also

- [Workflow Queries](/workflows/reference/workflow-queries) for the app queries that retrieve and resolve requests.
- [Create Approval Workflow](/workflows/how-to-guides/create-approval-workflow) for a complete example.
