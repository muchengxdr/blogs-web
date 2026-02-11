<template>
  <div class="about">
    <div class="container">
      <el-page-header :title="'关于我'" class="page-header" />
      <el-card class="about-content" shadow="hover">
        <div class="about-text">
          <h2>欢迎来到我的博客</h2>
          <p>我是一名热爱前端开发的工程师，专注于 Vue.js、React 和现代前端技术。</p>
          <p>这个博客是我分享技术经验、学习心得和生活感悟的地方。我希望通过分享自己的知识和经验，帮助更多的开发者成长。</p>
          <h3>技术栈</h3>
          <div class="tech-stack">
            <el-tag type="success" v-for="tech in techStack" :key="tech">{{ tech }}</el-tag>
          </div>
          <h3>联系方式</h3>
          <p>如果您有任何问题或建议，欢迎通过以下方式联系我：</p>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="Email">example@example.com</el-descriptions-item>
            <el-descriptions-item label="GitHub">github.com/example</el-descriptions-item>
            <el-descriptions-item label="微博">weibo.com/example</el-descriptions-item>
          </el-descriptions>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About',
  data() {
    return {
      techStack: [
        'Vue.js',
        'React',
        'JavaScript/TypeScript',
        'HTML5/CSS3',
        'Node.js',
        'Git'
      ]
    }
  }
}
</script>

<style scoped>
.about {
  padding: 2rem 0;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-header {
  margin-bottom: 2rem;
}

.about-content {
  margin-bottom: 2rem;
}

.about-text h2 {
  color: #333;
  margin-top: 0;
  margin-bottom: 1rem;
}

.about-text h3 {
  color: #555;
  margin-top: 1.5rem;
  margin-bottom: 1rem;
}

.about-text p {
  color: #666;
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
</style>