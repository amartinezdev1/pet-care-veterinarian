<script setup lang="ts">
interface Banner {
	action?: string;
	heading?: string;
}

defineProps<Banner>();
</script>

<template>
	<div class="w-full max-w-(--ui-container) mx-auto px-4 lg:px-8 py-6 bg-linear-to-r from-indigo-500 to-emerald-500 rounded-none lg:rounded-3xl">
		<div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
			<h3 class="text-lg lg:text-2xl font-semibold">
				{{ heading }}
			</h3>
			<NuxtLink
				to="/"
				class="underline font-semibold"
			>
				{{ action }}
			</NuxtLink>
		</div>
	</div>
</template>
