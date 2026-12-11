
const sidebars = {
  tutorialSidebar: [
    {
      //getting started section start
      type: 'category',
      collapsed: false,
      label: 'Get Started',
      items: [
        'intro',
        'getting-started/tutorials/build-your-first-app',
      ],
    }, //getting started section end
    //self-hosting starts
    {
      type: 'category',
      collapsed: false,
      label: 'Self Hosting',
      link: { type: 'doc', id: 'getting-started/setup/README' },
      items: [
        {
          type: 'category',
          label: 'New Installation Guides',
          link: {
            type: 'doc',
            id: 'getting-started/setup/installation-guides/README',
          },
          items: [

            'getting-started/setup/installation-guides/docker/README',
            'getting-started/setup/installation-guides/kubernetes/README',
            'getting-started/setup/installation-guides/aws-ami',
            'getting-started/setup/installation-guides/aws-ecs/aws-ecs-on-ec2',
            'getting-started/setup/installation-guides/aws-ecs-on-fargate',
            'getting-started/setup/installation-guides/azure-aci',
            'getting-started/setup/installation-guides/google-cloud-run',
            'getting-started/setup/installation-guides/digitalocean',
            'getting-started/setup/installation-guides/ansible',
            'getting-started/setup/installation-guides/air-gapped',
          ],
        },
        {
          type: 'category',
          label: 'Manage Installation',
          link: {
            type: 'doc',
            id: 'getting-started/setup/instance-configuration/README',
          },
          items: [
            {
              type: 'category',
              label: 'High Availability Guides',
              items: [
                {
                  type: 'doc',
                  id: 'getting-started/setup/installation-guides/docker/multiple-docker-hosts',
                  label: 'Docker: Multiple Hosts',
                },
                {
                  type: 'doc',
                  id: 'getting-started/setup/installation-guides/kubernetes/configure-high-availability',
                  label: 'Kubernetes: AWS EKS with HA',
                },
                {
                  type: 'doc',
                  id: 'getting-started/setup/installation-guides/kubernetes/migrate-non-ha-to-ha-helm',
                  label: 'Kubernetes: Migrate Single-Pod to HA',
                },
                {
                  type: 'category',
                  label: 'AWS ECS on Fargate',
                  link: {
                    type: 'doc',
                    id: 'getting-started/setup/installation-guides/aws-ecs/set-up-high-availability',
                  },
                  items: [
                    'getting-started/setup/installation-guides/aws-ecs/migrate-bind-mount-to-efs',
                    'getting-started/setup/installation-guides/aws-ecs/aws-fargate-migrate-keycloak-data',
                  ],
                },
                'getting-started/setup/installation-guides/google-cloud-run/manage-traffic',
              ],
            },
            {
              type: 'category',
              label: 'Authentication Guides',
              link: {
                type: 'doc',
                id: 'getting-started/setup/instance-configuration/authentication/README',
              },
              items: [
                'getting-started/setup/instance-configuration/authentication/google-login',
                'getting-started/setup/instance-configuration/authentication/github-login',
                {
                  type: 'category',
                  label: 'SAML SSO',
                  link: {
                    type: 'doc',
                    id: 'getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/README',
                  },
                  items: [
                    'getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/adfs',
                    'getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/entra-id',
                    'getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/auth0',
                    'getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/okta',
                    'getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/ping-identity',
                    'getting-started/setup/instance-configuration/authentication/security-assertion-markup-language-saml/disable-update-account-info',
                  ],

                },
                {
                  type: 'category',
                  label: 'OpenID Connect SSO',
                  link: {
                    type: 'doc',
                    id: 'getting-started/setup/instance-configuration/authentication/openid-connect-oidc/README',
                  },
                  items: [
                    'getting-started/setup/instance-configuration/authentication/openid-connect-oidc/entra-id',
                    'getting-started/setup/instance-configuration/authentication/openid-connect-oidc/aws-cognito',
                    'getting-started/setup/instance-configuration/authentication/openid-connect-oidc/auth0',
                    'getting-started/setup/instance-configuration/authentication/openid-connect-oidc/okta',
                    'getting-started/setup/instance-configuration/authentication/openid-connect-oidc/ping-identity',
                    'getting-started/setup/instance-configuration/authentication/openid-connect-oidc/fusionauth',
                  ],
                },
              ],
            },
            {
              type: 'category',
              label: 'Helm Chart',
              link: {
                type: 'doc',
                id: 'getting-started/setup/instance-configuration/helm-chart',
              },
              items: [
                'getting-started/setup/instance-configuration/mongodb-kubernetes-operator',
                {
                  type: 'doc',
                  id: 'getting-started/setup/installation-guides/kubernetes/publish-appsmith-online',
                  label: 'Ingress and TLS',
                },
                {
                  type: 'doc',
                  id: 'getting-started/setup/installation-guides/kubernetes/enable-redis-auth',
                  label: 'Redis Authentication',
                },
              ],
            },
            {
              type: 'category',
              label: 'Custom Domain and SSL Guides',
              items: [
                'getting-started/setup/instance-configuration/custom-domain/README',
                'getting-started/setup/instance-configuration/custom-domain/custom-ca-root-certificate',
              ],
            },
            {
              type: 'category',
              label: 'Email Setup Guides',
              items: [
                'getting-started/setup/instance-configuration/email/gmail',
                'getting-started/setup/instance-configuration/email/amazon-ses',
                'getting-started/setup/instance-configuration/email/microsoft-365',
                'getting-started/setup/instance-configuration/email/sendgrid',
                'getting-started/setup/instance-configuration/email/README',
              ],
            },
            {
              type: 'category',
              label: 'Backup and Restore Guides',
              items: [
                'getting-started/setup/instance-management/backup-and-restore/backup-instance',
                'getting-started/setup/instance-management/backup-and-restore/backup-database',
                'getting-started/setup/instance-management/backup-and-restore/sync-backup-to-s3',
                'getting-started/setup/instance-management/backup-and-restore/restore-instance',
                'getting-started/setup/instance-management/backup-and-restore/restore-database',
              ]
            },
            {
              type: 'category',
              label: 'Disaster Recovery',
              link: {
                type: 'doc',
                id: 'getting-started/setup/instance-management/disaster-recovery/README',
              },
              items: [
                'getting-started/setup/instance-management/disaster-recovery/setup',
                'getting-started/setup/instance-management/disaster-recovery/restore',
              ],
            },
            {
              type: 'category',
              label: 'Other Configuration Guides',
              items: [
                'getting-started/setup/instance-configuration/custom-mongodb-redis',
                'getting-started/setup/instance-configuration/external-postgresql-rds',
                'getting-started/setup/instance-configuration/external-redis',
                'getting-started/setup/instance-configuration/in-memory-git',
                'getting-started/setup/installation-guides/azure/setup-to-integrate-sso',
                'getting-started/setup/instance-configuration/http-proxy',
                'getting-started/setup/instance-configuration/configure-using-environment-variables',
                'getting-started/setup/instance-management/how-to-get-container-logs',
                'getting-started/setup/instance-management/recover-account',
                'getting-started/setup/instance-configuration/google-maps',
                'getting-started/setup/instance-management/maintenance-window',
                'getting-started/setup/instance-management/switch-off-automatic-updates',
              ],
            },
            {
              type: 'category',
              label: 'Reference',
              items: [
                'getting-started/setup/instance-management/appsmithctl',
                'getting-started/setup/instance-configuration/file-size-limit',
                {
  type: 'category',
  label: 'Admin Settings',
  link: {
    type: 'doc',
    id: 'getting-started/setup/instance-configuration/admin-settings', // Landing page
  },
  items: [
                'getting-started/setup/instance-configuration/profile',           // Profile & Organisation
                'getting-started/setup/instance-configuration/user-management',   // User Management
                'getting-started/setup/instance-configuration/instance-settings', // Instance Settings
                'getting-started/setup/instance-configuration/admin-central',      // Admin central
                'getting-started/setup/instance-configuration/ai-assistant',      // AI Assistant
                'getting-started/setup/instance-configuration/mcp-server',        // MCP Server (BETA)
                'getting-started/setup/instance-configuration/approved-analytics', // Approved Analytics (GA4)
                'getting-started/setup/instance-configuration/responsive-app-theme', // Responsive App Theme
  ],
},

                'getting-started/setup/environment-variables',
                'getting-started/setup/instance-management/api-reference',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Upgrade Installation Guides',
          link: {
            type: 'doc',
            id: 'getting-started/setup/instance-management/README',
          },
          items: [
            {
              type: 'category',
              label: 'Upgrade Appsmith Versions',
              link: {
                type: 'doc',
                id: 'getting-started/setup/instance-management/update-appsmith',
              },
              items: [
                'getting-started/setup/instance-management/upgrade-checkpoints',
                'getting-started/setup/instance-management/upgrade-checkpoint-v2.5.0-temporal',
                'getting-started/setup/instance-management/native-saml-migration',
                'getting-started/setup/instance-management/upgrade-to-checkpoint-version'
              ]
            },
            {
              type: 'category',
              label: 'Upgrade Helm Versions',
              items: [
                'getting-started/setup/instance-management/bitnami-image-deprecation',
                'getting-started/setup/installation-guides/kubernetes/migrate-to-be-chart',
                'getting-started/setup/installation-guides/kubernetes/migrate-to-helm-chart-v2-ce',
              ],
            },
            {
              type: 'category',
              label: 'Upgrade to Commercial Edition',
              link: {
                type: 'doc',
                id: 'getting-started/setup/manage-editions/README',
              },
              items: [
                'getting-started/setup/manage-plans/upgrade-plan',
                'getting-started/setup/upgrade-from-community-edition/docker',
                'getting-started/setup/upgrade-from-community-edition/kubernetes',

              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Concepts',
          items:
            [
              `getting-started/setup/best-practices`,
              'getting-started/setup/infrastructure-sizing',
              'getting-started/setup/deployment-architecture',
            ],
        }
      ],
    },//self-hosting ends
    {
      //Data start
      type: 'category',
      collapsed: false,
      label: 'Connect Data',
      items: [
        'connect-data/overview',
        {
          type: 'category',
          collapsed: true,
          label: 'How-to Guides',
          link: { type: 'doc', id: 'connect-data/how-to-guides/README' },
          items: [
            'connect-data/how-to-guides/how-to-work-with-local-apis-on-appsmith',
            'connect-data/how-to-guides/setup-datasource-environments',
            'connect-data/how-to-guides/how-to-pass-params-to-an-api',
            'connect-data/how-to-guides/fetch-and-filter-data-in-sql',
            'connect-data/how-to-guides/insert-and-update-data-in-sql',
            'connect-data/how-to-guides/connect-sql-server-with-windows-authentication',
            'connect-data/how-to-guides/filter-data-google-sheet',
            'connect-data/how-to-guides/insert-and-update-data-in-google-sheets',
            'connect-data/integrations',
          ]
        },
        {
          //Reference start
          type: 'category',
          collapsed: false,
          label: 'Reference',
          items: [
            {
              type: 'category',
              collapsed: true,
              label: 'Datasources',
              link: { type: 'doc', id: 'connect-data/reference/README' },
              items: [
                //category- Api
                {
                  type: 'category',
                  label: 'APIs',
                  items: [
                    'connect-data/reference/authenticated-api',
                    'connect-data/reference/curl-import',
                    'connect-data/reference/graphql',
                    'connect-data/reference/rest-api'
                  ],
                },
                //category- Databases
                {
                  type: 'category',
                  label: 'Databases',
                  items: [
                    'connect-data/reference/querying-arango-db',
                    'connect-data/reference/databricks',
                    'connect-data/reference/querying-dynamodb',
                    'connect-data/reference/querying-elasticsearch',
                    'connect-data/reference/querying-firestore',
                    {
                      type: 'category',
                      label: 'MongoDB',
                      link: {
                        type: 'doc',
                        id: 'connect-data/reference/querying-mongodb/README',
                      },
                      items: [
                        'connect-data/reference/querying-mongodb/mongo-syntax'
                      ],
                    },
                    'connect-data/reference/querying-mssql',
                    'connect-data/reference/querying-mysql',
                    'connect-data/reference/querying-oracle',
                    'connect-data/reference/querying-postgres',
                    'connect-data/reference/querying-redis',
                    'connect-data/reference/querying-redshift',
                    'connect-data/reference/querying-amazon-s3',
                    'connect-data/reference/querying-snowflake-db',
                    'connect-data/reference/using-smtp'
                  ],
                },
                //category- SaaS Integrations
                {
                  type: 'category',
                  label: 'SaaS Integrations',
                  items: [
                    'connect-data/reference/amplitude',
                    'connect-data/reference/asana',
                    'connect-data/reference/aws-lambda',
                    'connect-data/reference/clickup',
                    'connect-data/reference/confluence',
                    'connect-data/reference/dropbox',
                    'connect-data/reference/freshdesk',
                    'connect-data/reference/gmail',
                    'connect-data/reference/google-docs',
                    'connect-data/reference/querying-google-sheets',
                    //'connect-data/reference/google-calendar',
                    'connect-data/reference/google-drive',
                    'connect-data/reference/github',
                    'connect-data/reference/hubspot',
                    'connect-data/reference/jira',
                    'connect-data/reference/linear',
                    'connect-data/reference/linkedin',
                    'connect-data/reference/mixpanel',
                    'connect-data/reference/monday.com',
                    'connect-data/reference/notion',
                    'connect-data/reference/outlook',
                    'connect-data/reference/salesforce',
                     'connect-data/reference/slack',
                      'connect-data/reference/stripe',
                    'connect-data/reference/trello',
                    'connect-data/reference/twilio',
                    'connect-data/reference/zendesk',
                    //'connect-data/reference/zoom',
                  ],
                },
                //category- AI Integrations
                {
                  type: 'category',
                  label: 'AI Integrations',
                  items: [
                    'connect-data/reference/anthropic',
                    'connect-data/reference/google-ai',
                    'connect-data/reference/open-ai'
                  ],
                },
              ],
            },
            'connect-data/reference/query-settings',
          ],
        }, //Reference End
        {
          type: 'category',
          collapsed: true,
          label: 'Concepts',
          link: { type: 'doc', id: 'connect-data/concepts/README' },
          items: [
            'connect-data/concepts/dynamic-queries',
            'connect-data/concepts/dynamic-binding-in-queries',
            'connect-data/concepts/connection-pooling',
            'connect-data/concepts/Datasource-Environments',
          ]
        },
      ]
    }, //Data end

    // Build App Start

    { // UI start
      type: 'category',
      collapsed: false,
      label: 'Build Apps',
      items: [
        'build-apps/overview',
        'getting-started/tutorials/the-basics/work-with-data-in-ui',
        {
          type: 'category',
          collapsed: true,
          label: 'How-to Guides',
          link: { type: 'doc', id: 'build-apps/how-to-guides/README' },
          items: [
            //'core-concepts/building-ui/dynamic-ui/README',
            {
              type: 'category',
              label: 'Display and Filter Data in Table',
              items: [
                `build-apps/how-to-guides/display-search-and-filter-table-data`,
                'build-apps/how-to-guides/create-drill-down-view',
                'build-apps/how-to-guides/Server-side-pagination-in-table',
                'build-apps/how-to-guides/search-and-filter-table-data'
              ],
            },
            {
              type: 'category',
              label: 'Display and Filter Data in List',
              items: [
                'build-apps/how-to-guides/display-search-and-filter-list-data',
                'build-apps/how-to-guides/Setup-Server-side-Pagination-on-List'
              ],
            },
            {
              type: 'category',
              label: 'Insert Data',
              link: { type: 'doc', id: 'build-apps/how-to-guides/insert-data' },
              items: [
                'build-apps/how-to-guides/Upload-CSV-Data-to-Table',
              ],
            },
            {
              type: 'category',
              label: 'Update or Delete Data',
              link: { type: 'doc', id: 'build-apps/how-to-guides/submit-form-data' },
              items: [
                'reference/widgets/table/inline-editing',
                'build-apps/how-to-guides/update-list-data'
              ],
            },
            {
              type: 'category',
              label: 'Plot Charts',
              items: [
                `build-apps/how-to-guides/Display-and-filter-chart-data`,
                `build-apps/how-to-guides/create-custom-charts`
              ],
            },
            {
              type: 'category',
              label: 'Upload Files',
              items: [
                'build-apps/how-to-guides/Send-Filepicker-Data-with-API-Requests',
                'connect-data/how-to-guides/how-to-upload-to-s3'

              ],
            },
            'build-apps/how-to-guides/configure-static-app-urls',
            'build-apps/how-to-guides/Create-Custom-Widgets-Using-Iframe',
            'build-apps/how-to-guides/custom-widget-using-vanillajs',
            `build-apps/how-to-guides/download-table-data`,
            'connect-data/how-to-guides/how-to-download-files-using-api',
            `core-concepts/writing-code/ui-actions`,
            'build-apps/how-to-guides/use-ask-ai',
            'connect-data/how-to-guides/send-emails-using-the-SMTP-plugin',
            'build-apps/how-to-guides/generate-pdf-dynamically',
            `build-apps/how-to-guides/display-select-options-dynamically`,
            'build-apps/how-to-guides/add-remove-inputs-in-list',
            `build-apps/how-to-guides/navigate-between-pages`,
            `build-apps/how-to-guides/create-custom-nav-bar`,
            'build-apps/how-to-guides/Communicate-Between-an-App-and-Iframe',
            'advanced-concepts/custom-authentication',
            'build-apps/how-to-guides/display-map-markers',
            `build-apps/how-to-guides/set-up-websockets`,
            `build-apps/how-to-guides/setup-polling`,
            `build-apps/how-to-guides/browse-and-display-documents`,
            'build-apps/how-to-guides/Multi-step-Form-or-Wizard-Using-Tabs',
            'build-apps/how-to-guides/usage-app',
            'build-apps/how-to-guides/export-audit-logs'
          ]
        },
        {
          //Reference start
          type: 'category',
          label: 'Reference',
          collapsed: false,
          link: { type: 'doc', id: 'build-apps/reference/README' },
          items: [
            {
              type: 'category',
              label: 'Widgets',
              link: { type: 'doc', id: 'reference/widgets/README' },
              items: [
                'reference/widgets/audio',
                'reference/widgets/audio-recorder',
                {
                  type: 'category',
                  label: 'Button',
                  link: { type: 'doc', id: 'reference/widgets/button/README' },
                  items: ['reference/widgets/button/google-recaptcha'],
                },
                {
                  type: 'category',
                  label: 'Button Group',
                  link: { type: 'doc', id: 'reference/widgets/button-group/README' },
                  items: [
                    'reference/widgets/button-group/buttons'
                  ],
                },
                'reference/widgets/camera',
                'reference/widgets/card',
                'reference/widgets/category-slider',
                'reference/widgets/chart',
                'reference/widgets/checkbox',
                'reference/widgets/checkbox-group',
                'reference/widgets/code-scanner',
                'reference/widgets/container',
                'reference/widgets/currency-input',
                'reference/widgets/custom',
                'reference/widgets/datepicker',
                'reference/widgets/divider',
                'reference/widgets/document-viewer',
                'reference/widgets/form',
                'reference/widgets/filepicker',
                'reference/widgets/icon-button',
                'reference/widgets/iframe',
                'reference/widgets/image',
                'reference/widgets/input',
                'reference/widgets/json-form',
                'reference/widgets/list',
                'reference/widgets/maps',
                'reference/widgets/map-chart',
                {
                  type: 'category',
                  label: 'Menu Button',
                  link: { type: 'doc', id: 'reference/widgets/menu/README' },
                  items: [
                    'reference/widgets/menu/menu-items'
                  ],
                },
                'reference/widgets/modal',
                'reference/widgets/multiselect',
                'reference/widgets/multi-tree-select',
                'reference/widgets/number-slider',
                'reference/widgets/phone-input',
                'reference/widgets/progress',
                'reference/widgets/radio-group',
                'reference/widgets/range-slider',
                'reference/widgets/rating',
                'reference/widgets/rich-text-editor',
                'reference/widgets/select',
                'reference/widgets/stat-box',
                'reference/widgets/switch',
                'reference/widgets/switch-group',
                'reference/widgets/tabs',
                {
                  type: 'category',
                  label: 'Table',
                  link: { type: 'doc', id: 'reference/widgets/table/README' },
                  items: [
                    'reference/widgets/table/column-settings',
                    'reference/widgets/table/editable'
                  ],
                },
                'reference/widgets/text',
                'reference/widgets/tree-select',
                'reference/widgets/video',
              ],
            },
            {
              type: 'category',
              label: 'Responsive Widgets (PREVIEW)',
              link: { type: 'doc', id: 'reference/responsive-widgets/README' },
              items: [
                'reference/responsive-widgets/custom-styling',
                {
                  type: 'category',
                  label: 'Layout and containers',
                  items: [
                    'reference/responsive-widgets/section',
                    'reference/responsive-widgets/zone',
                    'reference/responsive-widgets/modal',
                    'reference/responsive-widgets/sheet',
                    'reference/responsive-widgets/card',
                    'reference/responsive-widgets/tabs',
                  ],
                },
                {
                  type: 'category',
                  label: 'Text input',
                  items: [
                    'reference/responsive-widgets/input',
                    'reference/responsive-widgets/email-input',
                    'reference/responsive-widgets/password-input',
                    'reference/responsive-widgets/number-input',
                    'reference/responsive-widgets/multiline-input',
                    'reference/responsive-widgets/phone-input',
                    'reference/responsive-widgets/currency-input',
                    'reference/responsive-widgets/search',
                  ],
                },
                {
                  type: 'category',
                  label: 'Selection',
                  items: [
                    'reference/responsive-widgets/select',
                    'reference/responsive-widgets/combobox',
                    'reference/responsive-widgets/multiselect',
                    'reference/responsive-widgets/tree-select',
                    'reference/responsive-widgets/checkbox',
                    'reference/responsive-widgets/checkbox-group',
                    'reference/responsive-widgets/radio-group',
                    'reference/responsive-widgets/switch',
                    'reference/responsive-widgets/switch-group',
                  ],
                },
                {
                  type: 'category',
                  label: 'Pickers and ranges',
                  items: [
                    'reference/responsive-widgets/slider',
                    'reference/responsive-widgets/rating',
                    'reference/responsive-widgets/color-picker',
                    'reference/responsive-widgets/datepicker',
                    'reference/responsive-widgets/date-range-picker',
                  ],
                },
                {
                  type: 'category',
                  label: 'Buttons and links',
                  items: [
                    'reference/responsive-widgets/button',
                    'reference/responsive-widgets/icon-button',
                    'reference/responsive-widgets/menu-button',
                    'reference/responsive-widgets/inline-buttons',
                    'reference/responsive-widgets/toolbar-buttons',
                    'reference/responsive-widgets/fab',
                    'reference/responsive-widgets/link',
                  ],
                },
                {
                  type: 'category',
                  label: 'Text and display',
                  items: [
                    'reference/responsive-widgets/heading',
                    'reference/responsive-widgets/paragraph',
                    'reference/responsive-widgets/markdown',
                    'reference/responsive-widgets/code',
                    'reference/responsive-widgets/divider',
                    'reference/responsive-widgets/badge',
                    'reference/responsive-widgets/avatar',
                    'reference/responsive-widgets/tag-group',
                    'reference/responsive-widgets/chip-group',
                    'reference/responsive-widgets/key-value',
                    'reference/responsive-widgets/stats',
                    'reference/responsive-widgets/progress',
                  ],
                },
                {
                  type: 'category',
                  label: 'Media',
                  items: [
                    'reference/responsive-widgets/image',
                    'reference/responsive-widgets/media',
                    'reference/responsive-widgets/embed',
                    'reference/responsive-widgets/carousel',
                  ],
                },
                {
                  type: 'category',
                  label: 'Data',
                  items: [
                    'reference/responsive-widgets/table',
                    'reference/responsive-widgets/list',
                    'reference/responsive-widgets/text-list',
                    'reference/responsive-widgets/tree',
                    'reference/responsive-widgets/chart',
                    'reference/responsive-widgets/map-chart',
                  ],
                },
                {
                  type: 'category',
                  label: 'Capture, chat, and custom',
                  items: [
                    'reference/responsive-widgets/file-upload',
                    'reference/responsive-widgets/signature',
                    'reference/responsive-widgets/code-scanner',
                    'reference/responsive-widgets/rich-text-editor',
                    'reference/responsive-widgets/chat',
                    'reference/responsive-widgets/custom',
                  ],
                },
                'reference/responsive-widgets/organization-theme',
              ],
            },
            {
              type: 'category',
              label: 'Accessibility',
              items: [
                'reference/accessibility/tab-order',
              ],
            },

            'core-concepts/building-ui/designing-an-application/app-theming',
            'learning-and-resources/sample-apps'
          ],
        }, //Reference End
      ]
    }, //Build Apps end

    { // WRITE CODE start
      type: 'category',
      collapsed: false,
      label: 'Write Code',
      items: [
        'write-code/overview',
        {
          type: 'category',
          collapsed: true,
          label: 'How-to Guides',
          link: { type: 'doc', id: 'write-code/how-to-guides/README' },
          items: [
            'core-concepts/writing-code/javascript-promises',
            'advanced-concepts/sharing-data-across-pages',
            'core-concepts/writing-code/ext-libraries',
          ]
        },
        {
          //Reference start
          type: 'category',
          collapsed: false,
          label: 'Reference',
          link: { type: 'doc', id: 'write-code/reference/overview' },
          items: [{
            type: 'category',
            collapsed: true,
            label: 'Global Objects',
            link: { type: 'doc', id: 'write-code/reference/README' },
            items: [
              'reference/appsmith-framework/query-object',
              'reference/appsmith-framework/context-object',
              'reference/appsmith-framework/console-object',
            ],
          },
          {
            type: 'category',
            label: 'Global Functions',
            link: {
              type: 'doc',
              id: 'reference/appsmith-framework/widget-actions/README',
            },
            items: [
              'reference/appsmith-framework/widget-actions/clear-interval',
              'reference/appsmith-framework/widget-actions/clear-store',
              'reference/appsmith-framework/widget-actions/close-modal',
              'reference/appsmith-framework/widget-actions/copy-to-clipboard',
              'reference/appsmith-framework/widget-actions/download',
              'reference/appsmith-framework/widget-actions/logout-user',
              'reference/appsmith-framework/widget-actions/navigate-to',
              'reference/appsmith-framework/widget-actions/post-message',
              'reference/appsmith-framework/widget-actions/remove-value',
              'reference/appsmith-framework/widget-actions/reset-widget',
              'reference/appsmith-framework/widget-actions/set-timeout',
              'reference/appsmith-framework/widget-actions/intervals-time-events',
              'reference/appsmith-framework/widget-actions/store-value',
              'reference/appsmith-framework/widget-actions/show-alert',
              'reference/appsmith-framework/widget-actions/show-modal',
              'reference/appsmith-framework/widget-actions/unlisten-window-message',
              'reference/appsmith-framework/widget-actions/window-message-listener'

            ]
          },
            'write-code/reference/Built-in-JS-Libraries',
            'write-code/reference/Fetch-API',
            'write-code/reference/transform-data',
            'reference/js-settings'
          ],
        }, //Reference End
        {
          type: 'category',
          collapsed: true,
          label: 'Concepts',
          link: {
            type: 'doc',
            id: 'write-code/concepts/overview',
          },
          items: [
            'core-concepts/writing-code/javascript-editor-beta/README',
            'write-code/concepts/execute-onpageload',
          ],
        },
        `write-code/best-practices`,
      ]
    }, //CODE end
    {
      //Advanced Concepts Start
      type: 'category',
      collapsed: false,
      label: 'Manage Apps and Users',
      items: [
        'getting-started/setup/instance-configuration/authentication/README',
        {
          type: 'category',
          label: 'Granular Access Control',
          link: { type: 'doc', id: 'advanced-concepts/granular-access-control/README', },
          items: [
            {
              type: 'category',
              label: 'How-to Guides',
              items: [
                'advanced-concepts/granular-access-control/how-to-guides/configure-default-permissions',
                'advanced-concepts/granular-access-control/how-to-guides/restrict-query-access',
              ]
            },
            {
              type: 'category',
              collapsed: false,
              label: 'Reference',
              items: [
                'advanced-concepts/granular-access-control/reference/default-roles',
                'advanced-concepts/granular-access-control/reference/custom-roles',
                'advanced-concepts/granular-access-control/reference/permissions',
              ]
            },
            {
              type: 'category',
              label: 'Concepts',
              items: [
                'advanced-concepts/granular-access-control/roles',
              ]
            },
          ],
        },
        //git-start
        {

          type: 'category',
          collapsed: true,
          label: 'Versioning with Git',
          link: { type: 'doc', id: 'advanced-concepts/version-control-with-git/README' },
          items: [
            {
              type: 'category',
              collapsed: true,
              label: 'How-To Guides',
              link: { type: 'doc', id: 'advanced-concepts/version-control-with-git/guides/overview' },
              items: [
                'advanced-concepts/version-control-with-git/guides/setup-github',
                'advanced-concepts/version-control-with-git/guides/setup-gitlab',
                'advanced-concepts/version-control-with-git/guides/setup-bitbucket',
                'advanced-concepts/version-control-with-git/guides/setup-other-provider',
                'advanced-concepts/version-control-with-git/import-from-repository',
                'advanced-concepts/version-control-with-git/environments-with-git',
                {
                  type: 'category',
                  collapsed: true,
                  label: 'Continuous Delivery (CI/CD) with Git',
                  link: { type: 'doc', id: 'advanced-concepts/version-control-with-git/cd-with-git' },
                  items: [
                    'advanced-concepts/version-control-with-git/cd-with-github-actions',
                    'advanced-concepts/version-control-with-git/cd-with-gitlab',
                    'advanced-concepts/version-control-with-git/cd-with-bitbucket',
                  ]
                },
                'advanced-concepts/version-control-with-git/revert-changes',
                'advanced-concepts/version-control-with-git/commit-and-push',

              ]
            },
            {
              type: 'category',
              collapsed: true,
              label: 'Reference',
              items: [
                'advanced-concepts/version-control-with-git/reference/git-settings',
              ]
            },
            'advanced-concepts/version-control-with-git/merging-branches',
          ]
        },
        //git-end
        `advanced-concepts/user-provisioning-group-sync`,
        {
          type: 'category',
          label: 'Embed Appsmith',
          link: { type: 'doc', id: 'advanced-concepts/embed-appsmith-into-existing-application', },
          items: [
            'getting-started/setup/instance-configuration/authentication/json-web-tokens-jwt',
            'build-apps/how-to-guides/send-messages-between-your-app-and-appsmith',
          ]
        },

        'advanced-concepts/more/backup-restore',
        'advanced-concepts/audit-logs',
        'advanced-concepts/branding',
        'advanced-concepts/external-portal-using-appsmith',
      ],
    }, //Advanced Concepts end

      //module start
      {
        type: 'category',
        collapsed: false,
        label: 'Packages',
        items: [
          'packages/overview',
  
          {
            type: 'category',
            label: 'Tutorial',
            items: [
              'packages/tutorial/query-module',
              'packages/tutorial/js-module',
              'packages/tutorial/ui-module'
            ],
          },
          {
            type: 'category',
            collapsed: true,
            label: 'How-to Guides',
            items: [
              'packages/how-to-guides/pass-date-between-modules',
              'packages/how-to-guides/use-query-inside-js-module',],
          },
          {
  type: 'category',
  collapsed: false,
  label: 'Reference',
  items: [
    'packages/reference/versioning', // Package Version Control
    'packages/reference/best-practices-git-packages',
    {
      type: 'category',
      label: 'Code Packages',
      collapsed: true,
      items: [
        'packages/reference/package',        // Module
        'packages/reference/query-module',   // Module Instance
      ],
    },
    {
      type: 'category',
      label: 'UI Packages',
      collapsed: true,
      items: [
        'packages/reference/ui-module',          // UI Module
        'packages/reference/ui-module-instance', // UI Module Instance
      ],
    },
  ],
}
        ]
      }, //module end
  
    //Workflows start
    {
      type: 'category',
      collapsed: false,
      label: 'Workflows',
      items: [
        'workflows/README',
        'workflows/tutorials/create-workflow',
        {
          type: 'category',
          label: 'How-to Guides',
          link: { type: 'doc', id: 'workflows/how-to-guides/README' },
          items: [
            {
              type: 'category',
              label: 'Trigger and Integrate',
              collapsed: false,
              items: [
                'workflows/how-to-guides/trigger-workflow-from-appsmith-app',
                'workflows/how-to-guides/process-signup-webhooks',
                'workflows/reference/pass-parameters-to-workflows',
              ],
            },
            {
              type: 'category',
              label: 'Automate Processes',
              collapsed: false,
              items: [
                'workflows/how-to-guides/set-up-automatic-processing',
                'workflows/how-to-guides/create-approval-workflow',
                'workflows/how-to-guides/send-scheduled-reports',
              ],
            },
            {
              type: 'category',
              label: 'Monitor and Manage',
              collapsed: false,
              items: [
                'workflows/how-to-guides/debug-workflow',
                'workflows/how-to-guides/native-workflow-engine',
              ],
            },
          ],
        },
        {
          type: 'category',
          collapsed: false,
          label: 'Reference',
          items: [
            'workflows/reference/workflow-triggers',
            'workflows/reference/workflow-queries',
            'workflows/reference/workflow-functions',
            'workflows/reference/run-history',
          ],
        },
      ],
    }, //Workflows end
    {
      type: 'category',
      label: 'Billing and Plans',
      items: [
        'getting-started/setup/manage-plans/update-payment-details',
        'getting-started/setup/manage-plans/remove-users',
        'getting-started/setup/manage-plans/share-portal-access',
        'getting-started/setup/manage-plans/downgrade-plan',
      ],
    },
    {
      // Help & Support start
      type: 'category',
      collapsed: false,
      label: 'Troubleshooting',
      items: [
        'help-and-support/troubleshooting-guide/README',
        {
          // Help & Support start
          type: 'category',
          label: 'Self-hosting Errors',
          link: {
            type: 'doc',
            id: 'help-and-support/troubleshooting-guide/deployment-errors',
          },
          items: [
            "help-and-support/troubleshooting-guide/deployment-error-guides/mongodb-startup-error-postv5",
            "help-and-support/troubleshooting-guide/deployment-error-guides/schema-mismatch-error",
            "help-and-support/troubleshooting-guide/deployment-error-guides/k8s-helm3.0.4-upgrade-error",
            "help-and-support/troubleshooting-guide/deployment-error-guides/unknown-admin-email-recovery",
            "help-and-support/troubleshooting-guide/backup-restore-errors",
            "help-and-support/troubleshooting-guide/license-and-activation-errors",
            "help-and-support/troubleshooting-guide/verify-cs-appsmith-connectivity",
            "help-and-support/troubleshooting-guide/sso-authentication-errors",
            "help-and-support/troubleshooting-guide/user-management-errors",
            "help-and-support/troubleshooting-guide/ssl-certificate-errors",
            "help-and-support/troubleshooting-guide/email-smtp-errors",
            "help-and-support/troubleshooting-guide/performance-resource-errors",
            "help-and-support/troubleshooting-guide/monitoring-audit-log-errors",
            "help-and-support/troubleshooting-guide/upgrade-migration-errors"
          ],
        },
        {
          // Help & Support start
          type: 'category',
          label: 'Application Errors',
          link: {
            type: 'doc',
            id: 'help-and-support/troubleshooting-guide/application-errors',
          },
          items: [
            'help-and-support/troubleshooting-guide/action-errors/datasource-errors',
            'help-and-support/troubleshooting-guide/action-errors/README',
            'help-and-support/troubleshooting-guide/git-errors',
            'help-and-support/troubleshooting-guide/gac-errors',
            'help-and-support/troubleshooting-guide/cyclic-dependency',
            'help-and-support/troubleshooting-guide/embedding-csp-errors',
            'help-and-support/troubleshooting-guide/js-errors',
            'help-and-support/troubleshooting-guide/query-errors',
            'help-and-support/troubleshooting-guide/widget-errors',
          ],
        },
      ],
    }, // Help & Support end
    {
      // Product Start
      type: 'category',
      collapsed: false,
      label: 'Product',
      items: [
        'getting-started/faq',
        'product/security',
        'product/telemetry',
        'product/support',
        {
          type: 'link',
          label: 'Discord',
          href: 'https://discord.com/invite/rBTTVJp',
        },
        {
          type: 'link',
          label: 'Privacy Policy',
          href: 'https://www.appsmith.com/privacy-policy',
        },
        {
          type: 'link',
          label: 'Release Notes',
          href: 'https://github.com/appsmithorg/appsmith/releases',
        },
        {
          type: 'link',
          label: 'Contribute',
          href: 'https://github.com/appsmithorg/appsmith/blob/release/CONTRIBUTING.md',
        },
      ],
    }, // Product End
  ],
};

module.exports = sidebars;
