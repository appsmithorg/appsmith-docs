# Email and SMTP Errors

This page shows how to resolve common email and SMTP delivery errors on self-hosted Appsmith.

### Password reset or invite emails not arriving

#### Cause

The SMTP configuration is missing or incorrect, so password reset, invite, and verification emails are never delivered even though the account exists.

#### Solution

- From Appsmith v2.8, an instance administrator can let a person in without email. See [Reset a Password or Recover an Account](/getting-started/setup/instance-management/recover-account).
- Verify your SMTP settings and use the **SEND TEST EMAIL** button in the admin email settings to confirm the configuration. A toast indicates success or failure, and a test email is sent on success. See [Email configuration](/getting-started/setup/instance-configuration/email).
- For provider-specific setup (Gmail app passwords, SendGrid, Microsoft 365, Amazon SES), follow the [Email setup guides](/getting-started/setup/instance-configuration/email).

### Reset your password when email delivery is not working

#### Cause

You cannot log in and no password reset email is being delivered, so you are locked out even though the account exists in the database.

#### Solution

On Appsmith v2.8 and later:

- If an instance administrator can sign in, they generate a one-time link for your account in **Admin Settings** > **Account recovery**.
- If no instance administrator can sign in, run `appsmithctl recover-account` in the Appsmith container.
- For the steps, see [Reset a Password or Recover an Account](/getting-started/setup/instance-management/recover-account).

On versions earlier than v2.8:

- Even without working email, initiate the password reset flow in the UI, then check the backend server logs for the generated password reset URL and open it in your browser to reset the password.
- See the community guide: [How to reset an Appsmith account password without email](https://community.appsmith.com/content/guide/how-reset-appsmith-account-password-without-email).

:::caution This method does not work on v2.8 and later
From v2.8, Appsmith no longer writes the password reset URL to the server logs. Use the **Account recovery** page or `appsmithctl recover-account`.
:::

### SMTP authentication or TLS configuration

#### Cause

Emails fail to send or are marked as spam because SMTP authentication or TLS is not enabled for the connection to the mail server.

#### Solution

- Set `APPSMITH_MAIL_SMTP_AUTH=true` to authenticate with the SMTP server.
- Set `APPSMITH_MAIL_SMTP_TLS_ENABLED=true` to use TLS for the connection. See [Environment variables](/getting-started/setup/environment-variables).
- Choose the correct port for your provider: 587 for submission with StartTLS, 465 for SMTPS, or 25 for non-encrypted transport.
- Optionally set `APPSMITH_REPLY_TO` for the ReplyTo address.
