<script setup lang="ts">
const testimonials = ref([
	{
		user: {
			name: 'Evan You',
			description: 'Author of Vue.js and Vite',
			avatar: {
				src: 'https://avatars.githubusercontent.com/u/499550?v=4',
				alt: 'Evan You',
				loading: 'lazy' as const,
			},
		},
		quote: 'Nuxt on Cloudflare infra with minimal effort - this is huge!',
	},
	{
		user: {
			name: 'Igor Minar',
			description: 'Software Engineer at Cloudflare',
			avatar: {
				src: 'https://avatars.githubusercontent.com/u/216296?v=4',
				alt: 'Igor Minar',
				loading: 'lazy' as const,
			},
		},
		quote: 'I love the polish and the batteries-included approach. NuxtHub takes web framework and hosting integration to a new level!',
	},
	{
		user: {
			name: 'Charlie Hield',
			description: 'Senior Creative Technologist',
			avatar: {
				src: 'https://avatars.githubusercontent.com/u/527849?v=4',
				alt: 'Charlie Hield',
				loading: 'lazy' as const,
			},
		},
		quote: 'NuxtHub is hands down the easiest way to get a project from zero to production on the Cloudflare stack!',
	},
	{
		user: {
			name: 'Dario Piotrowicz',
			description: 'Web Developer at Cloudflare',
			avatar: {
				src: 'https://avatars.githubusercontent.com/u/61631103?v=4',
				alt: 'Dario Piotrowicz',
				loading: 'lazy' as const,
			},
		},
		quote: 'I love how NuxtHub combines, amplifies and simplifies the Cloudflare tooling with the wide and mature Nuxt ecosystem. I cannot wait to see how it will evolve and expand in the future!',
	},
	{
		user: {
			name: 'Markus Oberlehner',
			description: 'Web Developer',
			avatar: {
				src: 'https://avatars.githubusercontent.com/u/6883314?v=4',
				alt: 'Markus Oberlehner',
				loading: 'lazy' as const,
			},
		},
		quote: 'Just deployed my first site to Cloudflare using NuxtHub. Very sleek experience!',
	},
	{
		user: {
			name: 'Anthony Fu',
			description: 'Core team Vue.js, Vite & Nuxt',
			avatar: {
				src: 'https://avatars.githubusercontent.com/u/11247099?v=4',
				alt: 'Anthony Fu',
				loading: 'lazy' as const,
			},
		},
		quote: 'It\'s amazing to be able to run a single command and get existing Nuxt project deployed on edge within minutes! It felt like unlocking the missing infrastructure and UI for Cloudflare, enhancing the developer experience in such an extraordinary way.',
	},
	{
		user: {
			name: 'Charlie Hield',
			description: 'Senior Creative Technologist',
			avatar: {
				src: 'https://avatars.githubusercontent.com/u/527849?v=4',
				alt: 'Charlie Hield',
				loading: 'lazy' as const,
			},
		},
		quote: 'NuxtHub is hands down the easiest way to get a project from zero to production on the Cloudflare stack!',
	},
	{
		user: {
			name: 'Israel Ortuño',
			description: 'Co-founder of VueJobs',
			avatar: {
				src: 'https://avatars.githubusercontent.com/u/1769417?v=4',
				alt: 'Israel Ortuño',
				loading: 'lazy' as const,
			},
		},
		quote: 'I can\'t find an excuse to not go full-stack with Nuxt from now on. Ship fast the Nuxt way, zero config. Just plug & deploy.',
	},
	{
		user: {
			name: 'Fayaz Ahmed',
			description: 'Indie Hacker',
			avatar: {
				src: 'https://avatars.githubusercontent.com/u/15716057?v=4',
				alt: 'Fayaz Ahmed',
				loading: 'lazy' as const,
			},
		},
		quote: 'Took me less than 90 seconds to deploy an app with DB, KV, File storage and Caching, all on the edge with just a single command.',
	},
]);
</script>

<template>
	<section class="w-screen h-[75vh] bg-[url(https://res.cloudinary.com/upwork-cloud-acquisition-prod/image/upload/v1746710030/brontes/reviews/reviews-graphic.jpg)] bg-no-repeat bg-center">
		<section class="w-full max-w-(--ui-container) mx-auto px-4 lg:px-8">
			<h3 class="text-3xl font-semibold mb-12">
				Proven results on Upwork
			</h3>
			<div class="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
				<CommonTestimonialCard
					v-for="(testimonial, index) in testimonials"
					:key="index"
					:user="testimonial.user"
					:quote="testimonial.quote"
				/>
			</div>
		</section>
	</section>
</template>
