---
description: Workflows run on Appsmith's native workflow engine, inside Appsmith, with no extra service and no PostgreSQL.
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

Workflows run on Appsmith's **native workflow engine**. It runs inside Appsmith and needs no extra service and no PostgreSQL. You use the same workflow editor, triggers, schedules, run history, and approvals.

You do not need to change your workflow code or the way you trigger workflows.

## Upgrade from v2.5.x or earlier

From **v2.7.3**, Appsmith no longer includes Temporal, the engine that ran workflows before v2.5.0. If you upgrade from v2.5.x or earlier, first complete the [v2.5.2 workflow engine transition](/getting-started/setup/instance-management/upgrade-checkpoint-v2.5.0-temporal) checkpoint. That page also covers runs that started on Temporal, turning Temporal off on v2.6 to v2.7.2, and the PostgreSQL data Temporal left behind.
