<template>
  <el-card class="article-card" shadow="hover" :body-style="{ padding: '1.5rem' }">
    <div class="article-content" :class="{ 'no-image': !article.image || imageLoading || imageError }">
      <div class="article-image" v-if="article.image && !imageLoading && !imageError">
        <img 
          :src="article.image" 
          :alt="article.title"
          @load="imageLoading = false"
          @error="imageError = true"
        >
      </div>
      <div class="article-info">
        <div class="article-meta">
          <el-tag type="success" size="small">{{ article.category }}</el-tag>
          <span class="article-date">{{ article.date }}</span>
        </div>
        <h3 class="article-title">
          <router-link :to="'/article/' + article.id">{{ article.title }}</router-link>
        </h3>
        <p class="article-excerpt">{{ article.excerpt }}</p>
        <div class="article-footer">
          <div class="article-author">By {{ article.author }}</div>
          <el-button type="primary" size="small" :plain="true">
            <router-link :to="'/article/' + article.id">阅读文章 →</router-link>
          </el-button>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
export default {
  props: {
    article: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      imageLoading: true,
      imageError: false
    }
  }
}
</script>

<style scoped>
.article-card {
  margin-bottom: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.article-card:hover {
  transform: translateY(-2px);
}

.article-content {
  display: flex;
  gap: 1.5rem;
}

.article-content.no-image {
  display: block;
}

.article-image {
  width: 200px;
  height: 150px;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;
}

.article-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.75rem;
  color: #888;
  margin-bottom: 0.5rem;
}

.article-date {
  color: #888;
  font-size: 0.75rem;
}

.article-title {
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.article-title a {
  color: #333;
  text-decoration: none;
  transition: color 0.3s ease;
}

.article-title a:hover {
  color: #42b983;
}

.article-excerpt {
  color: #666;
  line-height: 1.6;
  margin-bottom: auto;
  font-size: 0.875rem;
}

.article-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
}

.article-author {
  font-size: 0.75rem;
  color: #888;
}

.el-button a {
  color: inherit;
  text-decoration: none;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .article-content {
    flex-direction: column;
  }
  
  .article-image {
    width: 100%;
    height: 200px;
  }
}
</style>