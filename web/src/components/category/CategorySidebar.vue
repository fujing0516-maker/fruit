<template>
	<aside class="category-sidebar">
		<ul class="category-list">
			<li v-for="c in categories"
				:key="c.key"
				class="category-item"
				:class="{ active: c.key===modelValue }"
				@click="$emit('update:modelValue', c.key)">
				{{ c.label }}
			</li>
		</ul>
	</aside>
</template>

<script setup lang="ts">
interface Category { key: string; label: string }
defineProps<{ categories: Category[]; modelValue: string }>()
defineEmits<{(e:'update:modelValue', value:string):void}>()
</script>

<style scoped></style>




