<template>
  <div class="about">
    <div class="container">
      <h1 class="page-title">关于我</h1>
      <div class="about-content">
        <div class="about-text">
          <h2>欢迎来到我的博客</h2>
          <p>我是一名热爱前端开发的工程师，专注于 Vue.js、React 和现代前端技术。</p>
          <p>这个博客是我分享技术经验、学习心得和生活感悟的地方。我希望通过分享自己的知识和经验，帮助更多的开发者成长。</p>
          <h3>技术栈</h3>
          <ul class="tech-stack">
            <li>Vue.js</li>
            <li>React</li>
            <li>JavaScript/TypeScript</li>
            <li>HTML5/CSS3</li>
            <li>Node.js</li>
            <li>Git</li>
          </ul>
          <h3>联系方式</h3>
          <p>如果您有任何问题或建议，欢迎通过以下方式联系我：</p>
          <ul class="contact-info">
            <li>Email: example@example.com</li>
            <li>GitHub: github.com/example</li>
            <li>微博: weibo.com/example</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about {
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

.about-content {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 2rem;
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
  list-style: none;
  padding: 0;
  margin-bottom: 1.5rem;
}

.tech-stack li {
  background-color: #4CAF50;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
}

.contact-info {
  list-style: none;
  padding: 0;
}

.contact-info li {
  color: #666;
  margin-bottom: 0.5rem;
}
</style>