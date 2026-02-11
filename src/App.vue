<template>
  <div class="app">
    <!-- 只在非publish和非profile路由显示导航栏和底部栏 -->
    <Navbar v-if="$route.path !== '/publish' && $route.path !== '/profile'" />
    <main class="main-content" :class="{ 'publish-content': $route.path === '/publish', 'profile-content': $route.path === '/profile' }">
      <router-view />
    </main>
    <Footer v-if="$route.path !== '/publish' && $route.path !== '/profile'" />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Navbar,
    Footer
  }
}
</script>

<style>
/* 全局样式 */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f9f9f9;
}

.main-content {
  min-height: calc(100vh - 200px);
  margin-top: 80px;
}

/* Publish路由的特殊样式 */
.main-content.publish-content {
  min-height: 100vh;
  margin-top: 0;
  background-color: #1a1a1a;
}

/* Profile路由的特殊样式 */
.main-content.profile-content {
  min-height: 100vh;
  margin-top: 0;
}
</style>