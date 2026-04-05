// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		'@nuxt/ui',
		'@nuxt/image',
		'@nuxt/eslint',
		'@nuxt/hints',
		'@nuxt/scripts',
	],
	devtools: {
		enabled: true,
	},
	css: [
		'@/assets/css/main.css',
	],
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
