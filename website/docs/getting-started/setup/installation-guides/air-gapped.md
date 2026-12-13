# Airgapped Edition

In the context of Appsmith, air-gapped instances are addressed to a niche category of users operating within highly regulated industries or scenarios that necessitate the absolute isolation of the server from any external internet connectivity. This concept document provides an overview of air-gapped instances, reasons for their necessity, functionalities affected by such an environment, and guidance on setup and maintenance.

## The necessity of air-gapping

Air-gapping is essential in environments where security protocols mandate that the servers handling sensitive data do not connect to the internet under any circumstances. Such cases are typically found in sectors with stringent regulatory compliance requirements, like defense, national security, finance, and critical infrastructure.

It's crucial to understand that air-gapping at the server level is distinct from situations where the client device, such as a browser, does not have internet connectivity. An air-gapped server cannot reach out to or be accessed from any outside network, ensuring an additional layer of security from external threats.

## Telemetry and Privacy in Appsmith

Privacy-minded users may equate air-gapping with the reluctance to share usage telemetry for privacy reasons. However, air-gapping is not a prerequisite for privacy within Appsmith. Users who wish to disable telemetry can do so regardless of their network setup. For instructions on disabling telemetry, please refer to the documentation on [disabling telemetry](/product/telemetry).

## Whitelisting and requesting Airgapped Edition

The majority of users can access Appsmith by allowing the domain `cs.appsmith.com`. When whitelisting, ensure that you add the domain `cs.appsmith.com`, as IP-based whitelisting is not allowed for this domain because it relies on dynamic IPs for scaling and load balancing. However, in organizations where maintaining complete internet isolation is a critical compliance requirement, obtaining an airgapped edition is imperative. To initiate this process, contact the Appsmith sales team at `sales@appsmith.com`.

## Unsupported features in Airgapped Edition

When using the airgapped edition, these features will be unavailable or have limited functionality due to the lack of internet access.

- **Templates:** Offering users a selection of pre-built templates for rapid application development.
- **SaaS Integrations:** Connecting to integrated SaaS services such as Google Sheets & Airtable for seamless data exchange.
- **Custom JavaScript Libraries:** Enabling the installation of third-party libraries to extend the platform's capabilities.
- **[Approved analytics (GA4)](/getting-started/setup/instance-configuration/approved-analytics):** Sending page views from published apps to Google Analytics 4. Administrators can still open the setting to turn it off.

## Workflows

Workflows run on the [native workflow engine](/workflows/how-to-guides/native-workflow-engine), inside Appsmith. They need no extra service.

On v2.6 to v2.7.2, a fresh air-gapped install sets `APPSMITH_TEMPORAL_URL=disabled`, so the embedded Temporal process doesn't start. See [Turn Temporal off on v2.6 to v2.7.2](/getting-started/setup/instance-management/upgrade-checkpoint-v2.5.0-temporal#turn-temporal-off).

## Prepare a Kubernetes installation

Use the [Kubernetes installation guide](/getting-started/setup/installation-guides/kubernetes) and [Helm deployment planning reference](/getting-started/setup/instance-configuration/helm-chart) for cluster, storage, ingress, and database configuration. The standard guide's outbound license-server requirement does not apply when using Airgapped Edition with its offline license. The chart and all enabled dependencies must still be available inside the isolated environment.

### Which artifacts must be transferred?

There is no single image inventory that applies to every chart version and configuration. Before downloading artifacts, pin the Helm chart version and Appsmith airgap release, and decide which dependencies will run inside the cluster.

| Artifact | What to include |
|---|---|
| Helm chart | The selected Appsmith chart archive, including the dependency charts required by that version. Resolve dependencies on the connected preparation machine. |
| Appsmith image | The selected release of [`appsmith/appsmith-airgap`](https://hub.docker.com/r/appsmith/appsmith-airgap/tags), rather than the standard `appsmith/appsmith-ee` image. |
| MongoDB images | If using the operator, include its controller, MongoDB server, agent, readiness probe, and version-upgrade hook images as required by the selected operator version. |
| Initialization and hook images | Include images used by init containers and Helm hook Jobs, including password-initialization Jobs when enabled. |
| Other dependencies | Include Redis, PostgreSQL, and any other components enabled in your selected chart and values. |
| Configuration | The reviewed `values.yaml`, image inventory with source and destination references and digests, required certificates, and the offline license. Transfer credentials and secrets through your organization's approved secure process. |

Kubernetes itself, the container runtime, networking components, ingress controller, storage drivers, and any internal registry have their own offline prerequisites. Your infrastructure team must prepare those separately.

### How should the offline package be prepared?

1. On an internet-connected preparation machine, download the pinned chart and its dependencies, and prepare the values for the intended deployment.
2. Review the rendered Helm manifests, hook Jobs, init containers, and dependency chart configuration to identify required images. For operator-managed resources, also review the operator's image settings: the operator creates pods at runtime, so a list extracted only from rendered Helm workloads is not a complete inventory.
3. Mirror the images into a registry reachable from the isolated cluster, or export them into archives for transfer and import through your container runtime's supported process. Record versions and checksums or image digests so the same artifacts can be verified after transfer.
4. Configure image repositories, tags, registry credentials, and CA trust for every enabled component, including operator-created pods and initialization Jobs. Changing only the top-level Appsmith image does not redirect every dependency. Use the values supported by the pinned chart and operator versions.
5. Transfer the chart archive, image archives or registry content, configuration, and inventory through your approved process. These files can be grouped into a ZIP or TAR for transport, but the archive must still be unpacked and its images made available to the cluster before installation.
6. Install from the local chart archive using the reviewed values. Validate the installation with outbound access disabled, including license activation, initialization Jobs, database readiness, login, and the features you plan to use. Verify that pods on each eligible node can obtain their images from the internal registry or imported image store.

For HA, also follow the [Kubernetes HA FAQ](/getting-started/setup/instance-configuration/helm-chart#high-availability-faq). Airgap does not change the need for shared databases, RWX storage, and failure-tolerant infrastructure.

## Update policy for Airgapped Edition

Updates for the airgapped edition are specifically packaged and released once every quarter. Since the air-gapped servers cannot access the internet, these updates need to be manually downloaded from an authorized source with internet access and transferred to the isolated network, where they are applied to the Appsmith instance. Organizations using airgapped edition should plan for a regular update cycle to ensure the platform remains secure and up to date.

:::info
Always [backup your instance](/getting-started/setup/instance-management/backup-and-restore/backup-instance) before attempting an update to protect your applications.
:::

For Kubernetes updates, repeat the artifact preparation for the target versions and follow [Upgrade Appsmith Versions](/getting-started/setup/instance-management/update-appsmith), selecting the Kubernetes instructions. Use the transferred chart and mirrored airgap image instead of downloading them from the isolated cluster. Review dependency changes as well as the Appsmith image tag.

## Conclusion

Airgapped Edition of Appsmith serves a unique purpose for organizations operating under the most rigorous confidentiality and security protocols. By understanding the concept, affected functionalities, and the process to acquire and maintain such an environment, institutions can ensure the integrity of their data while utilizing the powerful application development capabilities of Appsmith.

For detailed information on Appsmith and the airgapped edition, or to initiate a request for an air-gapped deployment, organizations should contact the Appsmith sales team.
