<script setup lang="ts">
interface Avatar {
	src?: string;
	alt?: string;
	loading?: 'lazy' | 'eager';
}

interface User {
	name?: string;
	description?: string;
	avatar?: Avatar;
}

interface Testimonial {
	user?: User;
	quote?: string;
};

defineProps<Testimonial>();
</script>

<template>
	<UPageCard
		variant="solid"
		:description="quote"
		:ui="{
			root: 'bg-white border border-default',
			description: 'before:content-[open-quote] after:content-[close-quote]',
		}"
	>
		<template #footer>
			<UUser
				v-bind="user"
				size="xl"
			/>
		</template>
	</UPageCard>
</template>
