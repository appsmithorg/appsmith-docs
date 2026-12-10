---
description: >-
  This page provides information on how users can reach Appsmith support.
---

# Support at Appsmith

When users need help with Appsmith, prompt access to support is crucial. This page provides an overview of the available channels through which you can reach Appsmith support and the information you should include to ensure timely assistance.

## Support Channels

### Appsmith Support Portal

The [Appsmith Support Portal](https://support.appsmith.com) is the primary support destination for managing support tickets and accessing your support history. It is the recommended channel for raising and tracking issues.

Through the portal, you can:

- Submit new support requests
- View and respond to open tickets
- Track the status of your previous support requests

:::note
If you need to reset your password for the support portal, use the following link: [Reset Support Portal Password](http://support.appsmith.com/access/help)
:::

### Discord

The Discord community serves as a valuable resource for users seeking help and community engagement. While it may not always be the primary channel for paid support, the support team is available to assist users in Discord. Here's how you can contact support through the Discord server:

1. Join Appsmith on [Discord Server](https://discord.com/invite/rBTTVJp).
2. Navigate to the [Support channel](https://discord.com/channels/725602949748752515/1006426744129069096) to raise queries.

### Chat

If you need immediate help while using Appsmith, you can chat with the support team from inside the platform:

- Click the **Help** button within Appsmith.
- Select **Chat with us** to start a conversation with the support team.

### Priority support

Priority Support ensures expedited assistance for paid plan customers. Here's how you can access priority support:

- **Email**: You can reach the support team directly via email at [support@appsmith.com](mailto:support@appsmith.com).

- **Account Manager**: Enterprise plan customers have the option to contact their dedicated Account Manager for personalized assistance.

## Send Support Info

Use the built-in **Send support info** option to capture and submit issue context from inside the platform. You can open it from either Help menu location and use the widget to capture a screenshot or a short screen recording. Then open a ticket on [one of our supported channels](#support-channels) to get help.
This feature is available from Appsmith version `v1.96` onward.

### From the Editor help menu

1. Open your app in the Editor.
2. Click the **Help** menu.
3. Select **Send support info**.

<ZoomImage src="/img/send-support-info-editor-help-menu.png" alt="Send support info option in the Editor help menu" caption="Send support info option in the Editor help menu" />

### From the Homepage header help menu

1. Go to the Appsmith Homepage.
2. Click the **Help** menu in the header.
3. Select **Send support info**.

<ZoomImage src="/img/send-support-info-homepage-help-menu.png" alt="Send support info option in the Homepage header help menu" caption="Send support info option in the Homepage header help menu" />

### Support info widget

After you select **Send support info**, the support widget opens and lets you choose one of the following:

- Capture a screenshot
- Record your screen

Add a title and a brief description of the issue, then submit the captured details to support.

<ZoomImage src="/img/send-support-info-widget.png" alt="Send support info widget with screenshot and screen recording options" caption="Send support info widget with screenshot and screen recording options"/>

## Download instance diagnostics

Use the **Support** page in **Admin Settings** to review details about your instance and download them as a ZIP to attach to a support ticket. Nothing is sent to Appsmith automatically.

Only users with Instance Administrator privileges can access the Support page. It is available on self-hosted instances, and is not available on Appsmith Cloud or on deployments with multiple organizations enabled.

### Download the diagnostics ZIP

1. Open **Admin Settings**.
2. Under **Instance**, select **Support**.
3. Wait for the sections to finish collecting. Each section shows a status, and a collected section shows when it was collected. Click **Refresh** to collect a section again, for example after you change a setting, or **Retry** if a section fails or times out.
4. Expand each section to review its details. Clear **Include in ZIP** on any section you want to leave out, or use **Select all** and **Clear all**.
5. Optional: enter a password of 12 to 128 characters in **Password (optional)** to protect the ZIP. Use a randomly generated password that you do not use anywhere else. The ZIP is built and encrypted in your browser, so the password is never sent to your server or to Appsmith.
6. Click **Download ZIP**. The button shows how many sections are included, for example **Download ZIP (9 sections)**.
7. Attach the ZIP to your ticket on the [Appsmith Support Portal](#appsmith-support-portal) or to your email to support. Do not post it on Discord, because it contains your instance URL and instance ID. If you set a password, send it to support through a different channel than the ZIP.

<ZoomImage src="/img/support-diagnostics-page.png" alt="Support page in Admin Settings with collected sections" caption="Support page in Admin Settings" />

<ZoomImage src="/img/support-diagnostics-download.png" alt="Password field and Download ZIP button on the Support page" caption="Optional password and Download ZIP button" />

:::note
Password-protected ZIPs need 7-Zip, Keka, or WinZip to open. The built-in Windows and macOS archive tools cannot open them.
:::

### What the ZIP contains

The ZIP holds one JSON file for each section you include, plus a summary file and a manifest that lists the files. The files contain counts and values from fixed lists. Apart from your instance URL and instance ID, they do not contain the names you give to apps and other resources, email addresses, hostnames, credentials, query text, or logs.

| Section | Details |
| --- | --- |
| **Instance and runtime** | Edition, version, build, instance ID, uptime, runtime, and the configured instance URL |
| **Deployment and infrastructure** | Deployment tool, cloud provider, and resource limits |
| **Feature flags and entitlements** | The value of each feature flag |
| **Applications and pages** | Number of workspaces, applications, pages, widgets by type, queries, and JS Objects |
| **Datasources and integrations** | Number of datasources of each type, and how many are in use |
| **Workflows and automation** | Number of workflows and the state of the workflow engine. Available on paid plans |
| **Identity, access and governance** | Login methods and number of users. Paid plans add SSO type, provisioning state, groups, and roles |
| **AI and MCP** | State of the AI assistant, AI datasources, and AI agents |
| **Platform health** | Whether MongoDB, Redis, and the realtime server are reachable. Paid plans add license tier and status |

A section that is not part of your edition or plan shows as **Not available** or **Not in plan**.

If your plan includes [audit logs](/advanced-concepts/audit-logs), downloading the ZIP from this page adds an entry to them.

## Required Information for Support

To help our team resolve your issue efficiently, please include the following details in your ticket:

1. **Appsmith version**:  
    * Open `https://your-appsmith-installation.com/info`
    * Copy the version number from that page
2. **Steps to Reproduce and Error Description**:
    * **Preferred:** Record a short video showing the issue in action. Use the built-in [Send support info](#send-support-info) feature, or [Loom](https://www.loom.com/) or any other screen recording tool, and share the link in your support request
    * **Alternative:** Provide clear screenshots and describe each step leading to the error
3. **Logs (Self-hosted instances only)** - Logs help our team diagnose backend issues:
    * If you're running a **self-hosted** instance of Appsmith, access your server or container host
    * Follow the steps outlined in the [How to Get Container Logs](https://docs.appsmith.com/learning-and-resources/how-to-guides/how-to-get-container-logs) guide
    * Attach the relevant logs to your support request
4. **Diagnostics ZIP (Self-hosted instances only)** - Details about your instance help our team understand your setup:
    * Follow the steps in [Download instance diagnostics](#download-instance-diagnostics)
    * Attach the ZIP to your support request
5. **Optional but Useful API Responses** - These endpoints provide insight into the health and configuration of your Appsmith instance. Including their responses can help speed up troubleshooting:
    * **Health Check:** `https://your-appsmith-installation.com/api/v1/health`
    * **Settings Overview:** `https://your-appsmith-installation.com/api/v1/consolidated-api/view`

## Example Ticket Template

This is a sample format you can follow when opening a support request:

```
**Issue Summary:**
Unable to deploy applications – receiving a 502 error on publish.

**Appsmith Version:** v1.78

**Steps to Reproduce:**
1. Open an application
2. Click 'Deploy'
3. Observe the 502 error

**Screen Recording:**
Sent via Send support info
OR
https://www.loom.com/share/example

**Diagnostics ZIP (self-hosted):**
Attached

**APIs Output (if applicable):**
<insert API responses or relevant metrics>

**Logs:**
Attached logs from Docker as per guide
```

Providing detailed, structured information ensures a faster and more accurate resolution. Thank you for helping us help you!
