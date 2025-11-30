<template>
	<div class="product-card">
		<div class="product-image">
			<img :src="img" :alt="alt" loading="lazy">
		</div>
		<div class="product-info">
			<h3 class="product-name">{{ name }}</h3>
			<div class="product-spec">{{ spec }}</div>
			<div class="product-price">{{ price }}</div>
			<button class="add-to-cart-btn" @click="$emit('add', emitPayload)"><i class="bi bi-cart-plus"></i> 加入购物车</button>
		</div>
	</div>
</template>

<script setup lang="ts">
interface Props { img: string; alt?: string; name: string; spec?: string; price: string }
const props = defineProps<Props>()
const emitPayload = { name: props.name, price: props.price }
</script>

<style scoped></style>




