<script setup lang="ts">
const navLinks = [
	{ label: 'Home', to: '/' },
	{ label: 'About', to: '/' },
	{ label: 'Pricing', to: '/' },
];
</script>

<template>
	<header class="sticky top-0 z-50">
		<div class="w-full max-w-(--ui-container) mx-auto px-6 h-16 flex items-center justify-between">
			<!-- Logo -->
			<NuxtLink
				to="/"
				class="flex items-center gap-2 font-semibold text-[15px] tracking-tight text-gray-900"
			>
				<!-- Paw icon -->
				<svg
					class="w-5 h-5"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M12 21c-4.418 0-8-2.91-8-6.5 0-1.84 1.004-3.484 2.598-4.664M12 21c4.418 0 8-2.91 8-6.5 0-1.84-1.004-3.484-2.598-4.664M12 21v-4M7.5 7a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM16.5 7a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM5 11a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM19 11a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
					/>
				</svg>
				Pet X
			</NuxtLink>

			<!-- Nav links -->
			<nav class="hidden md:flex items-center gap-7 text-[14px] text-gray-600">
				<NuxtLink
					v-for="link in navLinks"
					:key="link.label"
					:to="link.to"
					class="hover:text-gray-900 transition-colors duration-150 cursor-pointer"
				>
					{{ link.label }}
				</NuxtLink>

				<!-- Pages dropdown -->
				<button class="flex items-center gap-1 hover:text-gray-900 transition-colors duration-150 cursor-pointer">
					Pages
					<svg
						class="w-3.5 h-3.5 mt-px"
						viewBox="0 0 16 16"
						fill="none"
						stroke="currentColor"
						stroke-width="1.4"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M4.5 6.5 8 10l3.5-3.5" />
					</svg>
				</button>

				<button class="hover:text-gray-900 transition-colors duration-150 cursor-pointer">
					Cart (1)
				</button>
			</nav>

			<!-- CTA Button -->
			<UButton
				to="/appointment"
				color="neutral"
				variant="solid"
				size="md"
				class="hidden md:flex rounded-full px-5 py-2 text-[13px] font-medium bg-gray-900 text-white hover:bg-gray-700 transition-colors cursor-pointer"
			>
				Book an appointment
			</UButton>

			<!-- Mobile hamburger -->
			<button class="md:hidden cursor-pointer p-1">
				<svg
					class="w-5 h-5 text-gray-700"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
					/>
				</svg>
			</button>
		</div>
	</header>
</template>
