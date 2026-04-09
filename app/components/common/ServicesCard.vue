<script setup lang="ts">
interface Services {
	heading?: string;
}

defineProps<Services>();
</script>

<template>
	<section class="w-full max-w-(--ui-container) mx-auto my-20 px-4 lg:px-8">
		<h2 class="text-3xl lg:text-[40px] text-black font-medium mb-8">
			{{ heading === '' ? 'Insert text here' : heading }}
		</h2>
		<div>
			<div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6">
				<div
					v-for="index in 10"
					:key="index"
					class="border border-accented p-3 lg:p-5  h-20 lg:h-40 rounded-2xl hover:border-green-500"
				>
					<div class="size-full flex flex-row-reverse lg:flex-col items-center lg:items-start justify-between lg:justify-start gap-4">
						<UIcon
							name="i-lucide-lightbulb"
							class="size-6 lg:size-10 text-green-500"
						/>
						<h2 class="text-sm lg:text-xl font-medium">
							AI Services
						</h2>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
