<template>
  <div class="home">
    <div class="container">
      <h1 class="page-title">最新文章</h1>
      <el-row :gutter="20">
        <!-- 左侧文章列表 -->
        <el-col :xs="24" :lg="16">
          <div class="articles-section">
            <el-skeleton :rows="3" animated v-if="loading" />
            <div v-else-if="articles.length > 0" class="articles-list">
              <article-card 
                v-for="article in articles" 
                :key="article.id" 
                :article="article"
              />
            </div>
            <el-empty v-else description="暂无文章，请点击右下角发布按钮发布新文章" />
          </div>
        </el-col>
        
        <!-- 右侧边栏 -->
        <el-col :xs="24" :lg="8">
          <div class="sidebar">
            <!-- 作者信息卡片 -->
            <el-card shadow="hover" class="author-card">
              <div class="author-info">
                <div class="author-avatar">
                  <div class="avatar-circle">
                    <div class="avatar-placeholder">
                      <i class="el-icon-user"></i>
                    </div>
                  </div>
                  <div class="avatar-status"></div>
                </div>
                <h4 class="author-name">Alex Doe 亚力克斯·多</h4>
                <p class="author-title">Vue 核心团队贡献者</p>
              </div>
            </el-card>
            
            <!-- 主题标签卡片 -->
            <el-card shadow="hover" class="mt-4">
              <template #header>
                <div class="card-header">
                  <span>主题</span>
                </div>
              </template>
              <div class="topics-tags">
                <el-tag 
                  v-for="tag in tags" 
                  :key="tag"
                  size="small"
                  effect="plain"
                  @click="handleTagClick(tag)"
                >
                  {{ tag }}
                </el-tag>
              </div>
            </el-card>
            
            <!-- 热门文章卡片 -->
            <el-card shadow="hover" class="mt-4">
              <template #header>
                <div class="card-header">
                  <span>热门</span>
                </div>
              </template>
              <div class="popular-list">
                <div 
                  v-for="(item, index) in popularArticles" 
                  :key="index"
                  class="popular-item"
                >
                  <span class="popular-rank">{{ index + 1 }}</span>
                  <div class="popular-content">
                    <h5 class="popular-title">{{ item.title }}</h5>
                    <span class="popular-views">{{ item.views }}</span>
                  </div>
                </div>
              </div>
            </el-card>
          </div>
        </el-col>
      </el-row>
      <el-tooltip content="发布新文章" placement="left">
        <router-link to="/publish" class="publish-btn">
          <el-button type="primary" circle icon="el-icon-plus"></el-button>
        </router-link>
      </el-tooltip>
    </div>
  </div>
</template>

<script>
import ArticleCard from '../components/ArticleCard.vue'
import { articles } from '../data/articles.js'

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
    fetchArticles() {
      // 模拟加载延迟
      setTimeout(() => {
        this.articles = articles
        this.loading = false
      }, 500)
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

.page-title {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 2rem;
  text-align: center;
}

/* 内容包装器 */
.content-wrapper {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

/* 左侧文章列表 */
.articles-section {
  flex: 1;
}

.articles-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* 右侧边栏 */
.sidebar {
  width: 300px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* 作者信息卡片 */
.author-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
  text-align: center;
  margin-bottom: 1.5rem;
}

.author-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.author-avatar {
  position: relative;
  width: 60px;
  height: 60px;
  margin: 0 auto 1rem;
}

.avatar-circle {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: #f0f0f0;
  border: 2px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-placeholder {
  color: #999;
  font-size: 24px;
}

.avatar-status {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #42b983;
  border: 2px solid white;
}

.author-name {
  margin: 0 0 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #333;
}

.author-title {
  margin: 0;
  font-size: 0.75rem;
  color: #888;
}

/* 主题标签卡片 */
.topics-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
}

.topics-title {
  margin: 0 0 1rem;
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.topics-title::before {
  content: '📁';
  font-size: 0.875rem;
}

.topics-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.topic-tag {
  background-color: #f5f5f5;
  color: #666;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.topic-tag:hover {
  background-color: #e0e0e0;
  color: #333;
}

/* 热门文章卡片 */
.popular-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
}

.popular-title {
  margin: 0 0 1rem;
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.popular-title::before {
  content: '🔥';
  font-size: 0.875rem;
}

.popular-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.popular-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.popular-rank {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #f0f0f0;
  color: #888;
  font-size: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.popular-item:first-child .popular-rank {
  background-color: #42b983;
  color: white;
}

.popular-content {
  flex: 1;
}

.popular-content h5 {
  margin: 0 0 0.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #333;
}

.popular-views {
  font-size: 0.75rem;
  color: #888;
}

/* 发布按钮 */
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

/* 响应式调整 */
@media (max-width: 1024px) {
  .content-wrapper {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .author-card,
  .topics-card,
  .popular-card {
    flex: 1;
    min-width: 250px;
  }
}

@media (max-width: 768px) {
  .sidebar {
    flex-direction: column;
  }
  
  .author-card,
  .topics-card,
  .popular-card {
    width: 100%;
  }
}
</style>