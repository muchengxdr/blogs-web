<template>
  <div class="article-card">
    <div class="article-meta">
      <span class="article-date">{{ article.date }}</span>
      <span class="article-category">{{ article.category }}</span>
    </div>
    <h3 class="article-title">
      <router-link :to="'/article/' + article.id">{{ article.title }}</router-link>
    </h3>
    <p class="article-excerpt">{{ article.excerpt }}</p>
    <div class="article-footer">
      <router-link :to="'/article/' + article.id" class="read-more">阅读全文 →</router-link>
      <div class="article-stats">
        <span class="views">{{ article.views }} 阅读</span>
        <span class="comments">{{ article.comments }} 评论</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    article: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.article-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.article-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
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
  margin: 0 0 1rem 0;
  font-size: 1.5rem;
  color: #333;
}

.article-title a {
  color: #333;
  text-decoration: none;
  transition: color 0.3s ease;
}

.article-title a:hover {
  color: #4CAF50;
}

.article-excerpt {
  color: #666;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.article-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.read-more {
  color: #4CAF50;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.read-more:hover {
  color: #388E3C;
}

.article-stats {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: #666;
}
</style>