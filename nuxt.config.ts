// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		'@nuxt/ui',
		'@nuxt/image',
		'@nuxt/eslint',
		'@nuxt/hints',
		'@nuxt/scripts',
	],
	components: [
		{ path: '~/components', pathPrefix: true },
		{ path: '~/layouts', pathPrefix: false },
	],
	devtools: {
		enabled: true,
	},
	css: [
		'@/assets/css/main.css',
	],
	ui: {
		colorMode: false,
	},
	compatibilityDate: '2025-07-15',
	eslint: {
		config: {
			stylistic: {
				indent: 'tab',
				semi: true,
			},
		},
	},
});
