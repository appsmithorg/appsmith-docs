---
description: Guide on configuring environment variables for Appsmith developers and DevOps engineers.
toc_max_heading_level: 3
---

# Environment Variables

Environment variables play a crucial role in configuring different aspects of your Appsmith instance, such as authentication, logging levels, email settings, and more. These variables are available in a configuration file located in your Appsmith installation directory. For example, if you’ve installed Appsmith using Docker, you’ll find the `docker.env` file under `<Appsmith_Installation_Directory>/stacks/configuration`. This page provides a detailed description of each environment variable, along with its purpose and usage.

:::caution important
Settings configured using Environment Variables take precedence over those set through the [Admin Settings](/getting-started/setup/instance-configuration/admin-settings) UI.
:::

### Admin email

The following environment variable is used to set up instance administrator for your Appsmith instance.

##### `APPSMITH_ADMIN_EMAILS`

<dd>
    Specify the email addresses of users who will have Instance Administrator privileges. These administrators have full control over all instance settings. To assign more than one user as Instance Administrator, separate their email addresses with commas. For example: `admin@techcorp.com, supportadmin@techcorp.com`. This grants Instance Administrator access to both users. For more information about Instance Administrator permissions, see the [Instance Administrator](/advanced-concepts/granular-access-control/reference/default-roles#instance-administrator-role) Role.
</dd>

<!-- vale off -->
<br/>
<div className="tag-wrapper">

### OIDC OAuth

<Tags
tags={[
{ name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
]}
/>
</div>

<!-- vale on -->

The following environment variables help in configuring OAuth 2.0 authentication with your OIDC provider, enabling seamless login experiences and allowing Appsmith applications to authenticate users with their existing OIDC credentials. For provider-specific configuration instructions, see [OpenID Connect SSO](/getting-started/setup/instance-configuration/authentication/openid-connect-oidc).

##### `APPSMITH_OAUTH2_OIDC_CLIENT_ID`

<dd>
    This variable represents your OIDC OAuth 2.0 Client ID used for authenticating users via the OIDC provider. It's a public identifier for your application. Get your OIDC OAuth 2.0 Client ID by registering your Appsmith instance with your provider and setting it as the variable's value.
</dd>

##### `APPSMITH_OAUTH2_OIDC_CLIENT_SECRET`

<dd>
    This variable, in conjunction with the OIDC Client ID, holds the secret key provided by your OIDC provider to authenticate your application's requests securely. Set this variable with the Client Secret provided by your provider upon creating your OIDC application. Ensure that you store it securely and do not expose it publicly.
</dd>

##### `APPSMITH_OAUTH2_OIDC_AUTHORIZATION_URI`

<dd>
    Specifies the endpoint where Appsmith redirects users to authenticate with your OIDC provider. Set this variable to the `authorization_endpoint` value from your provider's OIDC discovery document.
</dd>

##### `APPSMITH_OAUTH2_OIDC_TOKEN_URI`

<dd>
    Specifies the endpoint Appsmith uses to exchange an authorization code for tokens. Set this variable to the `token_endpoint` value from your provider's OIDC discovery document.
</dd>

##### `APPSMITH_OAUTH2_OIDC_JWK_SET_URI`

<dd>
    Specifies the endpoint that provides your OIDC provider's JSON Web Key Set (JWKS). Appsmith uses these public keys to verify ID token signatures. Set this variable to the `jwks_uri` value from your provider's OIDC discovery document.
</dd>

##### `APPSMITH_OAUTH2_OIDC_USER_INFO`

<dd>
    Specifies the endpoint Appsmith uses to retrieve claims about the authenticated user. Set this variable to the `userinfo_endpoint` value from your provider's OIDC discovery document.
</dd>

##### `APPSMITH_OAUTH2_OIDC_USERNAME_ATTRIBUTE`

<dd>
    Specifies the name of the claim that contains the user's email address. Set this variable to the claim exposed by your OIDC provider, typically `email`.
</dd>

##### `APPSMITH_OAUTH2_OIDC_SCOPE`

<dd>
    Specifies the comma-separated list of OIDC scopes Appsmith requests during authentication. Include the required `openid` and `email` scopes. You can also include `profile` and other scopes supported by your provider. For example, `openid,email,profile`.
</dd>


### Google OAuth

The following environment variables help in configuring OAuth 2.0 authentication with Google, enabling seamless login experiences and allowing Appsmith applications to authenticate users with their existing Google credentials.

##### `APPSMITH_OAUTH2_GOOGLE_CLIENT_ID`

<dd>
    This variable stores the Client ID provided by Google during OAuth 2.0 configuration. It's unique to your application, identifying you during the authentication process with Google's servers. Set this variable to the Google OAuth 2.0 Client ID available in your Google Cloud Platform console under the credentials section for your project.
</dd>

##### `APPSMITH_OAUTH2_GOOGLE_CLIENT_SECRET`

<dd>
    This variable holds the Client Secret provided by Google for OAuth 2.0. The secret is confidential and used in server-to-server communications. Assign this variable with the Google OAuth 2.0 Client Secret obtained from the Google Cloud Platform console where you configured your OAuth credentials.
</dd>

### GitHub OAuth

The following environment variables help in configuring OAuth 2.0 authentication with GitHub, enabling seamless login experiences and allowing Appsmith applications to authenticate users with their existing GitHub credentials.

##### `APPSMITH_OAUTH2_GITHUB_CLIENT_ID`

<dd>
    This variable represents the GitHub OAuth 2.0 Client ID used for authenticating users via GitHub. It's a public identifier for your application. Get your GitHub OAuth 2.0 Client ID by registering your Appsmith instance as a GitHub OAuth application and setting it as the variable's value.
</dd>

##### `APPSMITH_OAUTH2_GITHUB_CLIENT_SECRET`

<dd>
    This variable, in conjunction with the Client ID, holds the secret key provided by GitHub OAuth 2.0 to authenticate your application's requests securely. Set this variable with the Client Secret provided by GitHub upon creating your OAuth application. Ensure that you store it securely and do not expose it publicly.
</dd>

<!-- vale off -->
<br/>
<div className="tag-wrapper">

### SAML

<Tags
tags={[
{ name: "Enterprise", link: "https://www.appsmith.com/pricing", additionalClass: "enterprise" }
]}
/>
</div>

<!-- vale on -->

On v2.8.x and older, the following environment variables control how Appsmith signs users in with SAML. From v2.9.0, Appsmith ignores them. For which Keycloak variables to keep for a rollback, see [Keycloak's data and settings after the upgrade](/getting-started/setup/instance-management/native-saml-migration#keycloak-data-after-v290). For setup instructions, see [SAML SSO](/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml).

##### `APPSMITH_SAML_ENGINE`

<dd>

From v2.9.0, Appsmith ignores this variable, and native SAML signs in every SAML user. You can remove it.

On v2.7.0 to v2.8.x, it selects the SAML engine: the bundled Keycloak broker, or native SAML, built into the Appsmith server. The value isn't case-sensitive. Restart Appsmith after you change it.

| Value | v2.8.x | v2.7.3 | v2.7.0 to v2.7.2 |
|---|---|---|---|
| Unset or empty (the default) | Appsmith chooses: native SAML once it can serve sign-in, Keycloak until then. It checks again about once a minute, without a restart. | Keycloak | Keycloak. An empty value also logs a warning. |
| `auto` | Same as unset. | Appsmith chooses: native SAML once it can serve sign-in, Keycloak until then. It checks again about once a minute, without a restart. | Keycloak, with a warning in the server log |
| `native` | Native SAML | Native SAML | Native SAML |
| `keycloak` | Keycloak | Keycloak | Keycloak |
| Any other value | Keycloak, with a warning in the server log | Keycloak, with a warning in the server log | Keycloak, with a warning in the server log |

:::caution
On v2.8.0, `native` makes every SAML sign-in fail, because the SAML response from your IdP goes to Keycloak instead of the Appsmith server. Unset, `auto`, and `keycloak` aren't affected. v2.8.1 fixes this. If you set `native`, use v2.8.1 or later. If you can't upgrade from v2.8.0 yet, remove the variable and restart Appsmith. See [Native engine on v2.8.0](/getting-started/setup/instance-management/native-saml-migration#native-engine-on-v280).
:::

On Helm, chart 3.9.5 and later leave this value empty. Charts 3.9.3 and 3.9.4 set it to `keycloak`, so an instance on those charts stays on Keycloak until you upgrade the chart or change the value.

For the automatic choice, what keeps Keycloak, and rollback, see [Native SAML migration](/getting-started/setup/instance-management/native-saml-migration).

```bash
# Let Appsmith choose (v2.8.x): leave the variable unset, or
APPSMITH_SAML_ENGINE=auto

# Always use native SAML
APPSMITH_SAML_ENGINE=native

# Always use Keycloak
APPSMITH_SAML_ENGINE=keycloak
```

</dd>

##### `APPSMITH_DISABLE_EMBEDDED_KEYCLOAK`

<dd>

From v2.9.0, this variable has no effect, because Appsmith doesn't include Keycloak.

On v2.8.x and older, set it to `1` to keep the bundled Keycloak from starting in the Appsmith container. Only the exact value `1` turns Keycloak off. Restart Appsmith after you change it.

SAML on the Keycloak engine needs Keycloak, and so do SAML setup and SAML changes in **Admin Settings**. From v2.8.1 to v2.8.x, native SAML can sign users in with Keycloak off, when `APPSMITH_SAML_ENGINE` is `native` and a copy of Keycloak's account links finished while native SAML was serving. See [Run native SAML without Keycloak](/getting-started/setup/instance-management/native-saml-migration#run-native-saml-without-keycloak).

```bash
APPSMITH_DISABLE_EMBEDDED_KEYCLOAK=1
```

</dd>

### Signup
With Appsmith, you can manage and control who can create accounts on the platform.


##### `APPSMITH_SIGNUP_DISABLED`

<dd>

Set to `true` to disable signup and prevent new user account creation. This is useful when you want to restrict access to your Appsmith instance, allowing only users who have been specifically invited to join. The signup page continues to show up but throws an error when a user tries to sign up. This environment variable's value does not affect the login behavior of existing users. When set:
* New, uninvited users cannot sign up using the signup form or the OAuth buttons. Both modes of signing up are not allowed.
* New, invited users can still signup using either the form or the OAuth buttons.

This configuration doesn't impact the sign-up of instance administrators, set using [`APPSMITH_ADMIN_EMAILS`](#appsmith_admin_emails) environment variables.
</dd>

##### `APPSMITH_SIGNUP_ALLOWED_DOMAINS`

<dd>

Restricts sign-up to emails from the domains you list. Separate the domains with commas. For example, `appsmith.com,gmail.com` lets only users with an `appsmith.com` or `gmail.com` email create an account.

```yaml
 APPSMITH_SIGNUP_ALLOWED_DOMAINS=appsmith.com,gmail.com
```

Appsmith compares the whole domain of the email, so list each subdomain you allow: `appsmith.com` doesn't allow `eng.appsmith.com`.

The domains a new user can sign up with depend on how they sign up:

* **Sign-up form**: the domains in `APPSMITH_SIGNUP_ALLOWED_DOMAINS`.
* **Single sign-on (Google, GitHub, OIDC, and SAML)**: the domains in `APPSMITH_SIGNUP_ALLOWED_DOMAINS` plus the domains in [`APPSMITH_OAUTH2_ALLOWED_DOMAINS`](#appsmith_oauth2_allowed_domains).

When both variables are empty, users from any domain can sign up.

The rule applies only when Appsmith creates a new account. It doesn't apply to:

* Existing users when they log in.
* Invited users. Inviting a user creates their account, so they can join even if their email domain isn't in the list.
* Instance administrators set in [`APPSMITH_ADMIN_EMAILS`](#appsmith_admin_emails).
</dd>

##### `APPSMITH_OAUTH2_ALLOWED_DOMAINS`

<dd>

Deprecated. Use [`APPSMITH_SIGNUP_ALLOWED_DOMAINS`](#appsmith_signup_allowed_domains) instead.

Adds domains that new users can sign up with through single sign-on (Google, GitHub, OIDC, and SAML). It doesn't affect the sign-up form. Separate the domains with commas.

When only this variable is set, single sign-on sign-up is limited to its domains, and the sign-up form accepts any domain. To apply one list to every sign-up method, move the domains to `APPSMITH_SIGNUP_ALLOWED_DOMAINS` and leave this variable empty.
</dd>

### Form Login

With Appsmith, you can manage user access and authentication methods in your instance. This helps streamline logins.

##### `APPSMITH_FORM_LOGIN_DISABLED`

<dd>

Set to `true` to turn off the default username and password login when the instance is first configured. Useful for administrators who want to enforce Single Sign-On (SSO) or limit authentication methods for added security and control.

Changing this variable after that initial setup does **not** update form login behavior in a running instance. To change form login afterward, use [`appsmithctl enable-form-login`](/getting-started/setup/instance-management/appsmithctl#enable-form-login) (alias `appsmithctl efl`) or toggle **Form Login** under **Admin Settings → User Management**, as described in [User Management](/getting-started/setup/instance-configuration/user-management#authentication).
</dd>

### Security

Configure security settings to protect your Appsmith instance against account takeover attacks and ensure secure authentication flows.

##### `APPSMITH_BASE_URL`

<dd>

Specifies the base URL of your Appsmith instance. When configured, this variable enables Origin header validation for password reset and email verification requests, preventing account takeover attacks.

When `APPSMITH_BASE_URL` is set, the system validates that the `Origin` header in password reset and email verification requests matches the configured base URL. Requests with mismatched origins are rejected, preventing attackers from:

- Using arbitrary Origin headers to redirect reset links to malicious domains
- Exploiting the password reset flow to send tokens to attacker-controlled endpoints
- Performing account takeover attacks through email verification redirects

**Configuration:**

You can configure this variable either:

- **Via Admin Settings UI**: Navigate to **Settings → Configuration → Appsmith Base URL**
- **Via environment variable**: Set the `APPSMITH_BASE_URL` environment variable in your configuration file

**Example:**

```yaml
APPSMITH_BASE_URL=https://appsmith.yourdomain.com
```

**Backward compatibility:**

If `APPSMITH_BASE_URL` is not set, the system maintains backward compatibility by skipping validation, ensuring existing deployments continue to function without changes. However, it is strongly recommended to set this variable to enable protection against account takeover attempts.

**Recommendation:**

We strongly recommend setting `APPSMITH_BASE_URL` in your environment configuration to enable this protection. This ensures that sensitive authentication flows are restricted to your trusted domain, significantly reducing the attack surface for account takeover attempts.

</dd>

##### `APPSMITH_RATE_LIMIT`

<dd>

Defines the maximum number of requests each client can make to the Appsmith backend per second. The default value is `100`, which helps guard the platform against abusive traffic while keeping normal usage unaffected. Set this variable to any positive integer to adjust the cap based on your infrastructure capacity, or set it to `disabled` to turn rate limiting off entirely.

```yaml
# Increase the limit
APPSMITH_RATE_LIMIT=250

# Disable rate limiting
APPSMITH_RATE_LIMIT=disabled
```

</dd>

### Email server

Configure your email server in Appsmith to handle application emailing needs. The following environment variables enable you to set up and manage these email-related capabilities for your Appsmith instance. For provider-specific steps, see [Email](/getting-started/setup/instance-configuration/email).

##### `APPSMITH_MAIL_ENABLED`

<dd>

Controls whether Appsmith can send emails. Use `true` to enable email capabilities or `false` to disable it. The default is `false`.

If you set up email in **Admin Settings** > **Email**, Appsmith sets this variable for you: `true` when the SMTP host is set, and `false` when it's empty.

</dd>

##### `APPSMITH_MAIL_HOST`

<dd>

Specifies the host address of the email server that Appsmith will use to send emails. This is part of the SMTP server configuration necessary for email delivery. Set this variable to the fully qualified domain name or IP address of your email server.

</dd>

##### `APPSMITH_MAIL_PORT`

<dd>

Indicates the port number on which the email server is listening. Different services use different ports; for example, port 25 for non-encrypted transport, 587 for submission with StartTLS, and 465 for SMTPS (deprecated). Select the appropriate port that corresponds to your email server's setup and protocols.

</dd>

##### `APPSMITH_MAIL_USERNAME`

<dd>

Used to authenticate with the email server and allows logging into your SMTP server. Provide the username configured at your email server for sending emails.

</dd>

##### `APPSMITH_MAIL_PASSWORD`

<dd>

The password corresponds to the username for the SMTP server. You must protect the secret as it grants access to your email-sending capabilities. Enter the password associated with your `APPSMITH_MAIL_USERNAME` to authenticate with the email server.
</dd>

##### `APPSMITH_MAIL_FROM`

<dd>

This is the email address displayed in the **From** field of the emails sent through Appsmith, essentially representing who the email is from. Set this to a valid email address that recipients of your emails can recognize and associate with. If it's empty, Appsmith uses `appsmith@localhost`.
</dd>

##### `APPSMITH_REPLY_TO`

<dd>

The **ReplyTo** address is the email displayed in the response field of Appsmith emails, indicating where replies will be sent. Set this to a valid email address that recipients can recognize and associate with the response destination.

</dd>

##### `APPSMITH_MAIL_SMTP_AUTH`

<dd>
Set to `true` if your SMTP server requires a username and password. Appsmith then logs in with `APPSMITH_MAIL_USERNAME` and `APPSMITH_MAIL_PASSWORD`.
</dd>

##### `APPSMITH_MAIL_SMTP_TLS_ENABLED`

<dd>
   
Determines whether the email server connection uses Transport Layer Security (TLS) for enhanced security, protecting email contents and credentials. Set to `true` to enable TLS.

</dd>

### External Database

Appsmith can connect to external providers for MongoDB and Redis. The associated environment variables ensure that Appsmith establishes a connection to external hosting rather than using the embedded MongoDB or Redis servers.

##### `APPSMITH_DB_URL`

<dd>

Appsmith uses this variable to connect to an external MongoDB instance. Set it to the full MongoDB URI supplied by the hosting service. This enables Appsmith to store data in your MongoDB database, ensuring control and ownership of the application data.

```js
APPSMITH_DB_URL=mongodb+srv://<USERNAME>:<PASSWORD>@<MONGO.HOST.NAME>/<DATABASENAME>
```

If your password or username contains special characters, URL encode them. For example, the password `Something@123` is URL encoded as `Something%40123`, as shown below:

```js
APPSMITH_DB_URL=mongodb://appsmithadmin:Something%40123@1.3.4.5:27017/appsmith?retryWrites=true
```

For more information about how to URL encode your username and password, see [Encode to URL-encoded format](https://www.urlencoder.org/).

</dd>

##### `APPSMITH_ENCRYPTION_PASSWORD`

<dd>
    The encryption password is critical for safeguarding your datasource credentials through encryption. Select a strong password that exhibits a good level of entropy to prevent easy decryption.
 </dd>

##### `APPSMITH_ENCRYPTION_SALT`

<dd>
    The encryption salt contributes to the security strategy by adding a layer of complexity during the encryption process. This long, unique string enhances encryption strength, making it more resistant to attacks such as brute-force attempts.
</dd>

##### `APPSMITH_KEYCLOAK_DB_URL`

<dd>

On v2.8.x and older, specifies the URL for the external PostgreSQL database (for example, an RDS instance) used by Keycloak. The connection string must be in the format: `postgresql://<username>:<password>@<hostname>:<port>/<database_name>`

If you already use SAML, move Keycloak's data before you change this variable. See [Move existing Keycloak data](/getting-started/setup/instance-configuration/external-postgresql-rds#move-existing-keycloak-data).

From v2.9.0, SAML doesn't use this variable, so a new instance doesn't need it. If you upgraded from v2.8.x, keep it: Appsmith can still use it for its `appsmith_ai` schema, and v2.8.x needs it after a rollback. See [Keycloak's data and settings after the upgrade](/getting-started/setup/instance-management/native-saml-migration#keycloak-data-after-v290).

</dd>

##### `APPSMITH_KEYCLOAK_DB_DRIVER`

<dd>
On v2.8.x and older, defines which database Keycloak uses. From v2.9.0, Appsmith ignores it, but v2.8.x needs it after a rollback. Accepted values:

- `postgresql`: the external PostgreSQL database in [`APPSMITH_KEYCLOAK_DB_URL`](#appsmith_keycloak_db_url).
- `h2`: the embedded H2 database in `/appsmith-stacks/data/keycloak`.

When this variable is not set, Keycloak uses `postgresql` if `APPSMITH_KEYCLOAK_DB_URL` is set, and `h2` otherwise.

Keycloak data does not move between the two databases. If your Keycloak data is in H2 and you set `APPSMITH_KEYCLOAK_DB_URL`, set this variable to `h2` to keep using it. See [SAML SSO login returns 502 after upgrading to v2.4 or later](/help-and-support/troubleshooting-guide/upgrade-migration-errors#saml-sso-login-returns-502-after-upgrading-to-v24-or-later).
</dd>


##### `APPSMITH_REDIS_URL`

<dd>
    Appsmith uses this variable to establish a link to an external Redis server, which Appsmith uses for session handling and caching operations. The connection string includes the Redis host, port number, and authentication credentials, for example `redis://:<password>@<host>:<port>`. Always include credentials for external or cloud-managed Redis, and use the `rediss://` scheme when encryption in transit is enabled. See [Enable authentication](/getting-started/setup/instance-configuration/external-redis#enable-authentication). MCP Server also uses this Redis instance to share MCP sessions across replicas. See [Run MCP Server on more than one replica](/getting-started/setup/instance-configuration/mcp-server#run-mcp-server-on-more-than-one-replica).
</dd>

##### `APPSMITH_REDIS_HOST`

<dd>
    Hostname, IPv4 address, or bracketed IPv6 address of an external Redis server. In v2.7.3 and later, Appsmith builds the Redis URL from this variable and the `APPSMITH_REDIS_PORT`, `APPSMITH_REDIS_PASSWORD`, and `APPSMITH_REDIS_TLS` variables. Set them as container environment variables, not in `docker.env`. An `APPSMITH_REDIS_URL` set as a container environment variable takes precedence. See [Connect with separate host, port, and password](/getting-started/setup/instance-configuration/external-redis#connect-with-separate-host-port-and-password).
</dd>

##### `APPSMITH_REDIS_PORT`

<dd>
    Port of the Redis server in [`APPSMITH_REDIS_HOST`](#appsmith_redis_host). Defaults to `6379`. See [Connect with separate host, port, and password](/getting-started/setup/instance-configuration/external-redis#connect-with-separate-host-port-and-password).
</dd>

##### `APPSMITH_REDIS_PASSWORD`

<dd>
    Password or AUTH token of the Redis server in [`APPSMITH_REDIS_HOST`](#appsmith_redis_host). Don't URL-encode it; Appsmith does that for you. Set it as a container environment variable. Appsmith doesn't send a password from `docker.env` to an external Redis server set with `APPSMITH_REDIS_HOST`. See [Connect with separate host, port, and password](/getting-started/setup/instance-configuration/external-redis#connect-with-separate-host-port-and-password).
</dd>

##### `APPSMITH_REDIS_TLS`

<dd>
    Set to `true`, in lowercase, to connect to the Redis server in [`APPSMITH_REDIS_HOST`](#appsmith_redis_host) with encryption in transit (`rediss://`). `APPSMITH_REDIS_SSL` does the same. See [Connect with separate host, port, and password](/getting-started/setup/instance-configuration/external-redis#connect-with-separate-host-port-and-password).
</dd>

### Custom domain

If you prefer to host your Appsmith instance on a personalized domain, you can do so by setting up a custom domain. Appsmith also provisions an SSL certificate through Let’s Encrypt, securing your application with HTTPS.

##### `APPSMITH_CUSTOM_DOMAIN`

<dd>
    Set this variable to your custom domain hostname only (for example, `apps.example.com`)—do not include `http://`, `https://`, a port, a path, or a trailing slash. If the value starts with `http://` or `https://`, Appsmith ignores it and runs without a custom domain; see [Custom domain is ignored or Save is disabled in Instance settings](/help-and-support/troubleshooting-guide/ssl-certificate-errors#custom-domain-is-ignored-or-save-is-disabled-in-instance-settings). For more information about how to set up Custom domain and SSL Certificate, see [Custom Domain and SSL](/getting-started/setup/instance-configuration/custom-domain) guide.
</dd>


### Telemetry

Monitoring the performance of your Appsmith instance is crucial for making informed decisions about feature improvements and resource allocation. For capacity planning guidance, see [Infrastructure and capacity planning](/getting-started/setup/infrastructure-sizing).

##### `APPSMITH_DISABLE_TELEMETRY`

<dd>

Telemetry allows Appsmith to collect anonymous usage data to improve the product and provide a better user experience.

You can configure this environment variable to enable or disable anonymous usage data collection. By default, telemetry is `enabled`. To disable it, set this variable to `true`.  For more details, see [Appsmith Telemetry](/product/telemetry).




```js
//To ENABLE telemetry (default behavior)
APPSMITH_DISABLE_TELEMETRY=false

//To DISABLE telemetry 
APPSMITH_DISABLE_TELEMETRY=true
```

</dd>

### Embed Appsmith

Embedding your Appsmith apps on external websites can expose them to clickjacking attacks. To mitigate this, Appsmith uses the `Content-Security-Policy` header with the `frame-ancestors` directive. For more details, refer to the [frame-ancestors documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/frame-ancestors).

Starting from Appsmith `v1.7.10`, apps are restricted from being loaded in a frame or iframe on domains other than the app's own domain. For instance, if your Appsmith instance is hosted at `http://mydomain.com`, only pages on `http://mydomain.com` can embed its apps.

You can configure or customize this behavior by using below environment variable:

##### `APPSMITH_ALLOWED_FRAME_ANCESTORS`

<dd>
This variable allows you to specify which domains can embed your Appsmith apps in a frame or iframe. Below are some examples:

- **Specific domain**: To allow a specific domain, such as `http://trusted-other.com`, use:

  ```yaml
  APPSMITH_ALLOWED_FRAME_ANCESTORS="'self' http://trusted-other.com"
  ```

- **Multiple domains**: To allow multiple domains, separate them with spaces:

  ```yaml
  APPSMITH_ALLOWED_FRAME_ANCESTORS="'self' http://trusted-other.com http://another-trusted.com"
  ```

- **Subdomains**: To allow all subdomains under `trusted-other.com`, use:

  ```yaml
  APPSMITH_ALLOWED_FRAME_ANCESTORS="'self' http://*.trusted-other.com"
  ```

The value must be a list of CSP `frame-ancestors` sources separated by spaces. Each item must be one of the following:

- `'self'`: the Appsmith instance's own origin.
- `*`: any site.
- A scheme source, such as `https:`.
- A host source, such as `trusted-other.com` or `https://trusted-other.com`. A host source can start with a scheme, use a `*.` wildcard as its first label (`https://*.trusted-other.com`), and end with a port (`:8443`, or `:*` for any port) and a path (`https://trusted-other.com/apps/`).

To block embedding everywhere, set the value to `'none'` with no other items. Leave the variable empty to allow only `'self'`.

:::caution
From Appsmith `v2.7.1`, Appsmith ignores a value in any other form and allows only `'self'`. After a restart, the container log shows:

```
APPSMITH_ALLOWED_FRAME_ANCESTORS is not a list of CSP frame-ancestors sources. Using 'self'.
```

Commas, semicolons, tabs, line breaks, query strings, and non-ASCII characters all make the value invalid, and so does `'none'` combined with other items. Rewrite such values as shown below, then restart Appsmith.

| Not accepted | Use instead |
| --- | --- |
| `https://trusted-other.com,https://another-trusted.com` | `https://trusted-other.com https://another-trusted.com` |
| `https://trusted-other.com; https://another-trusted.com` | `https://trusted-other.com https://another-trusted.com` |
| `https://trusted-other.com/?team=ops` | `https://trusted-other.com/` |
| `'none' https://trusted-other.com` | `'none'` or `https://trusted-other.com` |
:::
</dd>
For more information about embedding Appsmith, see the [Embed Appsmith](/advanced-concepts/embed-appsmith-into-existing-application) guide.

### Git Local File Path

Appsmith clones Git repositories to the local file system, which is attached to the persistent volume within the Docker container. To ensure the repositories are maintained across restarts, you need to specify a file path that points to the volume within the Docker container. When using the in-memory Git feature, Appsmith instead uses a RAM-backed path for Git operations while still relying on this variable to determine where repositories are checked out.

##### `APPSMITH_GIT_ROOT`

<dd>
This environment variable allows you to set a custom Git root path for your Appsmith Git repositories.

- For storage-based Git, set this to a directory on a persistent volume so repositories are created and persisted across restarts.
- For in-memory Git, set this to a RAM-backed path such as `/dev/shm` (or `/tmp/shm` for non-root containers), so repositories are checked out in memory for each Git operation. For migration steps and sizing guidance, see [In-Memory Git (Redis-backed)](/getting-started/setup/instance-configuration/in-memory-git).

To set the custom root path, use a configuration similar to the following:

```bash
# Persistent storage-based Git example
APPSMITH_GIT_ROOT=<path-to-repo-directory>

# In-memory Git example
APPSMITH_GIT_ROOT=/dev/shm
```
If this file path is not configured, repositories will be cloned but will not persist. This can lead to data loss during events like a Docker restart. Appsmith will attempt to re-clone the repositories if they are deleted, but configuring a suitable path (persistent volume or RAM-backed path for in-memory Git) is essential to avoid potential data loss.
</dd>

##### `APPSMITH_REDIS_GIT_URL`

<dd>
Specifies the Redis endpoint used by the in-memory Git feature to store and retrieve compressed Git repository blobs and branch metadata. Use a dedicated Redis instance for in-memory Git and size it based on the combined `.git` directory sizes of your connected repositories. For detailed migration steps and recommendations, see [In-Memory Git (Redis-backed)](/getting-started/setup/instance-configuration/in-memory-git).
</dd>

### MongoDB datasource security

##### `APPSMITH_DISABLE_MONGODB_SSRF_FILTER`

<dd>

Set this variable to `true` to disable the MongoDB server-side request forgery (SSRF) filter for your instance. By default, the filter blocks MongoDB datasources from connecting to Appsmith's own platform MongoDB. In v2.8.0, this block covers the platform database's hosts and addresses on every installation type, whether MongoDB is embedded or external, regardless of the database name or port. Existing apps and workflows that query the platform database stop working after the upgrade unless you explicitly allow these connections.

:::danger Security risk
Disabling the filter lets MongoDB datasources reach **any address the Appsmith server can reach**, including internal services. The setting applies to the entire instance and allows broader access than just the platform database. Set it to `true` only if you understand and accept these risks.
:::

For Docker, add the following to `stacks/configuration/docker.env`:

```bash
APPSMITH_DISABLE_MONGODB_SSRF_FILTER=true
```

For Kubernetes with Helm, add the variable under `applicationConfig` in `values.yaml`:

```yaml
applicationConfig:
  APPSMITH_DISABLE_MONGODB_SSRF_FILTER: "true"
```

Restart Appsmith or upgrade your Helm release to apply the change, then test the affected datasource and queries. See [Configure Appsmith instance using Environment Variables](/getting-started/setup/instance-configuration/configure-using-environment-variables) for deployment-specific steps.

Leave this variable unset to keep the filter enabled. To restore the protection after enabling access, remove the variable and apply the configuration change again. Queries that connect to the platform database will be blocked again.

This opt-in is required for the platform MongoDB connections used in [Monitor App Usage](/build-apps/how-to-guides/usage-app) and [Export Audit Logs](/build-apps/how-to-guides/export-audit-logs).

</dd>

### Client logging

Appsmith provides a way to enhance the log levels of your applications, aiding in monitoring client-side operations and troubleshooting issues. The following environment variable helps define the verbosity level of the logs that Appsmith will generate for client-side activities.

##### `APPSMITH_CLIENT_LOG_LEVEL`

<dd> 
This variable determines the level of detail that your client-side logs will capture. Ordered by their severity logging levels can also be adjusted based on the needs of your environment. The available levels are:

* `debug`: Provides informational logs useful for debugging. Set the level to `0` to turn on the `debug` log level.
* `error`: Logs error events that might signify a problem and warrant investigation. Set the level to `1` to turn on the `error` log level.

</dd>

### Google reCAPTCHA  
Ensure the safety of your applications and data by configuring security settings, including reCAPTCHA, to safeguard your instance against automated threats. Use the environment variables below to manage these settings:

##### `APPSMITH_RECAPTCHA_ENABLED`

<dd> 
   
Enables Google reCAPTCHA verification on your Appsmith instance by embedding a reCAPTCHA in the login page, offering protection against spam and abuse by automated bots. Configure this to true after setting up reCAPTCHA with your domain to activate this feature.

</dd>

##### `APPSMITH_RECAPTCHA_SITE_KEY`

<dd>
Public key provided by Google reCAPTCHA for integrating the service into your web application. Set this variable with the site key you received after registering your Appsmith instance as a site under Google reCAPTCHA.
</dd>


##### `APPSMITH_RECAPTCHA_SECRET_KEY`

<dd>
The secret key provided by Google reCAPTCHA that Google uses to verify the user input during communication between your server and the reCAPTCHA server. The secret is confidential and used in server-side code. Set this variable with the secret key provided by reCAPTCHA.
</dd>


### Google Maps API

The following environment variable is used to integrate Google Maps with your Appsmith applications on a self-hosted instance.

#### `APPSMITH_GOOGLE_MAPS_API_KEY`

This variable specifies the Google Maps API key required to enable the Map Widget in your applications. The key allows your Appsmith instance to communicate with the Google Maps API for displaying and interacting with maps.

```yaml
APPSMITH_GOOGLE_MAPS_API_KEY=<YOUR_GOOGLE_MAPS_API_KEY>
```

Replace `<YOUR_GOOGLE_MAPS_API_KEY>` with a valid API key obtained from the [Google Cloud Console](https://console.cloud.google.com/). You may also choose to set the Google Maps API key using the Admin settings UI on your Appsmith instance. For more information about configuring the Google Maps API key through the Admin settings, see the [Google Maps](/getting-started/setup/instance-configuration/google-maps) reference.

### File size limit

The default file size limit in Appsmith is 200 MB. This limit is customizable based on your requirements for larger file uploads in self-hosted instances.

##### `APPSMITH_CODEC_SIZE`
<dd>
Specifies the allowed file size. To change the file size limit, update the `APPSMITH_CODEC_SIZE` parameter in the configuration file specific to your deployment. For example, when installed on Docker, update the `docker.env` file, and when installed on Kubernetes, update the `values.yaml` file. For more information about large file uploads, see [Configure File Size Limit](/getting-started/setup/instance-configuration/file-size-limit).
</dd>

<!-- vale off -->
<br/>
<div className="tag-wrapper">

### Automatic backups

<Tags
tags={[
{ name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
]}
/>
</div>

<!-- vale on -->

In Appsmith, you have the flexibility to automate backups for your self-hosted instance. You can use the `5-value` cron expression to schedule regular backups. For more details about cron expressions, see [Cron Schedule Expression Editor](https://crontab.guru/).

##### `APPSMITH_BACKUP_CRON_EXPRESSION`

<dd>

Specify a `5-value` cron expression to define the schedule for automatic backups. This allows you to tailor the backup frequency according to your preferences. Set this to `disable` to disable automatic backups. Some examples to schedule the backup are as follows:

        - To schedule backups at 12:00 noon every Sunday:
            ```bash
            #highlight-next-line
            APPSMITH_BACKUP_CRON_EXPRESSION="0 12 * * SUN"
            ```

        - To schedule backups daily at midnight:
            ```bash
            #highlight-next-line
            APPSMITH_BACKUP_CRON_EXPRESSION="0 0 * * *"
            ```

</dd>

##### `APPSMITH_BACKUP_ARCHIVE_LIMIT`

<dd>

Controls how many recent backup archives are retained. Backups use a count-based retention system (not time-based): each run creates a new timestamped file in `/appsmith-stacks/data/backup/`, and after every successful backup the cleanup process prunes the oldest files if the total exceeds this limit. The default is `4`, ensuring storage does not grow unbounded while keeping the most recent backup history. Backups are never overwritten; older files are simply deleted once the limit is surpassed.

</dd>

##### `APPSMITH_BACKUP_ARCHIVE_PASSWORD`

<dd>

Supplies the password that `appsmithctl restore` uses to decrypt an encrypted backup archive, so the restore can run without prompting. Available from Appsmith v2.4.1. Only `appsmithctl restore` reads this variable. It has no effect on `appsmithctl backup`, which takes an encryption password from an interactive prompt and can't encrypt an archive without one. Set it only for the restore invocation, from your CI/CD secret store. Appsmith strips it from the `docker.env` it writes into a backup archive, and it isn't needed outside a restore. When it's set, Appsmith makes a single decryption attempt with it and doesn't fall back to prompting, even in interactive mode.

For more information, see [Automate restores](/getting-started/setup/instance-management/backup-and-restore/restore-instance#automate-restores).

</dd>

##### `APPSMITH_BACKUP_EXCLUDE_COLLECTIONS`

<dd>

Lists MongoDB collections to leave out of the database dump in a backup archive. It applies to `appsmithctl backup`, including scheduled backups. When it's unset or empty, no collections are excluded.

- Separate names with commas. Spaces around a name are ignored.
- Names are case-sensitive and must match the collection name exactly. A name that matches no collection has no effect.
- A name can be a collection, such as `auditLog`, or `database.collection`, such as `appsmith.auditLog`. A `database.collection` value applies only when the database matches the one named in [`APPSMITH_DB_URL`](#appsmith_db_url). Otherwise, Appsmith skips it and logs a warning.

```bash
#highlight-next-line
APPSMITH_BACKUP_EXCLUDE_COLLECTIONS=auditLog
```

An archive created with this variable set doesn't contain the excluded collections, so restoring it doesn't bring them back. For more information, see [Backup Instance](/getting-started/setup/instance-management/backup-and-restore/backup-instance#exclude-collections-from-a-backup).

</dd>

<!-- vale off -->
<br/>
<div className="tag-wrapper">

### Sync backup to S3

<Tags
tags={[
{ name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" }
]}
/>
</div>

<!-- vale on -->

   `APPSMITH_BACKUP_S3_ACCESS_KEY=AWS_ACCESS_KEY`
   `APPSMITH_BACKUP_S3_SECRET_KEY=AWS_SECRET_KEY`
   `APPSMITH_BACKUP_S3_BUCKET_NAME=BUCKET_NAME`
   `APPSMITH_BACKUP_S3_REGION=AWS_BUCKET_REGION`

 For more information about how to sync back up to s3, see [Sync Backup to S3 Bucket](/getting-started/setup/instance-management/backup-and-restore/sync-backup-to-s3) guide.
### Intercom

Appsmith includes an Intercom app for all self-hosted instances. Use the following environment variables to configure or disable it.

##### `APPSMITH_INTERCOM_APP_ID`

<dd>
Set this to the Intercom App ID to enable the Intercom app on your self-hosted instance.
</dd>

##### `APPSMITH_DISABLE_INTERCOM`

<dd>
Set this to `true` to disable the Intercom app on your self-hosted Appsmith instance. To remove the Intercom app, set the `APPSMITH_INTERCOM_APP_ID` key to an empty string and `APPSMITH_DISABLE_INTERCOM` to `true`, as shown below:

```yaml
APPSMITH_INTERCOM_APP_ID=''
APPSMITH_DISABLE_INTERCOM=true
```
</dd>

### Workflows

##### `APPSMITH_TEMPORAL_URL`

<dd>

On v2.6 to v2.7.2, set this to `disabled` to keep the embedded Temporal process from starting. The value is not case-sensitive. From v2.7.3, Appsmith doesn't include Temporal and ignores this variable. See [Turn Temporal off on v2.6 to v2.7.2](/getting-started/setup/instance-management/upgrade-checkpoint-v2.5.0-temporal#turn-temporal-off).

```yaml
APPSMITH_TEMPORAL_URL=disabled
```

</dd>

### Help menu

Use the following environment variables to control the Help (?) icon and its menu items. Each variable applies only to the instance where you set it, so you can hide the Help icon on a production instance and keep it on development or test instances. When `APPSMITH_DISABLE_HELP_ICON` is `true`, the whole Help menu is hidden, including the items the other two variables control. To also turn off in-app chat and support-info recording elsewhere in Appsmith, set those variables as well.

##### `APPSMITH_DISABLE_HELP_ICON`

<dd>
Set this to `true` to hide the Help (?) icon in the editor and on the homepage. In the app editor, the **Help** submenu is also removed from the menu that opens when you click the app name. By default, this variable isn't set and the Help icon is visible.

The onboarding checklist for new users opens from the Help icon, so it isn't available while this variable is `true`.

```yaml
APPSMITH_DISABLE_HELP_ICON=true
```
</dd>

##### `APPSMITH_DISABLE_PYLON`

<dd>
Set this to `true` to turn off in-app chat. This hides **Chat with us** in the Help menu and **Get Appsmith support** in the debugger's error menu.
</dd>

##### `APPSMITH_DISABLE_BETTERBUGS`

<dd>
Set this to `true` to hide **Send support info** in the Help menu. It also stops the support-info recorder from loading.
</dd>

## See also
* [Configure Appsmith instance using Environment Variables](/getting-started/setup/instance-configuration/configure-using-environment-variables) - Learn more about setting up and managing environment variables in Appsmith.
* [Admin Settings](/getting-started/setup/instance-configuration/admin-settings) - Learn more about setting up and managing Appsmith instance using Admin Settings User Interface.
