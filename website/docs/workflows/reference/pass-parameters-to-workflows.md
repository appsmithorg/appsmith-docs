---
description: Pass a JSON object into a workflow, read it in executeWorkflow, and forward values to database and API queries.
title: Pass Parameters to Workflows
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Pass Parameters to Workflows</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

Workflow input travels through three places: the trigger supplies an object, `executeWorkflow(data)` reads it, and calls to internal queries pass their own parameter objects.

| Location | Example |
| --- | --- |
| App query's Trigger data or webhook request body | `{ "order_id": "ORD-1001" }` |
| Workflow JavaScript | `data.order_id` |
| Query called with `.run({ order_id: data.order_id })` | `{{this.params.order_id}}` in that query's configuration. |

`data` belongs to the workflow function. `this.params` belongs to the individual query being executed. Passing an object into the workflow does not automatically populate every internal query's parameters.

## From the Appsmith app

### Bind widgets directly

In a **Trigger Workflow** query's **Trigger data** field, use an expression that returns the input object:

```javascript
{{ { order_id: OrderIdInput.text } }}
```

Bind a button to run that query. Do not put quotes around the entire object expression.

### Pass parameters from JavaScript

Alternatively, name the app query `triggerRefundWorkflow`, set its **Trigger data** to:

```javascript
{{this.params}}
```

Call it from an app JS object or event handler:

```javascript
await triggerRefundWorkflow.run({ order_id: OrderIdInput.text });
```

To select specific properties in **Trigger data**, use:

```javascript
{{ { order_id: this.params.order_id } }}
```

The app query's `this.params` is populated by its `.run(...)` call. Use direct widget bindings for queries you run without passing a parameter object.

## From external systems

Send an HTTP `POST` to the [webhook URL](/workflows/reference/workflow-triggers#webhook-trigger) with a JSON body and `Content-Type: application/json`:

```json
{
  "order_id": "ORD-1001"
}
```

The workflow reads this value as `data.order_id`. You can include more fields or nested objects; keep the property names and types consistent with the workflow's input validation.

## Accessing parameters in workflows

### Read parameter values in workflow

Read input inside the entry point and validate it before running queries:

```javascript
export default {
  async executeWorkflow(data) {
    if (typeof data?.order_id !== "string" || !data.order_id.trim()) {
      throw new Error("Provide order_id.");
    }
    const rows = await getOrderDetails.run({ order_id: data.order_id });
    console.log("Matching orders:", rows.length);
    return true;
  }
};
```

### Pass parameters to internal queries

Pass the object needed by each query and await its completion:

```javascript
const rows = await getOrderDetails.run({ order_id: data.order_id });
```

If a query needs all input fields, pass `data` directly, or use `{ ...data }` to copy its properties. Prefer passing only the fields that the query needs.

### Read parameters to process queries

In `getOrderDetails`, reference the runtime parameter in the SQL query configuration:

```sql
SELECT order_id, amount, customer_email, status
FROM public.workflow_demo_orders
WHERE order_id = {{this.params.order_id}};
```

Keep prepared statements enabled. Appsmith evaluates the binding in the query configuration; `{{...}}` is not JavaScript syntax to use inside the workflow's JS object.

## Important considerations

- Keep identifiers consistent across the trigger, workflow function, `.run()` arguments, and query bindings.
- Preserve types: a number inside an object remains a number, while a quoted value is a string.
- Configure scheduled workflows to obtain their inputs from their queries or workflow configuration. The [scheduled report example](/workflows/how-to-guides/send-scheduled-reports) runs without caller-supplied data.
- Let failed operations throw, or rethrow after adding context. Returning `false` does not mark a run as failed.

## See also

- [Trigger Workflow from Appsmith App](/workflows/how-to-guides/trigger-workflow-from-appsmith-app).
- [Process Signup Webhooks](/workflows/how-to-guides/process-signup-webhooks).
