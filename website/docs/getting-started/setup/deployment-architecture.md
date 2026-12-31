---
description: The page provides information about the deployment architecture of Appsmith.
---

# Deployment Architecture

Appsmith can be deployed as a single Docker container with a single volume for storing persistent data. For **production environments**, Appsmith recommends deploying Appsmith on a Kubernetes platform. This page provides an overview of the deployment architecture for Self-hosted Appsmith, focusing on its key components and their interactions in a Kubernetes-based environment.

## Capacity planning and supporting services

How you deploy MongoDB, Redis, and PostgreSQL affects infrastructure sizing:

- **Bundled in the same environment**: A single Docker container or an all-in-one compose stack runs embedded MongoDB, Redis, and PostgreSQL alongside Appsmith. Overall CPU, memory, and disk requirements are higher and can grow with workload, data, logging, and retention.
- **External or managed services**: When these stores run outside the Appsmith runtime (for example, MongoDB Atlas, Amazon ElastiCache, or Amazon RDS), Appsmith application containers generally need fewer and more predictable resources.

For workload factors, baseline starting points, and a recommended sizing workflow, see [Infrastructure and capacity planning](/getting-started/setup/infrastructure-sizing).

## Core components
The Appsmith deployment architecture consists of several key components grouped by their purpose and functionality. These include the Appsmith server, customer data sources, Kubernetes pods, external managed services, and frontend architecture. The diagram below illustrates these key components, their interactions, and data flow when Appsmith is deployed on a Kubernetes platform:

<ZoomImage src="/img/Appsmith_Deployment_Architecture.png" alt="Appsmith Deployment Architecture" caption="Appsmith Deployment Architecture" />

### Appsmith Server 
The **Appsmith Server** is a cloud service (`cs.appsmith.com`) managed by Appsmith that serves as the control layer. It's responsible for:  
- **Licensing:** Managing deployment licenses.  
- **Template configuration:** Handles the configuration and management of application templates within Appsmith.

Self-hosted instances must reach `cs.appsmith.com` over outbound HTTPS. To test connectivity from Docker or Kubernetes, see [Verify connectivity to cs.appsmith.com](/help-and-support/troubleshooting-guide/verify-cs-appsmith-connectivity).

### Customer data (external systems)
**Customer Data** refers to customer's external systems that Appsmith interfaces with, such as:
- **SQL Databases**: PostgreSQL, MySQL, Microsoft SQL Server, etc.
- **APIs**: REST APIs, GraphQL endpoints, and other third-party services.
- **Cloud Storage Services**: AWS S3, DynamoDB, Redshift, and more.

These external datasources allow Appsmith to fetch, process, and visualize data within the platform.

### Kubernetes Pods

When deployed on Kubernetes, Appsmith uses different pods, each responsible for a specific service or functionality. These include:  

#### Keycloak

**Keycloak** is part of Appsmith only on **v2.8.x and older**. There, it provides SAML SSO before switching to [native SAML](/getting-started/setup/instance-management/native-saml-migration). From **v2.9.0**, the Appsmith server handles SAML SSO itself, and Keycloak is removed.
  - Keycloak supports Single Sign-On (SSO) using SAML, providing a seamless login experience across multiple services.
  - It ensures secure user login and session management by issuing and validating tokens for authentication.

#### Java Backend (Appsmith Server)

The **Java Backend** is the central hub for user interaction, integrating with all components of Appsmith to provide a seamless experience, and handles core business logic within Appsmith.
  - **Authentication**: Manages login credentials, OAuth 2.0 authentication with [Google](/getting-started/setup/instance-configuration/authentication/google-login) and [GitHub](/getting-started/setup/instance-configuration/authentication/github-login), and Single Sign-On (SSO) with [OIDC](/getting-started/setup/instance-configuration/authentication/openid-connect-oidc) and [SAML](/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml).
- **CRUD API**: Provides APIs for managing users, workspaces, applications, pages, and widgets.
- **Action Execution**: Executes queries on databases and external APIs.
- **Git Integration**: Maintains clones of Git-connected apps on the file system, ensuring version control and codebase management.

#### Node.js Backend

The **Node.js Backend** is a lightweight server that handles several key features to support the Appsmith platform:
  - It maps dependencies between APIs, queries, and web UI components.
  - It ensures that references for all referencing entities are updated whenever their names change in Appsmith.
  - It runs [workflows](/workflows/how-to-guides/native-workflow-engine) on the native workflow engine.

#### Caddy

**Caddy** acts as a web server and reverse proxy for Appsmith:
  - Caddy routes requests to appropriate backend services, whether for static assets (for example, JavaScript, CSS, images) or dynamic content.
  - It handles SSL termination, ensuring secure communication between the user and the backend services.
  - For path-unidentified requests, Caddy serves the `index.html` page, allowing the React frontend to handle routing in a typical single-page application (SPA) fashion.

### External Managed Services

For high availability and scalability, Appsmith configures certain components as external managed services. These services handle persistent storage and caching, ensuring the system remains performant and reliable in demanding environments.

#### MongoDB Appsmith database

 **MongoDB** serves as the persistent data store for Appsmith, storing all necessary data needed and generated by Appsmith’s building blocks, such as:
  - User information and access permissions.
  - Applications users are building and have deployed.
  - External data sources connected to Appsmith.
  - Queries that connect those datasources to the applications.

#### Redis Cache

**Redis** serves as a caching layer, improving performance by:
  - Caching frequently accessed data.
  - Managing user sessions for authentication and authorization processes.
  - Reducing database load by storing temporary data, thus enhancing system performance.

#### PostgresDB Appsmith database

On **v2.8.x and older**, PostgreSQL stores data for **Keycloak**, which uses it for SAML SSO. From **v2.9.0**, SAML SSO does not use PostgreSQL. Appsmith can still keep a schema named `appsmith_ai` there. From **v2.7.3**, workflows do not use PostgreSQL. On earlier versions, the embedded Temporal process also stores workflow data in it, unless Temporal is turned off. See [v2.5.2 workflow engine transition](/getting-started/setup/instance-management/upgrade-checkpoint-v2.5.0-temporal).

### Application Load Balancer (ALB)

The **Application Load Balancer (ALB)** distributes incoming traffic across multiple frontend instances to ensure:
- High availability and fault tolerance by routing traffic to healthy instances.
- Efficient load distribution to prevent traffic bottlenecks.

### React Frontend

The **React Frontend** is the web client where users interact with Appsmith to design and use internal tools. It:
- Provides the user interface for building, managing, and interacting with applications.
- Communicates with the backend services using REST APIs and WebSocket protocols for real-time interactions.
- Is hosted behind the **Application Load Balancer (ALB)** to ensure scalable and reliable access to the platform.

## Data criticality and backup considerations

Operational criticality helps you plan backups and disaster recovery for self-hosted Appsmith. The subsections below are ordered from **highest** to **lowest** typical criticality.

For recovery objectives, responsibilities, and a recovery workflow, see [Disaster Recovery](/getting-started/setup/instance-management/disaster-recovery). Your infrastructure team owns the recovery plan for your self-hosted environment, including the underlying databases, storage, networking, and traffic changes.

### MongoDB (critical)

MongoDB is Appsmith’s primary data store in your deployment. If lost, app, workspace, and configuration state is not practically rebuildable from source.

Use [`appsmithctl backup`](/getting-started/setup/instance-management/appsmithctl) to create backups that include the MongoDB database, configuration, and Git data. For steps, see [Backup Instance](/getting-started/setup/instance-management/backup-and-restore/backup-instance).

### EFS and persistent volumes (critical for continuity)

Persistent volumes (for example AWS EFS or other attached storage) hold configuration, keys, Git storage, backups, certificates, and similar artifacts depending on deployment. Some parts are rebuildable; key configuration and persistent artifacts may not be.

`appsmithctl backup` backs up Appsmith instance data under Appsmith-managed paths on that storage, as described in [Backup Instance](/getting-started/setup/instance-management/backup-and-restore/backup-instance). You should still protect the underlying volume as part of continuity and disaster recovery.

### PostgreSQL for Keycloak (important)

PostgreSQL is **not** Appsmith’s primary application database (MongoDB is). From **v2.9.0**, SAML SSO does not use it. Keep Keycloak's data until you are sure that you will not roll back to v2.8.x. Before you retire the database, check which PostgreSQL database Appsmith uses for AI. If `APPSMITH_AI_DB_URL` is set, Appsmith uses that database. If the old database has a schema named `appsmith_ai`, back it up before you retire it. See [Keycloak's data and settings after the upgrade](/getting-started/setup/instance-management/native-saml-migration#keycloak-data-after-v290).

The rest of this section applies to **v2.8.x and older**. Appsmith uses this PostgreSQL instance for **Keycloak-based SAML SSO**, and can keep its `appsmith_ai` schema there. Before v2.7.3, the embedded Temporal process also stores workflow data in it, unless Temporal is turned off. Keycloak stores authentication and session data in PostgreSQL before switching to [native SAML](/getting-started/setup/instance-management/native-saml-migration). Native SAML does not require PostgreSQL. It is available from **v2.7.0** and is the default from **v2.8.0**, with automatic switching once migration checks pass. Keep PostgreSQL available while Keycloak still uses it for configuration synchronization or rollback.

If you use **Keycloak**, losing PostgreSQL can disrupt SSO. Plan backups while Keycloak depends on this database.

Backups created with `appsmithctl` **do not include** this PostgreSQL database. Back it up separately while Keycloak uses it. For setup details, see [External PostgreSQL](/getting-started/setup/instance-configuration/external-postgresql-rds).

### Redis (context-dependent)

Redis is used mainly for caching and session handling and is usually rebuildable after failure. If Redis data is lost, users may be logged out or see other transient effects.

If you use [In-Memory Git (Redis-backed)](/getting-started/setup/instance-configuration/in-memory-git) with a dedicated Redis instance, that Redis holds Appsmith Git cache and branch metadata. Losing it can disrupt Git operations until data is repopulated from remote repositories and normal workflows. In that case, treat Redis as operationally important (medium to high criticality).

### Summary

Treat **MongoDB** and **EFS or persistent volumes** as highest criticality. **PostgreSQL** is medium to high while **Keycloak** depends on it, on **v2.8.x and older**. From **v2.9.0**, SAML SSO does not use PostgreSQL. Keep Keycloak's data for a rollback, and the PostgreSQL database that Appsmith uses for AI. **Redis** is lowest when used only for cache and sessions, and medium to high when used for In-Memory Git.

For operational guidance, see [Self-hosting Best Practices](/getting-started/setup/best-practices), including [Backup and recovery management](/getting-started/setup/best-practices#backup-and-recovery-management).

## See also

* [Installation Guides](/getting-started/setup/installation-guides): Learn how to install Appsmith on different platforms.
* [Install Appsmith on Kubernetes](/getting-started/setup/installation-guides/kubernetes): Learn how to install Appsmith on Kubernetes.
