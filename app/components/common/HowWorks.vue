<script setup lang="ts">
const activeTab = ref(0);

const items = [
	{ label: 'For hiring' },
	{ label: 'For finding work' },
];
</script>

<template>
	<!-- Header con título y tabs -->
	<section class="w-full max-w-(--ui-container) mx-auto px-4 lg:px-8 mb-12">
		<div class="flex flex-col gap-4 md:flex-row items-center justify-between">
			<h3 class="text-3xl font-semibold">
				How it works
			</h3>

			<UTabs
				v-model="activeTab"
				:items="items"
				:ui="{
					list: 'rounded-full p-0 border',
					indicator: 'rounded-full bg-white border-2 border-black inset-y-0',
					trigger: 'px-8 lg:px-10 py-2',
					label: 'text-black text-base font-medium',
				}"
			/>
		</div>
	</section>

	<!-- Contenido a pantalla completa -->
	<div class="w-full max-w-(--ui-container) mx-auto px-4 lg:px-8 my-8">
		<CommonWorksCard
			:key="`tab-${activeTab}`"
			:heading="`card-${activeTab}`"
		/>
	</div>
</template>
