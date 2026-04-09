<script setup lang="ts">
interface WorksCard {
	heading?: string;
}

defineProps<WorksCard>();

const hoverStates = ref<boolean[]>([false, false, false]);

const setHover = (index: number, state: boolean) => {
	hoverStates.value[index] = state;
};
</script>

<template>
	<div>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-8 place-items-center">
			<div
				v-for="index in 3"
				:key="index"
				class="flex flex-col gap-6 cursor-pointer"
				@mouseenter="setHover(index - 1, true)"
				@mouseleave="setHover(index - 1, false)"
			>
				<NuxtImg
					src="/images/hero.jpg"
					class="rounded-2xl"
				/>
				<div class="flex flex-col gap-3">
					<h4 class="text-lg md:text-2xl font-semibold">
						Find clients and remote jobs
					</h4>
					<div
						class="flex flex-col gap-3 transition-opacity duration-300"
						:class="hoverStates[index - 1] ? 'opacity-0 md:opacity-100' : 'opacity-100 md:opacity-0'"
					>
						<p>
							Create your profile to highlight your best work and attract top clients.
						</p>
						<UButton
							label="Explore experts"
							class="mt-1 text-base font-semibold py-2 rounded-lg"
							:ui="{ base: 'flex items-center justify-center' }"
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
