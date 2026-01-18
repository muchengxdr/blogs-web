<template>
  <div class="publish">
    <div class="container">
      <h1 class="page-title">发布文章</h1>
      <div class="publish-content">
        <form @submit.prevent="submitArticle">
          <div class="form-group">
            <label for="title">文章标题</label>
            <input type="text" id="title" v-model="form.title" required placeholder="请输入文章标题">
          </div>
          <div class="form-group">
            <label for="category">文章分类</label>
            <input type="text" id="category" v-model="form.category" required placeholder="请输入文章分类">
          </div>
          <div class="form-group">
            <label for="excerpt">文章摘要</label>
            <textarea id="excerpt" v-model="form.excerpt" rows="3" required placeholder="请输入文章摘要"></textarea>
          </div>
          <div class="form-group">
            <label for="content">文章内容</label>
            <textarea id="content" v-model="form.content" rows="10" required placeholder="请输入文章内容"></textarea>
          </div>
          <button type="submit" class="publish-btn">发布文章</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Publish',
  data() {
    return {
      form: {
        title: '',
        category: '',
        excerpt: '',
        content: ''
      }
    }
  },
  methods: {
    submitArticle() {
      // 这里可以添加文章发布逻辑
      alert('文章发布成功！');
      // 重置表单
      this.form = {
        title: '',
        category: '',
        excerpt: '',
        content: ''
      };
    }
  }
}
</script>

<style scoped>
.publish {
  padding: 2rem 0;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-title {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 2rem;
  text-align: center;
}

.publish-content {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #555;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #4CAF50;
}

.publish-btn {
  background-color: #4CAF50;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.publish-btn:hover {
  background-color: #388E3C;
}
</style>