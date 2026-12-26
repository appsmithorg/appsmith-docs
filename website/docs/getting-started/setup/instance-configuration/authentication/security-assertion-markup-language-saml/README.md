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
Self-hosted instances are moving SAML sign-in from the bundled Keycloak broker to native SAML, built into the Appsmith server. From v2.7.0 you can switch with `APPSMITH_SAML_ENGINE`. From v2.8.0, when `APPSMITH_SAML_ENGINE` is unset or `auto`, Appsmith switches by itself once native SAML can serve sign-in and its checks pass. Set it to `keycloak` to stay on Keycloak. v2.9.0 removes Keycloak, so [upgrade to v2.8.4 before v2.9.0](/getting-started/setup/instance-management/native-saml-migration#upgrade-to-v284-before-v290). In most cases, your identity provider needs no change. See [Native SAML migration](/getting-started/setup/instance-management/native-saml-migration).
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
