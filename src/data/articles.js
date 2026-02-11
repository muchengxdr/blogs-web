export const articles = [
  {
    id: 1,
    title: 'Vue 3 新特性详解',
    excerpt: 'Vue 3 带来了许多令人兴奋的新特性，包括组合式 API、Teleport、Suspense 等。本文将详细介绍这些新特性的使用方法和优势。',
    content: '<h2>Vue 3 新特性详解</h2><p>Vue 3 是 Vue.js 框架的最新主要版本，带来了许多令人兴奋的新特性和改进。</p><h3>1. 组合式 API</h3><p>组合式 API 是 Vue 3 中最重要的新特性之一，它允许开发者按照逻辑功能组织代码，而不是按照生命周期钩子。</p><h3>2. Teleport</h3><p>Teleport 允许开发者将组件的内容渲染到 DOM 树中的任何位置，这对于模态框、通知等组件非常有用。</p><h3>3. Suspense</h3><p>Suspense 允许开发者在组件异步加载时显示一个加载状态，提供更好的用户体验。</p><h3>4. 性能改进</h3><p>Vue 3 在渲染性能、内存使用等方面都有显著的改进，使其在大型应用中表现更加出色。</p>',
    date: '2026-01-15',
    category: '前端开发',
    author: '张三',
    views: 1234,
    comments: 23,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Vue%203%20logo%20with%20modern%20web%20development%20background&image_size=square'
  },
  {
    id: 2,
    title: 'JavaScript 异步编程最佳实践',
    excerpt: '异步编程是 JavaScript 开发中的重要部分，本文将介绍一些异步编程的最佳实践，包括 Promise、async/await、事件循环等。',
    content: '<h2>JavaScript 异步编程最佳实践</h2><p>JavaScript 是一门单线程语言，但通过异步编程，我们可以实现非阻塞的操作。</p><h3>1. 使用 Promise 代替回调函数</h3><p>Promise 提供了更优雅的方式来处理异步操作，避免了回调地狱。</p><h3>2. 利用 async/await 简化异步代码</h3><p>async/await 是基于 Promise 的语法糖，使异步代码看起来更像同步代码，提高了代码的可读性和可维护性。</p><h3>3. 理解事件循环</h3><p>事件循环是 JavaScript 异步编程的核心概念，理解它对于编写高效的异步代码至关重要。</p><h3>4. 避免过度使用异步操作</h3><p>虽然异步编程很强大，但过度使用会导致代码复杂难以维护，应该根据实际情况选择合适的编程方式。</p>',
    date: '2026-01-12',
    category: 'JavaScript',
    author: '李四',
    views: 892,
    comments: 15,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=JavaScript%20async%20programming%20concept%20with%20promises%20and%20async%20await&image_size=square'
  },
  {
    id: 3,
    title: 'CSS Grid 布局完全指南',
    excerpt: 'CSS Grid 是一种强大的二维布局系统，本文将详细介绍 CSS Grid 的各种属性和用法，帮助你掌握这一现代布局技术。',
    content: '<h2>CSS Grid 布局完全指南</h2><p>CSS Grid 是 CSS 中最强大的布局系统之一，它允许开发者创建复杂的二维布局。</p><h3>1. 基本概念</h3><p>CSS Grid 由容器和项目组成，通过定义网格线、网格轨道和网格区域来控制布局。</p><h3>2. 主要属性</h3><p>grid-template-columns、grid-template-rows、grid-gap、grid-area 等属性是 CSS Grid 布局的核心。</p><h3>3. 响应式设计</h3><p>CSS Grid 与媒体查询结合使用，可以创建灵活的响应式布局，适应不同屏幕尺寸。</p><h3>4. 最佳实践</h3><p>了解一些 CSS Grid 布局的最佳实践，可以帮助你编写更高效、更可维护的布局代码。</p>',
    date: '2026-01-10',
    category: 'CSS',
    author: '王五',
    views: 1567,
    comments: 31,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=CSS%20Grid%20layout%20visualization%20with%20grid%20lines%20and%20boxes&image_size=square'
  },
  {
    id: 4,
    title: 'React vs Vue：如何选择前端框架',
    excerpt: 'React 和 Vue 是目前最流行的两个前端框架，本文将从多个角度比较这两个框架，帮助你根据项目需求做出选择。',
    content: '<h2>React vs Vue：如何选择前端框架</h2><p>React 和 Vue 是目前前端开发中最流行的两个框架，它们各有优缺点，适合不同的项目场景。</p><h3>1. 学习曲线</h3><p>Vue 的学习曲线相对较平缓，适合初学者；React 则需要掌握更多的概念和工具。</p><h3>2. 生态系统</h3><p>React 拥有更庞大的生态系统和社区支持，而 Vue 的生态系统则更加精简和一致。</p><h3>3. 性能表现</h3><p>两个框架的性能都非常出色，但在不同的场景下表现略有差异。</p><h3>4. 项目规模</h3><p>React 更适合大型复杂项目，而 Vue 则在中小型项目中表现更加高效。</p><h3>5. 团队偏好</h3><p>最终的选择往往也取决于团队成员的技术背景和偏好。</p>',
    date: '2026-01-08',
    category: '前端框架',
    author: '赵六',
    views: 2109,
    comments: 45,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20vs%20Vue%20comparison%20with%20logos%20and%20features&image_size=square'
  },
  {
    id: 5,
    title: '前端性能优化的 10 个实用技巧',
    excerpt: '前端性能优化是提高用户体验的重要手段，本文将介绍 10 个实用的前端性能优化技巧，包括代码分割、图片优化、缓存策略等。',
    content: '<h2>前端性能优化的 10 个实用技巧</h2><p>良好的前端性能是提供优质用户体验的关键，以下是一些实用的性能优化技巧。</p><h3>1. 代码分割</h3><p>将代码分割成多个小块，按需加载，可以减少初始加载时间。</p><h3>2. 图片优化</h3><p>使用适当尺寸的图片、压缩图片、使用 WebP 格式等，可以显著减少图片加载时间。</p><h3>3. 缓存策略</h3><p>合理使用浏览器缓存、CDN 缓存等，可以减少重复请求，提高加载速度。</p><h3>4. 减少 HTTP 请求</h3><p>合并 CSS 和 JavaScript 文件、使用 CSS Sprites 等，可以减少 HTTP 请求数量。</p><h3>5. 延迟加载</h3><p>对非关键资源进行延迟加载，优先加载可见区域的内容。</p><h3>6. 优化 CSS 和 JavaScript</h3><p>精简 CSS 和 JavaScript 代码，移除不必要的空格和注释。</p><h3>7. 使用 CDN</h3><p>使用 CDN 可以将资源分发到离用户更近的服务器，提高加载速度。</p><h3>8. 避免重排和重绘</h3><p>优化 DOM 操作，避免频繁的重排和重绘。</p><h3>9. 使用 Web Workers</h3><p>将耗时的计算任务放在 Web Workers 中执行，避免阻塞主线程。</p><h3>10. 监控和分析</h3><p>使用性能监控工具，分析性能瓶颈，持续优化。</p>',
    date: '2026-01-05',
    category: '性能优化',
    author: '孙七',
    views: 1789,
    comments: 38,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Frontend%20performance%20optimization%20visualization%20with%20speed%20metrics&image_size=square'
  }
];

export function getArticleById(id) {
  return articles.find(article => article.id === parseInt(id));
}
