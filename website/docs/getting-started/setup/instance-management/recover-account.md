---
description: Reset a password or recover an account on self-hosted Appsmith, with or without an email service.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Reset a Password or Recover an Account

This page shows how to reset a password, activate an invited account, and recover an administrator account on a self-hosted Appsmith instance. Two of the three methods need no email service.

:::info Available from Appsmith v2.8
The **Account recovery** page in Admin Settings and the `appsmithctl recover-account` command are available from Appsmith v2.8. See [What changed in v2.8](#what-changed-in-v28).
:::

## Choose a method

| Situation | Method |
| --- | --- |
| The instance has an email service, and the person can read their mailbox. | [Forgot password](#reset-a-password-by-email) |
| The instance has no email service, or the email does not arrive, and an instance administrator can sign in. | [Recovery link from an administrator](#generate-a-recovery-link-as-an-administrator) |
| A person was invited, got no email, and cannot sign in. | [Recovery link from an administrator](#generate-a-recovery-link-as-an-administrator). The link activates the account. |
| No instance administrator can sign in. | [`appsmithctl recover-account`](#recover-an-instance-administrator-from-the-server) |

All three methods give a link that sets a password. Every link:

- Expires after 15 minutes.
- Works once.
- Signs the account out of all other sessions when it is used.

A person who signs in through single sign-on (SSO) does not need a link. They sign in through your identity provider.

## Reset a password by email

Use this when your instance has an [email service](/getting-started/setup/instance-configuration/email).

1. On the sign-in page, click **Forgot password**.
2. Enter the email of the account and click **Send reset link**.
3. Open the link in the email within 15 minutes and set a new password.

What to know:

- The page shows the same message whether or not an account uses that email.
- An account can request a link three times in 24 hours.
- Set [`APPSMITH_BASE_URL`](/getting-started/setup/environment-variables#appsmith_base_url) to the address people use to open Appsmith. Without it, Appsmith sends no reset email.
- When the instance has no email service, the page says so and tells the person to ask their administrator. Use one of the next two methods.

## Generate a recovery link as an administrator

Use this when email is not set up or does not arrive. You generate a link and hand it to the person.

### Prerequisites

- A self-hosted instance on Appsmith v2.8 or later. This method is not available on Appsmith Cloud.
- You are an instance administrator. On the Business and Enterprise editions with [granular access control](/advanced-concepts/granular-access-control/reference/default-roles), you need both the **Organization Administrator Role** and the **Instance Administrator Role**.
- You sign in with an email and password. You enter your own current password to confirm the request. An administrator who signs in only through SSO uses [`appsmithctl recover-account`](#recover-an-instance-administrator-from-the-server).
- Form login is turned on. See [Authentication](/getting-started/setup/instance-configuration/user-management#authentication).
- [`APPSMITH_BASE_URL`](/getting-started/setup/environment-variables#appsmith_base_url) is set, and you opened Appsmith through that address.

### Steps

1. Go to **Admin Settings** > **Account recovery**.
2. Click **Generate link**.
3. Enter the **Account email** of the person, and **Your current password**. Enter the password you sign in with, not the password of that account.
4. Click **Generate link**.
5. Click **Copy link**, and send the link to the person through a channel you trust.

The window shows the link once. You cannot see it again after you close the window. If the link expires before the person uses it, generate a new one.

On the Business and Enterprise editions, you can also start from **Admin Settings** > **Users**: open the menu of a user and click **Generate recovery link**. This action is not shown for a user that your identity provider created through SCIM.

### What the link does

| Account | Link | Result |
| --- | --- | --- |
| Active account | Recovery link | The person sets a new password. |
| Invited account that was never activated | Activation link | The person sets a password, and the account becomes active. |

What to know:

- A new link replaces any earlier link for that account.
- While a link from an administrator is valid, **Forgot password** sends no email for that account.
- A wrong entry of your own password uses one of your five sign-in attempts in 24 hours.
- You cannot generate a link for a system account, or for an account that signs in through SSO.
- On the Business and Enterprise editions, the [audit log](/advanced-concepts/audit-logs) records when a link is generated and when it is used. The log never holds the link.

### Invite a user when the instance has no email service

An invitation then sends no email. After you invite a user, the invite form shows a note that says so. To let the new user in:

1. Invite the user as usual.
2. Generate a link for that email, as described in the preceding steps.
3. Send the activation link to the user. They set a password and can sign in.

## Recover an instance administrator from the server

Use this when no instance administrator can sign in. For example, the only administrator forgot their password and the instance has no email service, or SSO is not working. You need shell access to the Appsmith container.

The command asks the running Appsmith server for a link. It does not read or change the database.

### Prerequisites

- Appsmith v2.8 or later, with the Appsmith server running.
- Shell access to the Appsmith container or pod.
- Form login is turned on. If it is off, run [`appsmithctl enable-form-login`](/getting-started/setup/instance-management/appsmithctl#enable-form-login) first.

### Steps

Run the command in an interactive terminal:

<Tabs queryString="current-platform">
  <TabItem label="Docker" value="docker">

```bash
docker exec -it <container_name> appsmithctl recover-account
```

  </TabItem>
  <TabItem label="Kubernetes" value="kubernetes">

```bash
kubectl exec -it <pod_name> -n <namespace> -- appsmithctl recover-account
```

  </TabItem>
</Tabs>

Then follow the prompts:

1. Enter the email of the instance administrator.
2. If the command asks for the address of the instance, enter the address people use to open Appsmith, for example `https://appsmith.example.com`. The command asks this only when `APPSMITH_BASE_URL` is not set.
3. If the administrator signs in through SSO, the command explains what a local password means and asks you to type `yes`.
4. Copy the link that the command prints, and give it to the administrator through a channel you trust.

What to know:

- The command serves instance administrator accounts only. For any other account, use the **Account recovery** page.
- The command prints the link once, to your terminal. It does not run in a script or a pipe.
- Do not redirect or record the output of `docker exec` or `kubectl exec`. That output holds the link.
- Run one `recover-account` command at a time.
- Set `APPSMITH_BASE_URL` after you recover the account. Password reset emails and the **Account recovery** page need it.
- The command is not supported on Heroku.

:::caution Local password for an SSO administrator
When you continue for an administrator who signs in through SSO, that account gets a local password. The password works in addition to SSO, and it does not go through the multi-factor check of your identity provider. It stops working only when form login is turned off.
:::

## What changed in v2.8

- Appsmith no longer writes password reset links to the server log. Earlier versions wrote the link to the log, and some guides used that to reset a password without email. That method does not work on v2.8 and later. Use the **Account recovery** page or `appsmithctl recover-account`.
- The access log of the built-in proxy shows `token=REDACTED` in place of the token of a link.
- A reset link expires after 15 minutes and works once.
- A reset link that was requested before the upgrade to v2.8 stops working. Request a new one.

After you upgrade to v2.8:

- Treat server and proxy logs written before the upgrade as sensitive. Restrict or remove them according to your retention rules.
- If another proxy or load balancer sits in front of Appsmith, its access log can still hold the token of a link that someone opens. Hide the `token` query value in that log, or restrict who can read it.

## Troubleshooting

| Message | What to do |
| --- | --- |
| `APPSMITH_BASE_URL is not set on this instance.` | Set [`APPSMITH_BASE_URL`](/getting-started/setup/environment-variables#appsmith_base_url) and restart Appsmith. To recover an administrator right away, use `appsmithctl recover-account`, which asks for the address. |
| `You opened Appsmith through an address that differs from APPSMITH_BASE_URL.` | Open Appsmith through the address in `APPSMITH_BASE_URL`, then try again. |
| `Cannot generate a link for this email.` | Check the spelling. No account uses this email, or it is a system account, or it signs in through SSO. |
| `Form login is turned off for this instance.` | Turn on form login in **Admin Settings** > **Authentication**, or run `appsmithctl enable-form-login`. |
| `You sign in with single sign-on and have no password.` | Ask an administrator who has a password, or run `appsmithctl recover-account` on the server. |
| `Only instance administrators can generate a link.` | Ask an instance administrator. On the Business and Enterprise editions, the administrator needs both administrator roles. |
| `Too many attempts.` | Wait up to 24 hours, or run `appsmithctl recover-account` on the server. |
| The command says that the server is not running or not ready. | Start Appsmith, wait until it is ready, then run the command again. |
| The command says that it did not get a link, and that the server may have generated one. | Run the command again. A new link replaces the earlier one. |

## See also

- [`appsmithctl`](/getting-started/setup/instance-management/appsmithctl): reference for the command-line utility.
- [Email configuration](/getting-started/setup/instance-configuration/email): set up an email service.
- [Email and SMTP errors](/help-and-support/troubleshooting-guide/email-smtp-errors): fix email delivery.
