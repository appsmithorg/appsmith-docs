---
description: See the instance version and release notes, review notices that need administrator attention, and complete upgrade checkpoints.
---

# Admin central

Admin central shows important information about your Appsmith instance in one place:

- The current version of the instance
- The release notes
- Notices from Appsmith about changes that need administrator attention
- Upgrade checkpoints that you must complete before you upgrade past a release

The Community edition (`appsmith-ce` image) shows the version and the release notes. Notices and checkpoints appear only on the Commercial edition (`appsmith-ee` image).

Only users with Instance Administrator privileges can access Admin central. On self-hosted instances, it appears under **Instance** in **Admin Settings**. It is not available on Appsmith Cloud or on deployments with multiple organizations enabled.

## Open Admin central

1. Sign in as an instance administrator.
2. Open **Admin Settings**.
3. Under **Instance**, select **Admin central**.

## Version and release notes

The top of the page shows the **Current version** of the instance.

Below it, the **Release notes** callout opens the release notes. Air-gapped instances do not show this callout. For more information, see [Air-gapped edition](/getting-started/setup/installation-guides/air-gapped).

## Notices

Appsmith adds a notice when a change in a current or upcoming release requires administrator attention. A notice can include:

- A title and short description of the change
- A severity indicator that distinguishes informational updates from items that require action
- Summary details for your instance, such as counts or status
- An expandable list of affected items, when more details are available
- A **Learn more** link to the documentation for that change

If a notice says you must complete work on this instance before you upgrade, follow that notice's documentation first. When no notice applies to your instance, this section does not appear.

## Checkpoints

The **Checkpoints** section lists the upgrade checkpoints for your instance. You must complete or override a pending checkpoint before you can upgrade past it. Click **How checkpoints work** to read [Upgrade checkpoints](/getting-started/setup/instance-management/upgrade-checkpoints).

- **Collected** lists the checkpoints this instance has completed, with the version, the checkpoint name, the outcome, who completed it, and when.
- **Pending** lists the checkpoints that still need attention. While a checkpoint is pending, the section shows **Upgrade blocked**.

When no checkpoint is pending, **Pending** shows:

> No checkpoint pending. Nothing blocks your next upgrade.

For the checkpoint required before v2.6, see [v2.5.2 workflow engine transition](/getting-started/setup/instance-management/upgrade-checkpoint-v2.5.0-temporal). For the SAML checkpoint required before v2.9.0, see [Upgrade to v2.8.4 before v2.9.0](/getting-started/setup/instance-management/native-saml-migration#upgrade-to-v284-before-v290).

## If the page does not load

If Appsmith cannot load instance information, refresh the page. Make sure you are still signed in as an instance administrator. If a checkpoint section shows an error, click **Retry**.

## Related

- [Admin Settings](/getting-started/setup/instance-configuration/admin-settings)
- [Instance Settings](/getting-started/setup/instance-configuration/instance-settings)
- [Upgrade checkpoints](/getting-started/setup/instance-management/upgrade-checkpoints)
- [Update Appsmith](/getting-started/setup/instance-management/update-appsmith)
