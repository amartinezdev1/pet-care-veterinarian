<script setup lang="ts">
</script>

<template>
	<section class="w-full max-w-(--ui-container) mx-auto h-full min-h-120 px-4 lg:px-8 bg-[#181818] rounded-none lg:rounded-3xl">
		<div class="size-full p-2 grid grid-cols-1 lg:grid-cols-2 gap-5">
			<div class="w-full py-8 lg:p-12 flex flex-col justify-center gap-8 ">
				<h3 class="w-full lg:max-w-3/4 text-2xl md:text-5xl text-white font-medium">
					Get insights into freelancer pricing
				</h3>
				<p class="text-base text-white font-medium">
					We'll calculate the average cost for freelancers with the skills you need.
				</p>
				<UTextarea
					trailing-icon="i-lucide-send-horizontal"
					placeholder="To start, describe what you need done."
					size="xl"
					:rows="4"
					:ui="{
						base: 'p-4 rounded-2xl ring-0',
						trailing: 'flex items-end',
					}"
				/>
			</div>
			<div class="">
				<NuxtImg
					src="/images/cat.png"
					class="size-full object-cover bg-center"
				/>
			</div>
		</div>
	</section>
</template>
