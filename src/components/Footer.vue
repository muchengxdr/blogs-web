<template>
  <el-footer class="footer" :height="'auto'">
    <div class="container">
      <div class="footer-content">
        <p>&copy; {{ new Date().getFullYear() }} 我的博客. All rights reserved.</p>
        <div class="footer-links">
          <el-link type="info" href="#">隐私政策</el-link>
          <el-link type="info" href="#">使用条款</el-link>
          <el-link type="info" href="#">RSS订阅</el-link>
        </div>
      </div>
    </div>
  </el-footer>
</template>

<style scoped>
.footer {
  background-color: #333;
  color: white;
  padding: 2rem 0;
  margin-top: 2rem;
}

.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.footer-links {
  display: flex;
  gap: 1.5rem;
}

.el-link--info {
  color: white;
}

.el-link--info:hover {
  color: #4CAF50;
}
</style>