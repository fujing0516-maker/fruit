<template>
	<div class="cart-item">
		<div class="item-image">
			<img :src="img" :alt="alt" loading="lazy">
		</div>
		<div class="item-details">
			<h3 class="item-name">{{ name }}</h3>
			<p class="item-spec">{{ spec }}</p>
			<p class="item-price">{{ price }}</p>
		</div>
		<div class="item-actions">
			<button class="btn btn-icon" @click="$emit('decrease')"><i class="bi bi-dash"></i></button>
			<input type="number" class="item-quantity" :value="quantity" min="1" max="99" @input="$emit('update:quantity', ($event.target as HTMLInputElement).value)" />
			<button class="btn btn-icon" @click="$emit('increase')"><i class="bi bi-plus"></i></button>
			<button class="btn btn-icon" @click="$emit('remove')"><i class="bi bi-x-lg"></i></button>
		</div>
	</div>
</template>

<script setup lang="ts">
defineProps<{ img:string; alt?:string; name:string; spec:string; price:string; quantity:number }>()
defineEmits(['increase','decrease','remove','update:quantity'])
</script>

<style scoped></style>




