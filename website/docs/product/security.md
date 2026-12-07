---
description: Learn about Appsmith's security features, how to protect your data on the Appsmith platform, and how to download security reports from the Customer Portal.
---

# Security

This page explains the security features and considerations that Appsmith has implemented to make your apps as safe as possible.

## Data security

Appsmith applications are secure-by-default, with a number of strategies in place to protect your data.

- **Encryption**: Appsmith ensures that all sensitive information, such as database credentials and Git SSH keys, are protected using AES-256 encryption. This robust encryption standard safeguards your credentials, making them unreadable to unauthorized users.

- **Data-at-Rest**: For self-hosted instances of Appsmith, security is enhanced through a unique configuration of salt and password values, mitigating the risk of data breaches when data is at rest.

- **SSL Certification**: Self-hosted instances have the option to set up SSL certificates during the installation process using Let's Encrypt, or admins can choose to upload their own SSL certificates to establish a secure connection.

- **Secure Connections**: Appsmith Cloud establishes connections with databases and API endpoints exclusively through whitelisted IP addresses `18.223.74.85` and `3.131.104.27`. All traffic to and from Appsmith Cloud is secured using TLS encryption.

- **Domain Whitelisting**: For self-hosted Appsmith users, it’s necessary to whitelist the domain `cs.appsmith.com`. IP-based whitelisting is not allowed for this domain because it relies on dynamic IPs for scaling and load balancing. To verify connectivity from your instance, see [Verify connectivity to cs.appsmith.com](/help-and-support/troubleshooting-guide/verify-cs-appsmith-connectivity).

- **Compliant Hosting**: The cloud version of Appsmith is hosted on AWS data centers that adhere to SOC 1 and SOC 2 compliance standards. These servers provide a secure environment, and their integrity is bolstered by systematic backups to prevent data loss.

- **Access Control**: Internal access to Appsmith Cloud is strictly regulated. A two-factor authentication (2FA) system is in place, along with detailed audit logs to monitor and control access, providing an additional layer of security.

## Query security

- **No Data Logging**: The backend system of Appsmith is designed to act solely as a proxy, without logging or storing any data retrieved from databases or API endpoints. This includes response data and user input, thereby preventing unauthorized data access or leakage.

- **Secure Storage of Queries**: Query configurations and bodies are securely stored within the platform. When an application is in View mode, this information is not disclosed to users, ensuring that sensitive data within the queries remains confidential.

- **Credential Handling**: When executing a query, the Appsmith server securely appends sensitive credentials just prior to forwarding the request to your backend service. This process ensures that sensitive credentials are not exposed to the client's browser.

- **Secrets Management**: API secrets and datasource configurations containing sensitive information are securely handled. While in View mode, these secrets remain concealed, and although you can update secrets in Edit mode, it is not possible to view the current value of existing secrets, maintaining their confidentiality irrespective of the mode.

- **SQL Injection Protection**: To safeguard against SQL injection attacks, all SQL queries on the Appsmith platform have [prepared statements](/connect-data/concepts/dynamic-binding-in-queries#mustache-bindings-with-prepared-statements) enabled by default. This feature helps prevent unauthorized commands from being executed via user input.

## JavaScript security

Appsmith takes measures to ensure JavaScript security within the platform, but it is important to understand the context in which JavaScript code is executed and accessed.

- **Client-Side Execution**: JavaScript code within an Appsmith app executes on the client's side. This implies that users can use browser tools to inspect and potentially view your JavaScript code. Code visibility is an inherent trait of client-side JavaScript, underscoring the need for caution when dealing with sensitive information.

- **Handling Sensitive Data**: It is critical to avoid embedding sensitive keys or credentials within your JavaScript code in plain text. Best practices for securing client-side code should be implemented.

- **Local Storage Caution**: Utilizing Appsmith's [`storeValue()`](/reference/appsmith-framework/widget-actions/store-value) function to store sensitive information is discouraged. Data stored using this function resides in the browser's local storage and can be inspected by users, posing a security risk.

- **DOM API Exposure**: Direct access to JavaScript DOM APIs is not provided by Appsmith to minimize security risks. However, certain featuressuch as [`setInterval()`](/reference/appsmith-framework/widget-actions/intervals-time-events#setinterval) and [`clearInterval()`](/reference/appsmith-framework/widget-actions/intervals-time-events#clearinterval) are offered through similar, global framework functions.

- **Fetch API Specifics**: Although the JavaScript `Fetch` API is supported on Appsmith, it is configured to exclude cookies or session data in requests, further aligning with security protocols.

## Sandboxed Iframe widgets

With the update to version 1.8.6 and beyond, Appsmith has enhanced the security of [Iframe](/reference/widgets/iframe/) widgets through the use of the `sandbox` attribute.

- **XSS Mitigation**: The `sandbox` attribute is enabled by default on Iframe widgets to mitigate the risk of [XSS](https://en.wikipedia.org/wiki/Cross-site_scripting) attacks. While this may limit certain capabilities, it generally does not interfere with the anticipated functionalities of the Iframe widget in typical use cases.

- **Sandboxing Control**: Administration of the `sandbox` attribute is possible through the `APPSMITH_DISABLE_IFRAME_WIDGET_SANDBOX` environment variable within the `stacks/configuration/docker.env` file of the Appsmith instance. Setting this variable to `true` removes the sandboxing attributes, and hence, should be done judiciously, acknowledging the potential implications for security.

```sh
APPSMITH_DISABLE_IFRAME_WIDGET_SANDBOX=false
```

## Login rate limiting

Rate limiting on password-based login attempts is implemented with the following traits:

- Five consecutive failed login attempts will lock the account of that email address for 24 hours.
- A successful forgot-password flow for that email, will immediately unlock the account for login.

This method allows for a good balance between security, and convenience. Having the lock makes brute-force a lot less feasible, and yet the original owner of the email still has a way to unlock their account when needed.

These security implementations demonstrate Appsmith's commitment to maintaining a secure environment for developers and users alike. By following the guidelines provided, you can contribute to creating secure applications on the Appsmith platform.

## Security reports

If you run a self-hosted Appsmith instance with a license, you can download CVE security reports from the [Customer Portal](https://customer.appsmith.com/). Appsmith publishes one report per release. Each report evaluates unresolved Critical and High severity CVEs against Appsmith's supported self-hosted deployment.

To download a report:

1. Sign in to the [Customer Portal](https://customer.appsmith.com/).
2. In the sidebar, under **Security**, click **Security Reports**.
3. Find the version you want. Each version that your licensed instances run is marked **Your version**.
4. Click **Download PDF** for a readable report, or **Download OpenVEX** for a machine-readable `.openvex.json` file.

To see how CVEs changed between two releases, select **Compare** on two versions, then click **Compare CVEs**. The comparison shows which CVEs were newly introduced, resolved, or changed between the two versions.

<!-- TODO(screenshot): Customer Portal Security Reports page. The portal can't be reached from the local docs instance. -->

### Give a colleague access to the portal

The account owner can give other people access to the same Customer Portal account, for example so your security team can download reports themselves.

1. Sign in to the [Customer Portal](https://customer.appsmith.com/) as the account owner.
2. Click your avatar in the top bar and select **Account**.
3. Under **People with access**, enter your colleague's email address and click **Give access**.
4. Tell your colleague to sign in to the Customer Portal with exactly that email address. Appsmith doesn't send them an email.

<!-- TODO(screenshot): People with access section on the Customer Portal Account page. The portal can't be reached from the local docs instance. -->

Keep the following in mind:

- People you add can see and manage everything the owner can, including billing, the subscription, members, and security reports. Only the owner can delete the account or change who has access.
- An account can give access to up to 10 people.
- You can't add an email address that already uses the Customer Portal with another account.
- To take access away, click **Remove** next to the person. If they have already signed in, you can't add them back.
- People you add see "This account is managed by" followed by the owner's email on their **Account** page. They can click **Leave this account** to lose access and get an empty account of their own. After they leave, the owner can't add them back.

:::info
Appsmith maintains an open communication channel with security researchers to report security vulnerabilities responsibly. If you believe you have discovered a security vulnerability, please reach out to us through [GitHub's private vulnerability reporting](https://github.com/appsmithorg/appsmith/security/advisories/new) with a description of the issue and any relevant details. After reviewing the report, appropriate action is taken to address the issue. Please note that Appsmith does not typically offer monetary rewards for security reports.
:::