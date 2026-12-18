import type { Config } from '@docusaurus/types';
import { themes as prismThemes } from 'prism-react-renderer';
import type * as Preset from '@docusaurus/preset-classic';
import type { PluginOptions } from '@signalwire/docusaurus-plugin-llms-txt/public';

const config: Config = {
  title: 'ConfigCat Docs',
  tagline: 'Learn more on how to use ConfigCat Feature Flags.',
  url: 'https://configcat.com',
  baseUrl: '/docs/',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onBrokenMarkdownLinks: 'throw',
  trailingSlash: true,
  favicon: 'img/favicon.png',
  organizationName: 'configcat', // Usually your GitHub org/user name.
  projectName: 'configcat', // Usually your repo name.
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  future: {
    faster: true,
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
    },
  },
  plugins: [
    [
      '@docusaurus/plugin-google-tag-manager',
      {
        containerId: 'GTM-5LP6XWS5',
      },
    ],
    [
      'docusaurus-plugin-sass',
      {
        sassOptions: {
          charset: false, // Prevents Sass from prepending 0xFEFF to modules
        },
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            from: '/sdk-reference/openfeature/overview',
            to: '/sdk-reference/openfeature',
          },
          {
            from: '/sdk-reference/csharp',
            to: '/sdk-reference/dotnet',
          },
          {
            from: '/advanced/public-api',
            to: '/api/reference/configcat-public-management-api',
          },
          {
            from: '/advanced/targeting',
            to: '/targeting/targeting-overview',
          },
          {
            from: '/advanced/user-object',
            to: '/targeting/user-object',
          },
          {
            from: '/advanced/targeting/segments',
            to: '/targeting/targeting-rule/segment-condition',
          },
          {
            from: '/advanced/segments',
            to: '/targeting/targeting-rule/segment-condition',
          },
          {
            from: '/advanced/migration-from-ld',
            to: '/advanced/migration-from-launchdarkly',
          },
          {
            from: '/advanced/migration-from-ld-translation',
            to: '/advanced/migration-from-launchdarkly-translation',
          },
          {
            from: '/V2/targeting/targeting-overview',
            to: '/targeting/targeting-overview',
          },
          {
            from: '/V2/targeting/targeting-rule/targeting-rule-overview',
            to: '/targeting/targeting-rule/targeting-rule-overview',
          },
          {
            from: '/V2/targeting/targeting-rule/user-condition',
            to: '/targeting/targeting-rule/user-condition',
          },
          {
            from: '/V2/targeting/targeting-rule/segment-condition',
            to: '/targeting/targeting-rule/segment-condition',
          },
          {
            from: '/V2/targeting/targeting-rule/flag-condition',
            to: '/targeting/targeting-rule/flag-condition',
          },
          {
            from: '/V2/targeting/percentage-options',
            to: '/targeting/percentage-options',
          },
          {
            from: '/V2/targeting/user-object',
            to: '/targeting/user-object',
          },
          {
            from: '/V2/targeting/feature-flag-evaluation',
            to: '/targeting/feature-flag-evaluation',
          },
          {
            from: '/advanced/team-management/team-management-basics',
            to: '/team-members-and-permissions',
          },
          {
            from: '/organization',
            to: '/team-members-and-permissions',
          },
        ],
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'api-content',
        path: 'api',
        routeBasePath: 'api',
        sidebarPath: './api/sidebars.ts',
        docRootComponent: '@theme/DocRoot',
        docItemComponent: '@theme/ApiItem',
      },
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'api-docs',
        docsPluginId: 'api-content',
        config: {
          publicApi: {
            specPath: 'https://api.configcat.com/docs/v1/swagger.json',
            outputDir: 'api/reference',
            sidebarOptions: {
              groupPathsBy: 'tagGroup',
              categoryLinkSource: 'tag',
            },
          },
          scim: {
            specPath: 'https://scim-api.configcat.com/openapi/v1/openapi.json',
            outputDir: 'api/scim',
            sidebarOptions: {
              groupPathsBy: 'tag',
              categoryLinkSource: 'auto',
            },
          },
        },
      },
    ],
    [
      '@signalwire/docusaurus-plugin-llms-txt',
      {
        markdown: {
          enableFiles: true,
          relativePaths: false,
          includeDocs: true,
          includePages: false,
          includeVersionedDocs: false,
          excludeRoutes: [
            '/docs/search/',
            '/docs/sdk-reference/js/',
            '/docs/sdk-reference/js-ssr/',
            '/docs/sdk-reference/node/',
          ],
        },
        llmsTxt: {
          enableLlmsFullTxt: true,
          includeDocs: true,
          includePages: false,
          includeVersionedDocs: false,
          excludeRoutes: [
            '/docs/search/',
            '/docs/sdk-reference/js/',
            '/docs/sdk-reference/js-ssr/',
            '/docs/sdk-reference/node/',
          ],
          siteTitle: 'ConfigCat Docs',
          siteDescription: 'Learn more on how to use ConfigCat Feature Flags.',
          sections: [
            {
              id: 'getting-started',
              name: 'Getting Started',
              position: 1,
              routes: [{ route: '/docs/getting-started/**' }],
            },
            {
              id: 'main-concepts',
              name: 'Main Concepts',
              position: 2,
              routes: [{ route: '/docs/main-concepts/**' }],
            },
            {
              id: 'targeting',
              name: 'Targeting',
              position: 3,
              routes: [{ route: '/docs/targeting/**' }],
            },
            {
              id: 'requests',
              name: 'What is a JSON download?',
              position: 4,
              routes: [{ route: '/docs/requests/**' }],
            },
            {
              id: 'network-traffic',
              name: 'Network Traffic',
              position: 5,
              routes: [{ route: '/docs/network-traffic/**' }],
            },
            {
              id: 'service',
              name: 'Service Status & Monitoring',
              position: 6,
              routes: [{ route: '/docs/service/**' }],
            },
            {
              id: 'purchase',
              name: 'Plans, Purchase & Billing',
              position: 7,
              routes: [{ route: '/docs/purchase/**' }],
            },
            {
              id: 'subscription-plan-limits',
              name: 'Subscription Plan Limits',
              position: 8,
              routes: [{ route: '/docs/subscription-plan-limits/**' }],
            },
            {
              id: 'team-members-and-permissions',
              name: 'Team Members & Permissions',
              position: 9,
              routes: [{ route: '/docs/team-members-and-permissions/**' }],
            },
            {
              id: 'news',
              name: 'News & Product Updates',
              position: 10,
              routes: [{ route: '/docs/news/**' }],
            },
            {
              id: 'faq',
              name: 'FAQ',
              position: 11,
              routes: [{ route: '/docs/faq/**' }],
            },
            {
              id: 'glossary',
              name: 'Glossary',
              position: 12,
              routes: [{ route: '/docs/glossary/**' }],
            },
            {
              id: 'advanced',
              name: 'Advanced Guides',
              position: 13,
              routes: [{ route: '/docs/advanced/**' }],
            },
            {
              id: 'zombie-flags',
              name: 'Zombie Flags',
              position: 14,
              routes: [{ route: '/docs/zombie-flags/**' }],
            },
            {
              id: 'sdk-reference',
              name: 'SDK Reference',
              position: 15,
              routes: [{ route: '/docs/sdk-reference/**' }],
            },
            {
              id: 'integrations',
              name: 'Integrations',
              position: 16,
              routes: [{ route: '/docs/integrations/**' }],
            },
            {
              id: 'api',
              name: 'Public Management API',
              position: 17,
              routes: [{ route: '/docs/api/**' }],
            },
          ],
        },
      } satisfies PluginOptions,
    ],
  ],
  themeConfig: {
    image: '/img/docs-cover.png',
    navbar: {
      title: 'ConfigCat',
      logo: {
        alt: 'ConfigCat',
        src: 'img/cat.svg',
      },
      items: [
        {
          type: 'docSidebar',
          label: 'Product Docs',
          sidebarId: 'docs',
          position: 'left',
        },
        {
          type: 'docSidebar',
          label: 'SDKs',
          sidebarId: 'sdks',
          position: 'left',
        },
        {
          type: 'docSidebar',
          label: 'Integrations',
          sidebarId: 'integrations',
          position: 'left',
        },
        {
          to: '/api/reference/configcat-public-management-api',
          label: 'API',
          position: 'left',
        },
        {
          href: 'https://configcat.com/blog/',
          label: 'Blog',
          position: 'left',
        },
        {
          href: 'https://configcat.com/',
          label: 'configcat.com',
          position: 'left',
        },
        {
          type: 'docsVersionDropdown',
          position: 'right',
          dropdownActiveClassDisabled: true,
        },
        {
          href: '/search',
          label: 'Search',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Legal & Company',
          items: [
            {
              label: 'Terms & Policies',
              href: 'https://configcat.com/policies/',
            },
            {
              label: 'Public Roadmap',
              href: 'https://trello.com/b/8gYunIb6/configcat-public-roadmap',
            },
            {
              label: 'Our Team',
              href: 'https://configcat.com/team/',
            },
            {
              label: 'Jobs',
              href: 'https://configcat.com/jobs/',
            },
          ],
        },
        {
          title: 'Know more',
          items: [
            {
              label: 'Pricing',
              href: 'https://configcat.com/pricing/',
            },
            {
              label: 'On-Premise Self Hosted Plan',
              href: 'https://configcat.com/on-premise/',
            },
            {
              label: 'Referrals',
              href: 'https://configcat.com/referrals/',
            },
            {
              label: 'Blog',
              href: 'https://configcat.com/blog/',
            },
            {
              label: 'Subscription Plan Limits',
              href: '/subscription-plan-limits/',
            },
          ],
        },
        {
          title: 'Help & Resources',
          items: [
            {
              label: 'Service Status Monitor',
              href: 'https://status.configcat.com',
            },
            {
              label: 'Architectural Overview',
              href: 'https://configcat.com/architecture/',
            },
            {
              label: 'Public Management API Docs',
              to: '/api/reference/configcat-public-management-api',
            },
            {
              label: 'Search the documentation',
              href: '/search/',
            },
            {
              label: 'Support',
              href: 'https://configcat.com/support/',
            },
          ],
        },
        {
          title: 'Engage',
          items: [
            {
              label: 'Talk with our team on Community Slack',
              href: 'https://configcat.com/slack/',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/configcat',
            },
            {
              label: 'X',
              href: 'https://x.com/configcat',
            },
            {
              label: 'Facebook',
              href: 'https://www.facebook.com/configcat',
            },
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/company/configcat/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ConfigCat.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.palenight,
      additionalLanguages: [
        'hcl',
        'csharp',
        'kotlin',
        'java',
        'powershell',
        'swift',
        'php',
        'ruby',
        'elixir',
        'dart',
        'tsx',
        'clike',
        'c',
        'objectivec',
        'protobuf',
        'json',
        'bash',
        'rust',
        'toml',
      ],
    },
    algolia: {
      // The search crawling repo can be found here: https://github.com/configcat/docsearch
      appId: '0MLXBNIK0Q',
      apiKey: '6484bd6c163502bacf229cb8d22024ab',
      indexName: 'docs',
      contextualSearch: true,
      searchPagePath: 'search',
      searchParameters: {},
      externalUrlRegex: 'configcat\\.com/blog',
    },
    imgZoom: {
      selector: '.markdown img:not([src^="http"])',
      zoomedInClass: 'zoomed-in-img',
    },
  } satisfies Preset.ThemeConfig,
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          sidebarCollapsible: true,
          editUrl: 'https://github.com/configcat/docs/tree/master/website',
          routeBasePath: '/',
          lastVersion: 'current',
          versions: {
            current: {
              label: 'Config V2',
              path: '/',
            },
            V1: {
              label: 'Config V1 (legacy)',
              path: '/V1',
              noIndex: true,
            },
          },
        },
        theme: {
          customCss: './src/css/custom.scss',
        },
        blog: {
          archiveBasePath: null,
        },
        sitemap: {
          ignorePatterns: ['/docs/V1/**'],
        },
      } satisfies Preset.Options,
    ],
  ],
  themes: ['docusaurus-theme-openapi-docs'],
  scripts: [],
  stylesheets: [],
  clientModules: ['./src/client-modules/img-zoom'],
};

export default config;
