---
description: Starting in Appsmith v2.3, workflows can run on Appsmith's native engine. New runs use the native engine. Runs that already started on Temporal finish there.
title: Native workflow engine
hide_title: true
---
<!-- vale off -->

<div className="tag-wrapper">
 <h1>Native workflow engine</h1>

<Tags
tags={[
{ name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
]}
/>

</div>

<!-- vale on -->

Before v2.3, Appsmith used **Temporal** to run workflows. Starting in **v2.3**, Appsmith is rolling out a **native workflow engine** to Enterprise customers. Appsmith enables the native engine on your instance. You do not need to turn anything on.

From **v2.5.0**, new workflow runs use the native engine. It runs as part of Appsmith and does not require PostgreSQL. You continue to use the same workflow editor, triggers, run history, and approvals.

Keep PostgreSQL available until all runs already started on Temporal finish. Switching workflows to the native engine does not remove a separate Keycloak dependency. See [PostgreSQL for Keycloak and Temporal](/getting-started/setup/deployment-architecture#postgresql-for-keycloak-and-temporal-important).

## What happens when the native engine is enabled

- **New workflow runs** use the native engine.
- **Runs that already started**, including those waiting for approval, continue on Temporal until they finish.
- **Schedules** continue to trigger as usual. You do not need to recreate them.
- **Run history** still shows all runs in one place.

You do not need to change your workflow code or the way you trigger workflows.

## Check remaining Temporal approval runs

If a workflow run that started on Temporal is waiting for approval, that run must finish or be stopped on Temporal.

To see how many of those runs are still open:

1. Open **Admin Settings**.
2. Under **Instance**, select **Admin central**.

Admin central lists remaining Temporal approval runs and the workflows they belong to. If there are none, no action is required.

For more about the page, see [Admin central](/getting-started/setup/instance-configuration/admin-central).

:::note
Whenever possible, let open approval runs complete normally. Terminate a run only if you intend to stop that work.
:::

To stop a run, including one that started on Temporal, open the workflow's **Run History**, select the run, and click **Terminate run**. For more information, see [Terminate a run](/workflows/reference/run-history#terminate-a-run).

## Turn Temporal off

Set `APPSMITH_TEMPORAL_URL` to `disabled` in `docker.env`, then restart Appsmith. Appsmith does not start the embedded Temporal process, and workflow services skip Temporal. New runs use the native engine.

A fresh air-gapped install sets this for you. Other installs leave the variable unset, so embedded Temporal starts.

To turn Temporal back on, remove `APPSMITH_TEMPORAL_URL` from `docker.env` and restart.

For the variable, see [Environment variables](/getting-started/setup/environment-variables).

## What you should do

Most teams do not need to change anything after Appsmith enables the native engine.

If you use approval workflows, a later Appsmith release will remove Temporal. Wait until Admin central shows no remaining Temporal approval runs before you upgrade to that release.
