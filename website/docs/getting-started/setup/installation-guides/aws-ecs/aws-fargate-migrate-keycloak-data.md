---
description: This page outlines how to migrate Keycloak data for Appsmith Users on AWS ECS using Fargate.
toc_max_heading_level: 2
---

# Migrate Keycloak Data on Fargate

:::info v2.8.x and older only
From v2.9.0, Appsmith doesn't include Keycloak, so these commands don't work. To set up SAML, see [SAML SSO](/getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml). To upgrade an instance that uses SAML, see [Upgrade to v2.8.4 before v2.9.0](/getting-started/setup/instance-management/native-saml-migration#upgrade-to-v284-before-v290).
:::

This page explains how to move Keycloak's data from the bundled database to PostgreSQL, for Appsmith on AWS ECS using Fargate. You need this only if SAML is already set up on the instance.

## Prerequisites

Before you move the data, make sure that:

1. The instance runs v2.8.4. The commands on this page are tested on that version. If you run an older version, [upgrade](/getting-started/setup/instance-management/update-appsmith) first.
2. You have at least 2 GB of free storage.
3. You have a [backup of the instance and of Keycloak's database](/getting-started/setup/instance-management/backup-and-restore/backup-instance).
4. You have created a PostgreSQL RDS instance. See [Configure PostgreSQL](/getting-started/setup/installation-guides/aws-ecs/set-up-high-availability#configure-postgresql-optional).
5. The Appsmith task still uses the bundled database. Don't set the `APPSMITH_KEYCLOAK_DB_*` variables yet.
6. An administrator can sign in without SAML. SAML sign-in can fail until the move is complete.

Don't change your SAML settings until the move is complete.

## Backup Keycloak data

1. Open a shell in the Appsmith container, and go to the Keycloak directory:

   ```bash
   cd /opt/keycloak/bin
   ```

2. Stop Keycloak:

   ```bash
   supervisorctl stop keycloak
   ```

3. Export the data. This command reads the bundled database:

   ```bash
   ./kc.sh export --db dev-file --db-username sa --db-password password --dir /appsmith-stacks/data/kc_data
   ```

4. Check that the output contains `Export finished successfully`, and that `/appsmith-stacks/data/kc_data` contains the file `appsmith-realm.json`.

## Restore Keycloak data

1. Add the `APPSMITH_KEYCLOAK_DB_*` variables to a new revision of the task definition. Keep the Appsmith version. See [Update task definition](/getting-started/setup/installation-guides/aws-ecs/set-up-high-availability#update-task-definition). Then stop the old task and update the service to the new revision, as in the steps for **AWS ECS on Fargate** in [Upgrade Appsmith versions](/getting-started/setup/instance-management/update-appsmith?current-platform-type=aws-ecs-fargate#update-appsmith).
2. Wait until the new task runs. Keycloak then uses the new database, which has no SAML settings yet.
3. Open a shell in the new Appsmith container, and go to the Keycloak directory:

   ```bash
   cd /opt/keycloak/bin
   ```

4. Stop Keycloak:

   ```bash
   supervisorctl stop keycloak
   ```

5. Import the data. Replace `<endpoint>`, `<port>`, and `<database-name>` with the values of your PostgreSQL database. If you didn't set `APPSMITH_KEYCLOAK_DB_USERNAME` and `APPSMITH_KEYCLOAK_DB_PASSWORD`, enter the username and password instead of these variables:

   ```bash
   ./kc.sh import --db postgres --db-url "jdbc:postgresql://<endpoint>:<port>/<database-name>" --db-username "$APPSMITH_KEYCLOAK_DB_USERNAME" --db-password "$APPSMITH_KEYCLOAK_DB_PASSWORD" --dir /appsmith-stacks/data/kc_data
   ```

6. Check that the output contains `Import finished successfully`. Then start Keycloak:

   ```bash
   supervisorctl start keycloak
   ```

7. Sign in with SAML, and check that you reach the expected account. Don't set up SAML again: the import includes your settings.
8. Delete the exported files. They contain user data and Keycloak's keys:

   ```bash
   rm -r /appsmith-stacks/data/kc_data
   ```

If the import fails, remove the `APPSMITH_KEYCLOAK_DB_*` variables from the task definition and update the service in the same way. Keycloak then uses the bundled database again.

## Troubleshooting

If you encounter issues, follow these steps:

- Check the **logs** in the ECS console for detailed error messages that may indicate the root cause. For more information, see [Get Container Logs](/getting-started/setup/instance-management/how-to-get-container-logs?current-platform=ecs#get-logs) guide.

If you continue facing issues, contact support using the chat widget available in the bottom-right corner of this page.
