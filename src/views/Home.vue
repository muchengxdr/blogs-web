<template>
  <div class="home">
    <div class="container">
      <h1 class="page-title">最新文章</h1>
      <el-skeleton :rows="3" animated v-if="loading" />
      <div v-else-if="articles.length > 0" class="articles-list">
        <article-card 
          v-for="article in articles" 
          :key="article.id" 
          :article="article"
        />
      </div>
      <el-empty v-else description="暂无文章，请点击右下角发布按钮发布新文章" />
      <router-link to="/publish" class="publish-btn">
        <img src="/img/fb.png" alt="发布" />
      </router-link>
    </div>
  </div>
</template>

<script>
import ArticleCard from '../components/ArticleCard.vue'
import axios from 'axios'

export default {
  name: 'Home',
  components: {
    ArticleCard
  },
  data() {
    return {
      articles: [],
      loading: true
    }
  },
  created() {
    this.fetchArticles()
  },
  methods: {
    async fetchArticles() {
      try {
        // this.loading = true
        const response = await axios.get('http://localhost:3000/article/details')
        this.articles = response.data.data || []
        console.log(response.data)
      } catch (error) {
        console.error('获取文章列表失败:', error)
        this.articles = []
        // this.$message.error('获取文章列表失败，请稍后重试')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.home {
  padding: 2rem 0 5rem;
  position: relative;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  position: relative;
}

.publish-btn {
  position: fixed;
  bottom: 6rem;
  right: 6rem;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  z-index: 1000;
}

.publish-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.publish-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.page-title {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 2rem;
  text-align: center;
}

.articles-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .articles-list {
    grid-template-columns: 1fr;
  }
}
</style>