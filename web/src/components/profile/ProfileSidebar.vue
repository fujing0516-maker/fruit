<template>
	<div class="profile-sidebar">
		<div class="user-card">
			<div class="avatar-container">
				<img :src="avatarUrl" alt="用户头像" class="avatar" loading="lazy">
				<button class="edit-avatar-btn"><i class="bi bi-camera"></i></button>
			</div>
			<h2 class="username">{{ username }}</h2>
			<p class="user-level"><i class="bi bi-star-fill"></i> {{ level }}</p>
		</div>
		<nav class="profile-menu">
			<RouterLink to="/orders" class="menu-item"><i class="bi bi-bag"></i> 我的订单</RouterLink>
			<RouterLink to="/profile" class="menu-item" :class="{ active: active==='profile' }"><i class="bi bi-person"></i> 个人资料</RouterLink>
			<a href="#" class="menu-item"><i class="bi bi-gear"></i> 账户设置</a>
			<a href="#" class="menu-item"><i class="bi bi-box-seam"></i> 收货地址</a>
			<a href="#" class="menu-item"><i class="bi bi-heart"></i> 我的收藏</a>
			<a href="#" class="menu-item"><i class="bi bi-chat-square-text"></i> 我的评价</a>
		</nav>
	</div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
withDefaults(defineProps<{ username?:string; level?:string; avatarUrl?:string; active?:string }>(), { username:'水果爱好者', level:'黄金会员', avatarUrl:'https://placeholder.pics/svg/120x120/DEDEDE/555555/用户头像', active:'profile' })
</script>

<style scoped></style>




