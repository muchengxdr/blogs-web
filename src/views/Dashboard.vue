<template>
  <el-container class="dashboard-container">
    <!-- 顶部导航栏 -->
    <el-header class="dashboard-header">
      <div class="dashboard-header-left">
          <div class="dashboard-icon">
            <span class="material-symbols-outlined">dashboard</span>
          </div>
          <h1>博客管理</h1>
        </div>
      <div class="dashboard-header-right">
        <div class="dashboard-header-actions">
          <el-button class="action-btn" circle>
            <span class="material-symbols-outlined">notifications</span>
          </el-button>
          <el-button class="action-btn" circle>
            <span class="material-symbols-outlined">settings</span>
          </el-button>
        </div>
        <div class="avatar" style="width: 40px; height: 40px; border-radius: 50%; overflow: hidden;">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIOW2F60A62NbC0mx42D-DKdGDyMVvlCjuE5TRS-MLdIfOcHGHHLg88tfZfHfsvYBG3twIo-EK9pBPcclzECBd1QM4YyLca0Qi4-9BmeSuOgdhNcblu0YKFIeOKx1WCMn-hsjzKwniDBbu08sdDi3PQ0vNwqmkTu58Vxzg5jxNgpfzgQPj6sLNxAXgXhd0MaHOKf3_YJWBeCdTFtp2T_qYem2kBtLk5XQa45oDfNtvXB5aRipJIUKhOA8viJ9Fm81lUhXblvrUYaKD" 
            alt="Avatar" 
            style="width: 100%; height: 100%; object-fit: cover;"
          />
        </div>
      </div>
    </el-header>

    <div class="dashboard-body">
      <!-- 左侧导航菜单 -->
      <el-aside class="sidebar">
        <el-menu 
          :default-active="activeMenu" 
          class="sidebar-menu"
          @select="(index) => activeMenu = index"
        >
          <el-menu-item index="posts">
            <span class="material-symbols-outlined">article</span>
            <span>我的文章</span>
          </el-menu-item>
          <el-menu-item index="favorites">
            <span class="material-symbols-outlined">favorite</span>
            <span>我的收藏</span>
          </el-menu-item>
          <el-menu-item index="settings">
            <span class="material-symbols-outlined">settings</span>
            <span>设置</span>
          </el-menu-item>
          <el-menu-item index="security">
            <span class="material-symbols-outlined">verified_user</span>
            <span>账号安全</span>
          </el-menu-item>
        </el-menu>
        
        
      </el-aside>

      <!-- 右侧主要内容 -->
      <el-main class="main-content">
        <!-- 内容容器，宽度1000px -->
        <div class="content-container">
          <!-- 个人资料头部区域 -->
          <div class="profile-card">
            <!-- 封面图片 -->
            <div class="cover-image" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCkVXqBhQ0znqI6Tjx_q3Bi2Bn1VNrgd5D818G-MREP7kePUhqr_edSvnh-U7uDlWtx1AOgWhF-tlyezR9R2jwfgpDbZ9XikpSPgSBRH6W6BqwIGovOqbwdm81y3otM29UFFnQW3vrFkYjPb9P3m7IAw-TTRqenlU3StLPKmf2BtOfLSw1UtMXKX2P5MgKhS6Zd6pr7O-YEN43nLm_OkCJwpmgvXdJU5KXpVvF88gCkJsuQQMSsZd0QIa6wqKauU1nhoIU92yAXYlfj");'></div>
            
            <!-- 个人资料信息 -->
            <div class="profile-info">
              <!-- 头像 -->
              <div class="profile-avatar" style="width: 80px; height: 80px; border-radius: 50%; overflow: hidden;">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTHEQEfgXHMR1dJG3ueXP7jng3p5Cxgk-frD7_7qRp1LKpKON5Rd9e3sO_tNc2zAgJ48CmdAjLsGqyjEYu1zTPmaiU36GFb2LwQWCMRqYqPBRRhJNt6u0RFzExhYB6PKZNkLrsCkvQ3ehIfYQ2YJ3aKTOBBQJ63xS8BkQL7BiyW3r90E76oWXj_GHxV4GYToQh4QQTDh4QbmQ-d2EKjkv82iADWezryfIYnS5t9Aph1c61777g62Eav0RW1CH-LY2F-G-p-YQ-QKY9" 
                  alt="Profile Avatar" 
                  style="width: 100%; height: 100%; object-fit: cover;"
                />
              </div>
              
              <!-- 个人资料详情 -->
              <div class="profile-details">
                <h2 class="profile-name">朱利安·索恩</h2>
                <p class="profile-bio">专注于科技、设计和慢生活的写作。</p>
                <div class="profile-badges">
                  <span class="pro-badge">专业作者</span>
                  <span class="member-since">2023年加入</span>
                </div>
              </div>
              
              <!-- 统计数据 -->
              <div class="profile-stats">
                <div class="stat-card">
                  <div class="stat-number">1,204</div>
                  <div class="stat-label">关注者</div>
                </div>
                <div class="stat-card">
                  <div class="stat-number">8,530</div>
                  <div class="stat-label">总获赞</div>
                </div>
                <div class="stat-card">
                  <div class="stat-number">42</div>
                  <div class="stat-label">总文章</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 页面标题 -->
          <div class="page-header">
            <h2 class="page-title">已发布文章</h2>
            <el-button class="create-post-btn" @click="createNewPost">
          <span class="material-symbols-outlined">add</span>
          创建新文章
        </el-button>
          </div>

          <!-- 文章列表 -->
          <el-card class="articles-card" :body-style="{ padding: '0', margin: '0' }">
            <div class="table-container">
              <el-table 
                :data="articles" 
                class="article-table" 
                style="width: 100%"
                :header-cell-style="headerCellStyle"
              >
                <el-table-column prop="title" label="文章标题" min-width="300">
                  <template #default="scope">
                    <div class="article-title">
                      <p class="title-text">{{ scope.row.title }}</p>
                      <p class="title-date">{{ scope.row.date }}</p>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column prop="category" label="分类" min-width="120">
                  <template #default="scope">
                    <el-tag :type="getCategoryType(scope.row.category)">
                      {{ scope.row.category }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="status" label="状态" min-width="100">
                  <template #default="scope">
                    <el-tag :type="getStatusType(scope.row.status)">
                      {{ scope.row.status }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column label="操作" min-width="150">
                  <template #default="scope">
                    <div class="article-actions">
                      <el-button 
                        class="action-btn" 
                        :disabled="scope.row.status === 'Draft'"
                        circle
                        size="small"
                      >
                        <span class="material-symbols-outlined">analytics</span>
                      </el-button>
                      <el-button class="action-btn" circle size="small">
                        <span class="material-symbols-outlined">edit</span>
                      </el-button>
                      <el-button class="action-btn delete-btn" circle size="small">
                        <span class="material-symbols-outlined">delete</span>
                      </el-button>
                    </div>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-card>
        </div>
      </el-main>
    </div>
  </el-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElHeader, ElAside, ElMain, ElContainer, ElMenu, ElMenuItem, ElCard, ElButton, ElTable, ElTableColumn, ElTag } from 'element-plus'
import 'element-plus/dist/index.css'

// 激活的菜单
const activeMenu = ref('posts')
const router = useRouter()

// 表格标题行样式
const headerCellStyle = {
  backgroundColor: '#e0e0e0',
  paddingTop: '1rem',
  paddingBottom: '1rem',
  paddingLeft: '0',
  paddingRight: '0',
  fontWeight: '600',
  color: '#727579',
  fontSize: '0.875rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  verticalAlign: 'top'
}

// 文章数据
const articles = ref([
  {
    title: 'Vue 3 Composition API 的未来',
    date: '发布于 2023年10月24日',
    category: '开发',
    status: '已发布'
  },
  {
    title: '极简设计原则',
    date: '发布于 2023年9月12日',
    category: '设计',
    status: '已发布'
  },
  {
    title: '快节奏城市中的慢生活 10 个技巧',
    date: '草稿 • 2天前编辑',
    category: '生活方式',
    status: '草稿'
  },
  {
    title: '理解 CSS Grid',
    date: '发布于 2023年8月5日',
    category: '开发',
    status: '已发布'
  }
])

// 获取分类对应的标签类型
const getCategoryType = (category) => {
  const typeMap = {
    '开发': 'primary',
    '设计': 'warning',
    '生活方式': 'success'
  }
  return typeMap[category] || 'info'
}

// 获取状态对应的标签类型
const getStatusType = (status) => {
  return status === '已发布' ? 'success' : 'info'
}

// 创建新文章
const createNewPost = () => {
  router.push('/publish')
}
</script>

<style scoped>
/* 引入 Google Fonts 和 Material Symbols */
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Noto+Sans:wght@400;500;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

/* 全局变量 */
:root {
  --primary: #6a7d90;
  --background-light: #f7f7f7;
  --background-dark: #17191b;
  --border-light: #e5e7eb;
  --border-dark: #2e3135;
  --text-dark: #141415;
  --text-light: #f2f2f3;
  --text-muted-light: #727579;
  --text-muted-dark: #9ca3af;
  --white: #ffffff;
  --card-bg-light: #ffffff;
  --card-bg-dark: #1e2023;
  --sidebar-bg-light: #ffffff;
  --sidebar-bg-dark: #1e2023;
}

/* 基础样式 - 确保重置所有可能的边距 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
}

.dashboard-container {
  min-height: 100vh;
  background-color: var(--background-light);
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  font-family: 'Newsreader', serif;
  color: var(--text-dark);
  width: 100%;
  position: relative;
}



/* 顶部导航栏样式 */
.dashboard-header {
  background-color: #ffffff;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  height: 60px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.dashboard-header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.dashboard-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(106, 125, 144, 0.1);
  border-radius: 8px;
  color: var(--primary);
}

.dashboard-header-left h1 {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 0;
  line-height: 1.2;
  letter-spacing: -0.015em;
}

.dashboard-header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.dashboard-header-actions {
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.action-btn:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.delete-btn {
  color: #ff4d4f;
}

/* 仪表板主体 */
.dashboard-body {
  display: flex;
  flex: 1;
  margin-top: 60px; /* 为固定的顶部导航栏留出空间 */
}

/* 左侧导航菜单 */
.sidebar {
  width: 300px;
  background-color: var(--sidebar-bg-light);
  border-right: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  position: fixed;
  top: 60px; /* 位于顶部导航栏下方 */
  left: 0;
  bottom: 0;
  z-index: 900;
  overflow: hidden;
}

/* Element Plus 菜单样式调整 */
.sidebar-menu {
  flex: 1;
  border-right: none;
}

.sidebar-menu .el-menu-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  height: auto;
  line-height: normal;
  margin: 0;
  border-right: 3px solid transparent;
}

.sidebar-menu .el-menu-item:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.sidebar-menu .el-menu-item.is-active {
  background-color: rgba(106, 125, 144, 0.1);
  border-right-color: var(--primary);
  color: var(--primary);
}

.sidebar-menu .el-menu-item span.material-symbols-outlined {
  font-size: 18px;
}

/* 移除旧的菜单样式，使用Element Plus样式 */

.sidebar-footer {
  padding: 1rem;
  border-top: 1px solid var(--border-light);
}

.storage-card {
  background-color: var(--white);
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.storage-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.progress-fill {
  height: 100%;
  background-color: var(--primary);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.storage-value {
  font-size: 0.75rem;
  font-weight: 500;
  text-align: right;
  color: var(--text-muted-light);
}

/* 右侧主要内容 */
.main-content {
  flex: 1;
  background-color: var(--background-light);
  padding: 2rem;
  display: flex;
  justify-content: center;
  margin-left: 300px; /* 为固定的左侧导航栏留出空间 */
  min-height: calc(100vh - 60px); /* 确保内容区域高度足够 */
}

/* 内容容器，宽度1000px */
.content-container {
  width: 1000px;
}

/* 个人资料卡片 */
.profile-card {
  margin-bottom: 2rem;
  background-color: var(--white);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.cover-image {
  height: 150px;
  width: 100%;
  background-size: cover;
  background-position: center;
  position: relative;
  background-color: #e0e0e0;
}

.cover-image::after {
  content: '';
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.2);
}

.profile-info {
  padding: 3rem 1.5rem 1.5rem;
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
}

.profile-avatar {
  position: absolute;
  top: -40px;
  left: 1.5rem;
  border: 4px solid var(--white);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.profile-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
  min-width: 300px;
}

.profile-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 0;
  line-height: 1.2;
}

.profile-bio {
  color: var(--text-muted-light);
  margin: 0;
  font-size: 1rem;
  line-height: 1.4;
}

.profile-badges {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.pro-badge {
  background-color: rgba(106, 125, 144, 0.1);
  color: var(--primary);
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 500;
}

.member-since {
  color: var(--text-muted-light);
  font-size: 0.875rem;
}

.profile-stats {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-top: 2.5rem;
}

.stat-card {
  min-width: 100px;
  background-color: #e0e0e0;
  border-radius: 8px;
  text-align: center;
  padding: 0.75rem;
}

.stat-number {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 0;
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-muted-light);
  margin: 0;
  text-transform: capitalize;
}

/* 页面标题 */
.page-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-top: 0.5rem;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 0;
  line-height: 1.2;
}

.create-post-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--primary);
  color: var(--white);
  border: none;
  border-radius: 4px;
  padding: 0.75rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.create-post-btn:hover {
  background-color: #5a6b7d;
}

/* 文章卡片 */
.articles-card {
  background-color: #f9f9f9;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
  width: 100%;
}

/* 表格容器样式 */
.table-container {
  width: 100%;
  overflow-x: auto;
  margin: 0;
  padding: 0;
}

/* 文章表格 - Element Plus 样式调整 */
.article-table {
  width: 100% !important;
  min-width: 100% !important;
}

/* 确保表格容器完全撑满 */
.article-table .el-table__inner-wrapper,
.article-table .el-table__body-wrapper,
.article-table .el-table__header-wrapper {
  width: 100% !important;
}

/* 重置表格布局，防止文本垂直排列 */
.article-table .el-table__cell {
  display: table-cell !important;
  vertical-align: top !important;
  padding: 1rem !important;
  white-space: normal !important;
  word-break: break-word !important;
}

/* 调整操作按钮容器 */
.article-actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

/* 调整图标按钮大小 */
.action-btn {
  width: 32px !important;
  height: 32px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

/* 设置列表的背景比其他内容深 */
.articles-card {
  background-color: #f9f9f9;
}

/* 行悬停效果 */
.article-table .el-table__row:hover {
  background-color: rgba(0, 0, 0, 0.02);
}

/* 文章标题 */
.article-title {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  white-space: normal;
}

.title-text {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 0;
  line-height: 1.2;
  transition: color 0.3s ease;
}

.article-item:hover .title-text {
  color: var(--primary);
}

.title-date {
  font-size: 0.875rem;
  color: var(--text-muted-light);
  margin: 0;
}

/* 分类标签 */
.category-tag {
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 500;
}

.category-development {
  background-color: rgba(24, 144, 255, 0.1);
  color: #1890ff;
}

.category-design {
  background-color: rgba(250, 173, 20, 0.1);
  color: #faad14;
}

.category-lifestyle {
  background-color: rgba(82, 196, 26, 0.1);
  color: #52c41a;
}

.category-default {
  background-color: rgba(145, 158, 171, 0.1);
  color: #919eab;
}

/* 状态标签 */
.status-tag {
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 500;
}

.status-tag.published {
  background-color: rgba(82, 196, 26, 0.1);
  color: #52c41a;
}

.status-tag.draft {
  background-color: rgba(145, 158, 171, 0.1);
  color: #919eab;
}

/* 文章操作 */
.article-actions {
  display: flex;
  gap: 0.5rem;
}



/* 响应式设计 */
@media (max-width: 1024px) {
  .dashboard-header {
    padding: 0 1.5rem;
  }

  .main-content {
    padding: 1.5rem;
  }

  .profile-info {
    flex-direction: column;
    align-items: flex-start;
  }

  .profile-stats {
    width: 100%;
    justify-content: flex-start;
    overflow-x: auto;
    padding-bottom: 0.5rem;
  }
}

@media (max-width: 768px) {
  .sidebar {
    width: 180px;
  }

  .dashboard-header {
    padding: 0 1rem;
  }

  .main-content {
    padding: 1rem;
  }

  .dashboard-header-left h1 {
    font-size: 1rem;
  }

  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
  

  .create-post-btn {
    width: 100%;
    justify-content: center;
  }

  .pagination-container {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .sidebar {
    display: none;
  }
}
</style>