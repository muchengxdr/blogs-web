<template>
  <div class="article-detail">
    <div class="container">
      <el-skeleton :rows="10" animated v-if="loading" />
      <div v-else-if="article" class="article-content">
        <div class="article-header">
          <div class="article-meta">
            <span class="article-date">{{ article.date }}</span>
            <span class="article-category">{{ article.category }}</span>
          </div>
          <h1 class="article-title">{{ article.title }}</h1>
          <div class="article-author">
            <span>作者：{{ article.author }}</span>
          </div>
          <div class="article-stats">
            <span class="views">{{ article.views }} 阅读</span>
            <span class="comments">{{ article.comments }} 评论</span>
          </div>
        </div>
        <div class="article-body" v-html="article.content"></div>
        <div class="article-footer">
          <router-link to="/" class="back-home">← 返回首页</router-link>
        </div>
      </div>
      <div v-else class="article-not-found">
        <h2>文章未找到</h2>
        <p>抱歉，您请求的文章不存在。</p>
        <router-link to="/" class="back-home">返回首页</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'ArticleDetail',
  data() {
    return {
      article: null,
      loading: true
    }
  },
  created() {
    this.fetchArticle()
  },
  watch: {
    '$route.params.id'() {
      this.fetchArticle()
    }
  },
  methods: {
    // async fetchArticle() {
    //   try {
    //     this.loading = true
    //     const articleId = this.$route.params.id
    //     const response = await axios.get(`http://localhost:3000/article/details?id=${articleId}`)
    //     this.article = response.data.data && response.data.data.length > 0 ? response.data.data[0] : null
    //   } catch (error) {
    //     console.error('获取文章详情失败:', error)
    //     this.article = null
    //     this.$message.error('获取文章详情失败，请稍后重试')
    //   } finally {
    //     this.loading = false
    //   }
    // }
  }
}
</script>

<style scoped>
.article-detail {
  padding: 2rem 0;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

.article-content {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 2rem;
}

.article-header {
  margin-bottom: 2rem;
}

.article-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: #666;
}

.article-category {
  background-color: #4CAF50;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
}

.article-title {
  font-size: 2.5rem;
  color: #333;
  margin: 0 0 1rem 0;
  line-height: 1.2;
}

.article-author {
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 1rem;
}

.article-stats {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: #666;
}

.article-body {
  color: #333;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.article-body h2 {
  color: #333;
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-size: 1.75rem;
}

.article-body h3 {
  color: #555;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  font-size: 1.5rem;
}

.article-body p {
  margin-bottom: 1rem;
}

.article-footer {
  margin-top: 2rem;
  text-align: center;
}

.back-home {
  color: #4CAF50;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.back-home:hover {
  color: #388E3C;
}

.article-not-found {
  text-align: center;
  padding: 4rem 0;
}

.article-not-found h2 {
  color: #333;
  margin-bottom: 1rem;
}

.article-not-found p {
  color: #666;
  margin-bottom: 2rem;
}
</style>