---
description: Query the previous UTC day of sales and email a summary using a scheduled Appsmith workflow.
title: Send Scheduled Reports
hide_title: true
---

<!-- vale off -->
<div className="tag-wrapper">
  <h1>Send Scheduled Reports</h1>
  <Tags tags={[
    { name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
  ]} />
</div>
<!-- vale on -->

Build a workflow that emails a sales summary every morning. This example reports on the previous UTC calendar day and runs at 08:00 UTC, without requiring a user to open an app.

:::important Deploy workflow changes
Saving edits or running a test in the editor does not publish the workflow. After changing workflow code or queries, select **Deploy** before starting a run from an app, webhook, or schedule. Deploy again after each later change. See [Deploy workflow changes](/workflows#deploy-workflow-changes).
:::

## Prerequisites

- Meet the [workflow prerequisites](/workflows#before-you-begin) and complete the [first-workflow tutorial](/workflows/tutorials/create-workflow).
- Have PostgreSQL and SMTP datasources in the workspace.
- Use a test database and a report recipient you control.

## Prepare sample sales

Run the following SQL once in your PostgreSQL datasource:

```sql
CREATE TABLE public.workflow_demo_sales (
  sale_id text PRIMARY KEY,
  amount numeric(10, 2) NOT NULL CHECK (amount >= 0),
  created_at timestamptz NOT NULL
);

INSERT INTO public.workflow_demo_sales (sale_id, amount, created_at)
VALUES
  ('SALE-1001', 25.00, CURRENT_TIMESTAMP - INTERVAL '24 hours'),
  ('SALE-1002', 75.00, CURRENT_TIMESTAMP - INTERVAL '24 hours'),
  ('SALE-1003', 40.00, CURRENT_TIMESTAMP);
```

The first two rows fall in the previous UTC day. The last row belongs to today and is excluded from yesterday's report.

## Create the report queries

Create a workflow named `Daily_Sales_Report`.

### getDailySales

Add a PostgreSQL query named `getDailySales`:

```sql
WITH report_window AS (
  SELECT date_trunc('day', CURRENT_TIMESTAMP AT TIME ZONE 'UTC')
         AT TIME ZONE 'UTC' AS end_at
)
SELECT
  COUNT(*)::integer AS order_count,
  COALESCE(SUM(amount), 0)::numeric(12, 2) AS total_amount
FROM public.workflow_demo_sales, report_window
WHERE created_at >= end_at - INTERVAL '24 hours'
  AND created_at < end_at;
```

The result is an array containing one summary row. Even if there are no sales, the row contains a count of `0` and a total of `0.00`.

The reporting window is explicitly UTC. Changing the trigger timezone changes when the workflow runs; it does not change the SQL reporting window. Adapt both if your business reports on a different timezone.

### sendSalesReport

Add an SMTP query named `sendSalesReport`:

<!-- vale Google.OptionalPlurals = NO -->

| Field | Value |
| --- | --- |
| From email | Your provider-approved sender address. |
| To email(s) | The report recipient's email address. |
| Subject | `Daily sales report: previous UTC day` |
| Body type | `Plain text` |
| Body | `Orders: {{this.params.order_count}}. Total sales: {{this.params.total_amount}}.` |

<!-- vale Google.OptionalPlurals = YES -->

The recipient is configured in the query, so scheduled runs do not need input from an app or webhook. Keep all example amounts in the same currency.

## Add workflow logic

Replace **Main** with:

```javascript
export default {
  async executeWorkflow() {
    const rows = await getDailySales.run();
    const summary = rows[0];
    if (!summary) {
      throw new Error("The sales query did not return a summary.");
    }

    const total = Number(summary.total_amount);
    if (!Number.isFinite(total)) {
      throw new Error("The sales total is invalid.");
    }

    await sendSalesReport.run({
      order_count: summary.order_count,
      total_amount: total.toFixed(2)
    });
    console.log("Daily report sent. Orders:", summary.order_count);
    return true;
  }
};
```

## Test the report

Run **Main.executeWorkflow** in the editor with `{}` as the test input.

On the day you insert the sample data, expect an email with **2 orders** and a total of **100.00**. The current day's sale should not be included. To test the empty case, use a test table with no rows; the workflow should still email a zero-value summary.

Editor tests send real emails. Verify the recipient before running them.

## Configure the schedule

1. Deploy the workflow so the report queries and logic are published.
2. Open workflow settings and find the scheduled trigger settings.
3. Select **UTC** as the timezone.
4. Configure the cron fields:

| Minute | Hour | Day of Month | Month | Day of Week |
| --- | --- | --- | --- | --- |
| `0` | `8` | `*` | `*` | `*` |

5. Select **Save Schedule**, then enable **Schedule Trigger**.

The expression `0 8 * * *` runs daily at 08:00 in the selected timezone. See [Scheduled trigger](/workflows/reference/workflow-triggers#scheduled-trigger) for other expressions.

:::important Save the schedule and deploy the workflow
**Save Schedule** saves the timing configuration. It does not publish edits to workflow code or queries. After changing the report logic, select **Deploy** again before the next scheduled run.
:::

## Verify scheduled runs

After the next scheduled time, open **Run History**. Confirm that a run started, the sales query returned the expected summary, and the email query completed.

For a quicker test, temporarily use `*/5 * * * *` to run every five minutes, save the schedule, and inspect the next run. Restore the daily schedule or disable the trigger when finished.

Each invocation sends a report. If you need one delivery per reporting period, track the period and delivery result in your business data before enabling retries or additional triggers.

## Troubleshooting

- **No run appears:** Check the saved cron fields, timezone, enabled switch, and deployed workflow.
- **Unexpected totals:** Inspect the SQL query results and the timestamps in the sales table. The example reports yesterday in UTC, regardless of the browser's timezone.
- **Run fails at SMTP:** Check the sender, recipient, and datasource credentials, then test the email query separately.

## See also

- [Workflow Triggers](/workflows/reference/workflow-triggers) for trigger settings.
- [Run History](/workflows/reference/run-history) for investigating individual executions.
