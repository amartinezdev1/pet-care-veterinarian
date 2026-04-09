<script setup lang="ts">
</script>

<template>
	<main class="relative w-full max-w-(--ui-container) h-[65vh] mx-auto mt-0 lg:mt-10">
		<section class="relative size-full rounded-o lg:rounded-3xl overflow-hidden px-4 lg:px-16 py-0 lg:py-12">
			<NuxtImg
				src="/images/hero.jpg"
				class="absolute inset-0 w-full h-full object-cover z-0"
				alt="Fondo Petcare"
				placeholder
			/>

			<div class="absolute inset-0 bg-black/20 z-10" />

			<div class="relative max-w-2xl h-full z-20 text-white flex flex-col items-start justify-end gap-6 lg:gap-0 lg:justify-between">
				<div class="flex flex-col gap-4 lg:gap-8">
					<h1 class="text-4xl lg:text-7xl font-medium leading-none animate-reveal">
						Hire the experts your business needs
					</h1>
					<h4 class="text-base lg:not-visited:text-2xl font-medium">
						Access skilled freelancers ready to help you build and scale — without the full-time commitment
					</h4>
				</div>

				<UInput
					trailing-icon="i-lucide-search"
					size="xl"
					variant="outline"
					placeholder="Describe what you need to hire for…"
					class="w-full mb-8 lg:mb-0"
					:ui="{ base: 'rounded-full ring-0 pl-6' }"
				/>

				<div class="hidden md:flex gap-4 mb-8 lg:mb-0">
					<UBadge
						v-for="(index) in 4"
						:key="index"
						trailing-icon="i-lucide-arrow-right"
						size="lg"
						variant="outline"
						:ui="{
							base: 'border border-white ring-0 rounded-full transition-transform duration-200 hover:scale-105 shrink-0',
							trailingIcon: 'text-white',
						}"
					>
						<NuxtLink
							to="/"
							class="text-white"
						>
							Web Design
						</NuxtLink>
					</UBadge>
				</div>
			</div>
		</section>
	</main>
</template>
