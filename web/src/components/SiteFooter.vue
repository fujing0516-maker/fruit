<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h3>关于我们</h3>
          <p>校园水果点单系统，为您提供新鲜优质的水果服务</p>
        </div>
        <div class="footer-section">
          <h3>联系方式</h3>
          <p>电话：400-123-4567</p>
          <p>邮箱：service@fruit.com</p>
        </div>
        <div class="footer-section">
          <h3>服务时间</h3>
          <p>周一至周日：8:00 - 22:00</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 校园水果点单系统. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
// 简单的 Footer 组件，无需逻辑
</script>

<style scoped>
.site-footer {
  background: #333;
  color: white;
  padding: 40px 0 20px;
  margin-top: 60px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.footer-section h3 {
  margin: 0 0 15px 0;
  font-size: 16px;
}

.footer-section p {
  margin: 8px 0;
  font-size: 14px;
  color: #ccc;
}

.footer-bottom {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #555;
  color: #999;
  font-size: 12px;
}
</style>
