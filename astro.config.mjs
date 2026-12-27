// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import starlightImageZoom from 'starlight-image-zoom';
import topics from './src/config/topics.mjs';
import locales from './src/config/locales.mjs';

const prefixes = ['', ...Object.keys(locales).filter((l) => l !== 'root').map((l) => `/${l}`)];

// background of code blocks, matching the tinted surfaces of design A
const codeBg = ({ theme }) => (theme.type === 'dark' ? '#1e1b19' : '#f6f4f2');

export default defineConfig({
	site: 'https://www.grampsweb.org',
	// the URLs of the former MkDocs site: /user-guide/chat/, /de/user-guide/chat/
	trailingSlash: 'always',
	build: { format: 'directory' },
	// old URLs, in every language
	redirects: Object.fromEntries(
		prefixes.flatMap((l) => [
			[`${l}/help/`, `${l}/help/help/`],
			[`${l}/development/`, `${l}/development/dev/`],
			[`${l}/user-guide/sync/`, `${l}/administration/sync/`],
			[`${l}/user-guide/gql/`, `${l}/user-guide/goql/`],
		])
	),
	integrations: [
		starlight({
			title: 'Gramps Web',
			defaultLocale: 'root',
			locales,
			customCss: [
				'@fontsource-variable/geist',
				'@fontsource-variable/geist-mono',
				'@fontsource-variable/manrope',
				'./src/styles/custom.css',
			],
			logo: { light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg' },
			expressiveCode: {
				themes: ['github-dark-default', 'github-light-default'],
				styleOverrides: {
					borderRadius: '14px',
					borderWidth: '0px',
					codeFontFamily: "'Geist Mono Variable', ui-monospace, monospace",
					codeFontSize: '0.84rem',
					codeBackground: codeBg,
					frames: {
						shadowColor: 'transparent',
						editorTabBarBackground: codeBg,
						terminalTitlebarBackground: ({ theme }) => (theme.type === 'dark' ? '#26221f' : '#eeebe8'),
						terminalBackground: codeBg,
					},
				},
			},
			favicon: '/favicon.ico',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/gramps-project/gramps-web' }],
			editLink: { baseUrl: 'https://github.com/gramps-project/gramps-web-docs/edit/main/' },
			// no previous/next links below the pages: the docs are mostly read page by page
			pagination: false,
			// the pages are not in Starlight's default folder: without this, asides (:::note)
			// and the anchor links of headings are not rendered
			markdown: { processedDirs: ['./docs'] },
			routeMiddleware: './src/routeData.ts',
			components: {
				Header: './src/components/Header.astro',
				Hero: './src/components/Hero.astro',
				PageTitle: './src/components/PageTitle.astro',
				FallbackContentNotice: './src/components/FallbackContentNotice.astro',
				PageFrame: './src/components/PageFrame.astro',
				TwoColumnContent: './src/components/TwoColumnContent.astro',
			},
			plugins: [
				// click on an image to see it in full size
				starlightImageZoom(),
				starlightSidebarTopics(topics, {
					exclude: ['/index', '/*/index'],
					// pages that are not in the navigation, in all languages
					topics: Object.fromEntries(
						Object.entries({
							features: 'features',
							blog: 'blog',
							'install-setup': 'install_setup',
							administration: 'administration',
							'user-guide': 'user-guide',
							plugins: 'plugins',
							developers: 'development',
							contribute: 'contribute',
							'get-help': 'help',
						}).map(([topic, dir]) => [topic, [`/${dir}/**`, `/*/${dir}/**`]])
					),
				}),
			],
		}),
	],
});
