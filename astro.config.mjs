// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://vinput-universe.github.io',
	integrations: [
		starlight({
			title: 'Vinput',
			logo: {
				src: './public/favicon.svg',
			},
			description:
				'Voice input for Linux desktops (Fcitx5, Fcitx4, IBus) with local and cloud ASR, LLM rewriting, and cross-distro installation.',
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'English',
					lang: 'en',
				},
				'zh-cn': {
					label: '简体中文',
					lang: 'zh-CN',
				},
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/vinput-universe/vinput',
				},
			],
			editLink: {
				baseUrl:
					'https://github.com/vinput-universe/vinput-universe.github.io/edit/main/',
			},
			components: {
				SiteTitle: './src/components/SiteTitle.astro',
			},
			head: [
				{
					tag: 'meta',
					attrs: {
						property: 'og:image',
						content: '/hero-mic.svg',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:type',
						content: 'website',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:site_name',
						content: 'Vinput',
					},
				},
				{
					tag: 'meta',
					attrs: {
						name: 'twitter:card',
						content: 'summary',
					},
				},
				{
					tag: 'script',
					attrs: { type: 'application/ld+json' },
					content: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'SoftwareApplication',
						name: 'Vinput',
						description:
							'Voice input for Linux desktops (Fcitx5, Fcitx4, IBus) with local and cloud ASR, LLM rewriting, and cross-distro installation.',
						applicationCategory: 'UtilitiesApplication',
						operatingSystem: 'Linux',
						url: 'https://vinput-universe.github.io/',
					}),
				},
				{
					tag: 'link',
					attrs: {
						rel: 'preconnect',
						href: 'https://fonts.googleapis.com',
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'preconnect',
						href: 'https://fonts.gstatic.com',
						crossorigin: '',
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=Audiowide&display=swap',
					},
				},
			],
			customCss: ['./src/styles/custom.css'],
			sidebar: ['install', 'guide', 'asr', 'scenes', 'settings', 'registry', 'sponsor'],
		}),
	],
});
