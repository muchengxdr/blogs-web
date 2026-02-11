<template>
  <div class="article-detail">
    <div class="container">
      <el-skeleton :rows="10" animated v-if="loading" />
      <el-card v-else-if="article" class="article-content" shadow="hover">
        <template #header>
          <div class="article-header">
            <div class="article-meta">
              <span class="article-date">{{ article.date }}</span>
              <el-tag type="success" size="small">{{ article.category }}</el-tag>
            </div>
            <h1 class="article-title">{{ article.title }}</h1>
            <div class="article-author">
              <span>作者：{{ article.author }}</span>
            </div>
            <div class="article-stats">
              <el-tag type="info" size="small" effect="plain">{{ article.views }} 阅读</el-tag>
              <el-tag type="info" size="small" effect="plain">{{ article.comments }} 评论</el-tag>
            </div>
          </div>
        </template>
        <div class="article-body" v-html="article.content"></div>
        <div class="article-footer">
          <el-button type="primary" plain @click="goBack">
            <el-icon><ArrowLeft /></el-icon> 返回首页
          </el-button>
        </div>
      </el-card>
      <el-card v-else class="article-not-found" shadow="hover">
        <div class="not-found-content">
          <h2>文章未找到</h2>
          <p>抱歉，您请求的文章不存在。</p>
          <el-button type="primary" @click="goBack">返回首页</el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { ArrowLeft } from '@element-plus/icons-vue'
import articles from '../data/articles'

export default {
  name: 'ArticleDetail',
  components: {
    ArrowLeft
  },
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
    fetchArticle() {
      try {
        this.loading = true
        const articleId = this.$route.params.id
        // 使用测试数据
        this.article = articles.find(a => a.id == articleId) || null
      } catch (error) {
        console.error('获取文章详情失败:', error)
        this.article = null
        this.$message.error('获取文章详情失败，请稍后重试')
      } finally {
        this.loading = false
      }
    },
    goBack() {
      this.$router.push('/')
    }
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
  margin-bottom: 2rem;
}

.article-header {
  margin-bottom: 2rem;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: #666;
}

.article-title {
  font-size: 2rem;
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
  margin-top: 1rem;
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
  font-size: 1.5rem;
}

.article-body h3 {
  color: #555;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  font-size: 1.25rem;
}

.article-body p {
  margin-bottom: 1rem;
}

.article-footer {
  margin-top: 2rem;
  text-align: center;
}

.article-not-found {
  text-align: center;
  padding: 4rem 0;
}

.not-found-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.not-found-content h2 {
  color: #333;
  margin-bottom: 1rem;
}

.not-found-content p {
  color: #666;
  margin-bottom: 2rem;
}
</style>