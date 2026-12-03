---
description: Remove users from self-hosted Appsmith instances and the Customer Portal, and understand how user removal affects seat assignments.
toc_max_heading_level: 2
---

# Remove Users from the Customer Portal

This page explains how to remove users from a self-hosted Appsmith instance and the [Appsmith Customer Portal](https://customer.appsmith.com/). It applies to self-hosted Business and Enterprise licenses managed through the Customer Portal.

To remove a user completely, delete them from every instance using the license, then delete their entry in the Customer Portal. Removing a user from only one location can leave a stale entry or allow the user to reappear after sync.

## Prerequisites

- Permission to delete users on each Appsmith instance using the license.
- Access to user management in the Customer Portal for that license.
- A list of all instances using the license, including production, staging, and development.

To check which license an instance uses, open **Admin Settings → License & plans** and compare it with the license in the Customer Portal. The account used to sign in to an Appsmith instance may differ from the account used to manage its license in the portal.

## Remove users

### Delete users from each instance

1. Sign in to an Appsmith instance as an administrator with permission to delete users.
2. Open **Admin Settings → Users**. Depending on your version, this page may appear under **Access Control → Users**.
3. Find and delete each user you want to remove.
4. Repeat these steps on every instance using the same license.

Removing a user from a workspace or application alone does not complete removal from the instance and the Customer Portal.

### Delete users from the Customer Portal

1. Sign in to the [Customer Portal](https://customer.appsmith.com/) with the account associated with your license.
2. Open **Users** in the sidebar.
3. Search for the users you want to remove and select the checkbox beside each user. Users can be deleted whether or not they have a seat assigned.
4. Click **Delete**.

   ![Customer Portal Users page with one user selected and the Delete action in the selection bar](/img/customer-portal-users-select.jpg)

5. In the **Delete Members** dialog, review the selected email addresses. Members with active seats will have those seats unassigned.
6. Confirm the deletion. The confirmation button includes the number of selected members, for example, **Delete 1 member**.

   ![Delete Members dialog listing the selected member, the seat unassignment warning, and the Delete 1 member button](/img/customer-portal-delete-members.jpg)

7. Confirm that the deleted users no longer appear in the list.

   ![Customer Portal Users page after deletion, showing the success message and the remaining users](/img/customer-portal-users-after-delete.jpg)

:::note User sync
Appsmith instances send their user lists to the Customer Portal on an hourly schedule. If a deleted portal user still exists on an instance using the license, they can reappear after the next sync. Delete users from all linked instances first, then remove their portal entries. Check the portal again after the next sync to confirm they remain removed.
:::

## Users and seats

User records, seat assignments, and purchased seats are separate parts of license management.

| Action | Effect |
| --- | --- |
| Delete a user from an instance | Removes the local user. Repeat on every instance using the license, then remove the portal entry. |
| Click **Unassign seats** in the portal | Removes the selected users' seat assignments. It does not delete their user records from the instances or the portal. |
| Click **Delete** in the portal | Removes the selected portal member entries and unassigns any active seats they hold. It does not delete the users from Appsmith instances. |
| Click **Modify seats** | Manages the purchased seat quantity separately from the user list. |

After removing users, review your purchased seat quantity and subscription separately. User deletion does not confirm a subscription change or a refund of earlier charges. Contact Appsmith support if you need help with billing.

## Troubleshooting

### Deleted users reappear

Check every instance using the same license. A user left on a staging or development instance can be synced back into the portal even after removal from production. Delete the user from all instances, then delete the portal entry again.

### The portal shows users who are absent from the instance

Verify that the instance and portal use the same license, then check for other instances sharing it. After removing a user from all instances, delete their portal entry as well. Local deletion alone can leave the user listed in the portal.

### The Users page or delete action is unavailable

Confirm that you are signed in to the portal account associated with the correct license. If user management is unavailable, including during a trial, contact [Appsmith support](/product/support) before purchasing seats you do not need.

### User deletion fails

If deletion fails on an instance, check that your administrator account has permission to delete the affected user. If deletion fails in the portal, or you cannot select a user without a seat, contact Appsmith support.

Include the affected email addresses, the URLs of all instances using the license, your plan type, the error message, and screenshots of the instance and portal user lists. Include when you attempted the removal so Support can check the sync timing.

## See also

- [User Management](/getting-started/setup/instance-configuration/user-management)
- [License and Activation Errors](/help-and-support/troubleshooting-guide/license-and-activation-errors)
- [Cancel Subscription or Downgrade to Free Plan](/getting-started/setup/manage-plans/downgrade-plan)
