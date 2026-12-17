---
description: This page provides detailed information on workflow triggers available in Appsmith.
title: Workflow Triggers  
hide_title: true  
toc_min_heading_level: 2  
toc_max_heading_level: 3  
---

<!-- vale off -->

<div className="tag-wrapper">
 <h1>Workflow Triggers</h1>

<Tags
tags={[
{ name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
]}
/>

</div>

<!-- vale on -->

Triggers start workflow runs. Choose a trigger based on where the process begins:

| Start a run… | Use |
| --- | --- |
| From an app action, such as a button click. | A [Trigger Workflow query](/workflows/how-to-guides/trigger-workflow-from-appsmith-app). |
| When an external service sends an HTTP request. | A [webhook trigger](#webhook-trigger). |
| At a specific time or recurring interval. | A [scheduled trigger](#scheduled-trigger). |

:::important Deploy after changing workflow logic
App, webhook, and scheduled runs execute the deployed workflow. After changing code or queries, select **Deploy** before triggering a new run. Saving edits or running an editor test does not publish those changes. See [Deploy workflow changes](/workflows#deploy-workflow-changes).
:::

## Webhook trigger

A webhook trigger allows external services to start a workflow by sending a POST request to a specific URL. This trigger is useful for integrating with applications and services that can send HTTP requests when certain events occur. For example, you can set up a webhook trigger to automatically start a workflow whenever a user signs up on your website, allowing you to send a welcome email or update a database in real time.

### Enable webhook trigger

Open workflow settings, then enable **Webhook trigger**. Copy the generated URL and deploy the workflow before calling it. For a complete example, see [Process Signup Webhooks](/workflows/how-to-guides/process-signup-webhooks).

### URL

The unique webhook endpoint used to trigger the workflow. This URL includes an embedded API key for authentication and must be used in an external service’s `HTTP POST` request to start the workflow. The embedded API key can also be extracted and used as a Bearer token in the Authorization header.

If the original webhook URL is lost, you can generate a new one. This action invalidates the previous URL, and any external services or integrations must be updated to use the new endpoint.

#### Permissions for direct calls

When you call the trigger URL directly, Appsmith checks the caller's permission on the workflow:

- Triggering the published workflow and starting a draft test run from the workflow editor both require **Edit** permission on the workflow, or the Developer or Administrator role in its workspace.
- A request authenticated with an API key and no session cookie, such as a call from an external service, doesn't need a CSRF token. If a script sends an API key together with an Appsmith session cookie, the request goes through the standard CSRF check. To pass it, send a JSON body with `Content-Type: application/json`, or include the `X-Requested-By: Appsmith` header or a CSRF token.

To trigger a workflow from an Appsmith app, use a workflow query instead. For more information, see [Trigger Workflow with Appsmith App](/workflows/how-to-guides/trigger-workflow-from-appsmith-app#permissions-to-trigger-a-workflow).

#### Response Handling

Appsmith workflows can send a response back to the service that triggered the webhook. Use the `appsmith.workflows.response()` function to return an HTTP status code and a response body. The response means what you choose to report at that point in the workflow. Sending a response does not stop later processing or guarantee that subsequent activities succeed. See [response()](/workflows/reference/workflow-functions#response).

<dd>

*Example*:

```js
await appsmith.workflows.response({
  statusCode: 200,
  body: { message: "Request accepted for processing." }
});
```
</dd>

With the default response, a successful trigger returns a `workflowRunId`. Use that ID to inspect completion or failure in **Run History**; the trigger response alone does not confirm the business outcome.

<ZoomImage src="/img/workflow-webhook.png" alt="Workflow settings with webhook trigger controls"/>



## Scheduled trigger

A scheduled trigger starts a workflow at specific times or regular intervals, making it useful for automating tasks that need to run on a fixed schedule. For example, you can set up a scheduled trigger to automatically send a daily report summarizing sales performance to the sales team. 

### Timezone

Select the appropriate timezone from the dropdown menu. Select the timezone explicitly so the cron expression runs at the intended local time. The trigger timezone controls when the run starts; it does not automatically change date filters in your SQL queries.

### Set schedule

The workflow schedule uses a standard 5-field cron expression to define when the workflow runs. To schedule a workflow, configure the fields—**Minute**, **Hour**, **Day of Month**, **Month**, and **Day of Week**.

You can use the following syntax in each field to configure the schedule:

- **Asterisk (`*`)**: Allows you to include a wildcard that represents all possible values in a field. For example, when set for all fields, the expression (`* * * * *`) means the workflow runs every minute of every hour, on every day, in every month, and on every day of the week.

- **Comma (`,`)**: Allows you to set more than one value in a field. For example, when set to `0,30` in **Minute** and an asterisk for the others, the expression (`0,30 * * * *`) means the workflow runs at minute `0` and `30` of every hour.

- **Hyphen (`-`)**: Allows you to define a range of values in a field. For example, when set to `0` in **Minute**, `1-5` in **Hour**, and an asterisk for the others, the expression (`0 1-5 * * *`) means the workflow runs every hour from `1 AM` to `5 AM`.

- **Slash (`/`)**: Used to specify intervals for a field. For example, when set to `*/5` in **Minute** and an asterisk for the others, the expression (`*/5 * * * *`) means the workflow runs every 5 minutes, starting from minute `0` and running at 5, 10, 15, and so on.

#### Popular cron expressions

| Schedule  | Cron expression  | Minute | Hour | Day of Month | Month | Day of Week |
|-----------|------------------|--------|------|--------------|-------|-------------|
| Every minute | `* * * * *`      | `*`    | `*`  | `*`          | `*`   | `*`         |
| Every hour at minute 0  | `0 * * * *`      | `0`    | `*`  | `*`          | `*`   | `*`         |
| Every day at noon | `0 12 * * *`     | `0`    | `12` | `*`          | `*`   | `*`         |
| Every Sunday at midnight | `0 0 * * 0`      | `0`    | `0`  | `*`          | `*`   | `0`         |

For more help with generating cron expressions, you can use the [Appsmith Cron App](https://app.appsmith.com/app/cron/home-66fac6586931e9259851a137).

For a complete report query, email configuration, and verification steps, see [Send Scheduled Reports](/workflows/how-to-guides/send-scheduled-reports).

### Save schedule 

After configuring the schedule, click the **Save Schedule** button to confirm your changes.

### Enable scheduled trigger

Once you have saved the schedule, toggle the **Schedule Trigger** switch to enable it. Verify that the workflow is deployed before enabling its schedule. After later code or query edits, deploy again; saving a schedule does not publish those edits.

An AI client connected through MCP Server can also turn an existing schedule on or off after you approve the change. See [Turn a schedule on or off](/getting-started/setup/instance-configuration/mcp-server#turn-a-schedule-on-or-off).

## See also

- [Debug workflow](/workflows/how-to-guides/debug-workflow) - Learn to debug workflows during development.
- [Workflow queries](/workflows/reference/workflow-queries) - Understand available queries within your workflows.