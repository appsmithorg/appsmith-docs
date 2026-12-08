---
description: Learn what Appsmith Workflows are, when to use them, and how to automate processes with JavaScript, queries, scheduled triggers, webhooks, and human approvals.
title: Workflows Overview
sidebar_label: Overview
hide_title: true
---
<!-- vale off -->

<div className="tag-wrapper">
 <h1>Workflows Overview</h1>

<Tags
tags={[
{ name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
]}
/>

</div>

<!-- vale on -->

Appsmith Workflows let you automate business processes that run on your Appsmith server. A workflow combines JavaScript logic with database queries and API calls to perform a sequence of tasks, such as checking an order, requesting approval, updating a record, and sending a notification.

You can start a workflow from an Appsmith app, an external service through a webhook, or a schedule. A workflow can also pause for a human decision and continue after an approver responds in an Appsmith app.

:::important Deploy workflow changes
Saving edits or running a test in the editor does not publish the workflow. After changing workflow code or queries, select **Deploy** before starting a run from an app, webhook, or schedule. Deploy again after each later change. See [Deploy workflow changes](/workflows#deploy-workflow-changes).
:::

## When to use a workflow

Use a workflow when a process needs to run on a schedule, respond to events from another system, coordinate several actions, or wait for an approval.

An Appsmith app provides the interface people interact with. A workflow manages the process on the server. For example, a support app can collect a refund request and display its status, while a workflow checks the order, requests approval, and processes the result.

For interactions such as filtering a table or loading data when a user opens a page, use queries and JavaScript in your app. Use a workflow when you need to manage a business process beyond that interface interaction.

## What you can build

The following examples show how triggers, processing logic, and connected services fit together:

| Use case | What starts it | What the workflow does |
| --- | --- | --- |
| [Refund approvals](/workflows/how-to-guides/create-approval-workflow) | A support agent submits a request in an Appsmith app. | Retrieves the order, checks refund rules, requests approval when needed, and updates the order and notifies the customer based on the decision. |
| [Scheduled reports](/workflows/how-to-guides/send-scheduled-reports) | A scheduled trigger runs each morning. | Queries sales data, calculates a summary, and emails the report to the team. |
| [New-user onboarding](/workflows/how-to-guides/process-signup-webhooks) | A signup system sends a webhook. | Saves the contact, sends a welcome email, and records the notification result. |
| Lead synchronization | A CRM sends a webhook when a lead is created. | Validates the lead data and calls a marketing tool's API to create or update the contact. |
| Inventory alerts | A scheduled trigger runs at regular intervals. | Checks stock levels and notifies the purchasing team when an item falls below a threshold. |

Start with the [automatic processing guide](/workflows/how-to-guides/set-up-automatic-processing) for a process driven by business rules, or the [approval workflow guide](/workflows/how-to-guides/create-approval-workflow) for a process that needs a human decision.

## How a workflow works

Each time a workflow starts, it creates a **run**: one execution of the workflow with its own input data and run history.

```mermaid
flowchart LR
    A[Trigger] --> B[Run JavaScript]
    B --> C[Queries and API calls]
    C --> D{Approval needed?}
    D -->|Yes| E[Wait for decision]
    E --> F[Update and notify]
    D -->|No| F
```

You define the sequence and conditions in JavaScript. The diagram shows an example process; an approval step is optional.

The main parts of a workflow are:

- **Triggers:** Start a run from an [Appsmith app](/workflows/how-to-guides/trigger-workflow-from-appsmith-app), a [webhook](/workflows/reference/workflow-triggers#webhook-trigger), or a [schedule](/workflows/reference/workflow-triggers#scheduled-trigger).
- **Processing logic:** The `executeWorkflow(data)` function in the **Main** JS object is the entry point. Use JavaScript to read input data, apply conditions, transform results, and call queries. See [Workflow Functions](/workflows/reference/workflow-functions).
- **Queries and datasources:** Connect to databases and services, then run queries from your workflow logic to read or update data and call APIs.
- **Approval requests:** Pause a run until an assigned user responds in an Appsmith app, then continue based on the decision. See [Create Approval Workflow](/workflows/how-to-guides/create-approval-workflow).
- **Run history:** Inspect individual runs, activity logs, and errors to understand what happened. See [Run History](/workflows/reference/run-history).

Build and test your workflow in the editor, then deploy it to apply your changes. Use [Debug Workflows](/workflows/how-to-guides/debug-workflow) while developing and run history to investigate deployed runs.

## Deploy workflow changes

Workflow development has three separate steps:

1. **Edit and save** code and queries in the workflow editor.
2. **Test** the draft in the editor with test values.
3. **Deploy** the workflow to publish those changes for app, webhook, and scheduled runs.

Repeat the deployment step whenever you change workflow code or queries. A successful editor test does not mean deployed runs use that version. If the app that calls the workflow also changed, deploy the app separately; deploying the app does not deploy the workflow.

After deployment, start a new run and check **Run History** to verify the published behavior. If runs still appear to use old logic, confirm that you deployed the workflow you are triggering.

## Before you begin

To follow the workflow guides, you need:

- A [self-hosted Appsmith instance](/getting-started/setup/installation-guides) with a Business or Enterprise subscription. See [pricing](https://www.appsmith.com/pricing) for plan details.
- PostgreSQL configured for your instance. Single-server deployments include an embedded PostgreSQL instance. For ECS or Kubernetes deployments, configure an external database; see [Configure External PostgreSQL](/getting-started/setup/instance-configuration/external-postgresql-rds).
- Access to the databases or APIs your process uses, and basic familiarity with JavaScript and Appsmith queries.

## Get started

1. [Build your first workflow](/workflows/tutorials/create-workflow): Create, deploy, and trigger a workflow that sends an email.
2. [Connect it to an Appsmith app](/workflows/how-to-guides/trigger-workflow-from-appsmith-app) or configure a [webhook or scheduled trigger](/workflows/reference/workflow-triggers).
3. Add [automatic processing](/workflows/how-to-guides/set-up-automatic-processing) or [human approvals](/workflows/how-to-guides/create-approval-workflow) to match your process.

Try [scheduled reports](/workflows/how-to-guides/send-scheduled-reports) or [signup webhooks](/workflows/how-to-guides/process-signup-webhooks) for complete examples of recurring and event-driven automation.

Browse the [How-to Guides](/workflows/how-to-guides) for tasks, or use the reference pages for [passing parameters](/workflows/reference/pass-parameters-to-workflows), [workflow queries](/workflows/reference/workflow-queries), and [workflow functions](/workflows/reference/workflow-functions).
