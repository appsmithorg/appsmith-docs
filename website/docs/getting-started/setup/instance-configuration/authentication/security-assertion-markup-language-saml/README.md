---
description: >-
  Getting started with SAML integration in Appsmith.
title: SAML SSO
hide_title: true
---

<!-- vale off -->

<div className="tag-wrapper">
 <h1>SAML SSO</h1>

<Tags
tags={[
{ name: "Enterprise", link: "https://www.appsmith.com/pricing", additionalClass: "enterprise" }
]}
/>

</div>

<!-- vale on -->

Appsmith provides a way to integrate with Security Assertion Markup Language (SAML), enabling users to sign in to the Appsmith account using their SAML identity providers.

:::info
From v2.9.0, SAML is built into the Appsmith server (native SAML), and Appsmith no longer includes Keycloak. On v2.8.x and older, the bundled Keycloak broker can handle SAML sign-in too. The URLs that you enter at your identity provider are the same on every version.

If you upgrade an instance that uses SAML, or used it before, [upgrade to v2.8.4 before v2.9.0](/getting-started/setup/instance-management/native-saml-migration#upgrade-to-v284-before-v290). For everything else about the two engines, see [Native SAML migration](/getting-started/setup/instance-management/native-saml-migration).
:::

## SAML providers

Appsmith offers seamless integration with various popular SAML providers. To get started, select one of the below-listed providers and follow the instructions to configure SAML integration:

<div className="containerBorder">
<div className="containerGrid" style={{ flexWrap: "wrap" }}>
        <div className="columnGrid column-one" align="center">
            <div className="containerCol">
                <a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/auth0">
                <img className="containerImage" src="/img/auth0.png" alt="auth0-logo"/>
                </a> 
            </div> 
            <b><a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/auth0">Auth0</a></b><br/>
        </div>
        <div className="columnGrid column-two" align="center">
         <div className="containerCol">
                <a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/active-directory">
                <img className="containerImage" src="/img/Microsoft-Entra-ID.png" alt="AD-logo"/>
                </a>     
            </div> 
            <b><a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/active-directory">Microsoft Entra ID</a></b><br/>
        </div>
        <div className="columnGrid column-one" align="center">
          <div className="containerCol">
                <a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/okta">
                <img className="containerImage" src="/img/okta.png" alt="Okta-logo"/>
                </a>   
            </div> 
            <b><a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/okta">Okta</a></b>
        </div>
        <div className="columnGrid column-one" align="center">
          <div className="containerCol">
                <a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/ping-identity">
                <img className="containerImage" src="/img/ping_identity.png" alt="ping-identity-logo"/>
                </a>   
            </div> 
            <b><a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/ping-identity">Ping Identity</a></b>
        </div>
        <div className="columnGrid column-one" align="center">
            <div className="containerCol">
                <a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/adfs">
                <img className="containerImage" src="/img/adfs-windows-server.svg" alt="Windows Server for AD FS"/>
                </a>
            </div>
            <b><a href="/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/adfs">AD FS</a></b>
        </div>
</div>
</div>

## Before you set up SAML

1. Set up [email](/getting-started/setup/instance-configuration/email) and [`APPSMITH_BASE_URL`](/getting-started/setup/environment-variables#appsmith_base_url), and test that mail arrives. A user who already has an Appsmith account may have to confirm their email once, with a link that Appsmith sends them.
2. Keep an administrator who can sign in without SAML, for example with email and password.

## Change a connected SAML setup

From v2.9.0, you can change **Trust email** and the **Signing certificate** of a connected SAML setup without disconnecting it. Sign in as an instance administrator, and go to **Admin Settings** > **Authentication** > **SAML 2.0**. After you change a setting, click **Save changes**.

On v2.8.x and older, the page doesn't offer these settings. To change the signing certificate there, see `SIGNATURE_INVALID` under [Sign-in errors](/getting-started/setup/instance-management/native-saml-migration#sign-in-errors).

To change anything else, such as the claims or the identity provider, disconnect SAML and set it up again. First follow [Before you disconnect SAML](#before-you-disconnect-saml).

### Trust email

Turn on **Enable Trust email** only if your identity provider controls its users' email addresses, and users can't change their own. A user's first SAML sign-in can then reach their existing Appsmith account with the same email without a confirmation link. This doesn't apply to the accounts of instance administrators, or to users who type their email at sign-in because your identity provider sends none.

Trust email is off after every new SAML setup. A change applies from the next sign-in.

### Replace the signing certificate

Your identity provider signs its SAML responses with a certificate. When it changes this certificate, add the new one in Appsmith first, so that sign-in keeps working:

1. Get the new X.509 certificate from your identity provider, before it starts to sign with it.
2. In **Admin Settings** > **Authentication** > **SAML 2.0**, paste the new certificate into **Signing certificate**. The page shows when each current certificate expires.
3. Keep **Keep accepting the current certificate too** selected, and click **Save changes**. Appsmith now accepts both certificates.
4. Switch your identity provider to the new certificate. Then sign in once with SAML from the Appsmith sign-in page.
5. Paste the new certificate again, clear **Keep accepting the current certificate too**, and click **Save changes**. Appsmith now accepts only the new certificate.

If your identity provider already signs with the new certificate, SAML sign-in fails until you save it. Sign in to Appsmith another way, and start with step 2. If no instance administrator can sign in another way, see [Recover an instance administrator from the server](/getting-started/setup/instance-management/recover-account#recover-an-instance-administrator-from-the-server).

If the page says that SAML sign-in is paused, see [Resume a paused SAML sign-in](/getting-started/setup/instance-management/native-saml-migration#resume-a-paused-sign-in).

## Before you disconnect SAML

Disconnecting SAML removes the SAML settings, Appsmith's SAML keys, and the links between your identity provider's users and their Appsmith accounts. The accounts stay. On v2.8.4, disconnect SAML only as [If you can't finish the handoff](/getting-started/setup/instance-management/native-saml-migration#if-you-cannot-finish-the-handoff) describes. On an older version, contact Appsmith support first.

Before you disconnect SAML on v2.9.0:

1. Try to fix the connected setup first. You can [replace the signing certificate](#replace-the-signing-certificate) or [resume a paused sign-in](/getting-started/setup/instance-management/native-saml-migration#resume-a-paused-sign-in) without disconnecting.
2. [Back up your instance](/getting-started/setup/instance-management/backup-and-restore/backup-instance), and keep the current SAML settings at your identity provider. You need both to go back.
3. Make sure that an administrator can sign in without SAML, for example with email and password.
4. If you plan to set up SAML again, set up [email](/getting-started/setup/instance-configuration/email) and [`APPSMITH_BASE_URL`](/getting-started/setup/environment-variables#appsmith_base_url), and test that mail arrives. After a new setup, users who already have an account may have to confirm their email once, with a link that Appsmith sends them. If you can't set up email, you can turn on [Trust email](#trust-email) right after the new setup, but only if your identity provider controls its users' email addresses. Whether a user still gets a confirmation link depends on how your identity provider sends their email, so test with one returning user from each group of users. Trust email doesn't apply to instance administrators. Without email, they sign in with email and password, so check before you disconnect that each of them has a password that works, or plan to give them one with `appsmithctl recover-account`. That password works in addition to SAML. It also doesn't apply to users who type their email at sign-in because your identity provider sends none. To reach an existing account, they need the mailed link. Either way, a user reaches the account that has the email address your identity provider sends for them, so first check there that no address has passed to another person, and that each user's address is still the address of their Appsmith account. A user whose address changed gets a new, empty account or is refused, depending on your sign-up settings. An account that has a password, and whose email was never verified, loses that password at that first SAML sign-in. Appsmith then also signs it out everywhere and ends its MCP tokens.
5. Block at your identity provider every user whom you disabled in Keycloak before v2.9.0. After a new setup, Appsmith no longer refuses them. The SAML entry in Admin central says how many the last copy from Keycloak held. See [Users disabled in Keycloak](/getting-started/setup/instance-management/native-saml-migration#users-disabled-in-keycloak).
6. If you set options for the SAML provider in Keycloak's admin console before v2.9.0, for example **Force authentication** or **Want assertions encrypted**, a new setup starts without them, and the SAML page has no setting for them. Appsmith still requires your identity provider's signature on each SAML response or assertion. If you rely on one of these options, contact Appsmith support first.
7. Check at your identity provider whether it encrypts assertions or NameIDs. A new setup doesn't publish an encryption certificate, so you turn the encryption off there. If the encryption must stay on, keep your current setup and contact Appsmith support.

After you set up SAML again:

- If your identity provider checks signed sign-in requests, set SAML up from its metadata, which must ask for signed requests (`WantAuthnRequestsSigned`). Appsmith signs its requests only then. Then import Appsmith's SP metadata there again: `https://<your-domain>/api/v1/saml/native/metadata`. A new setup creates new keys.
- If your identity provider encrypts assertions or NameIDs, turn that off there. A new setup doesn't publish an encryption certificate.
- Check apps that read `appsmith.user.userClaims.sub`. Appsmith's own `sub` for a user changes when they sign in to the new setup.
