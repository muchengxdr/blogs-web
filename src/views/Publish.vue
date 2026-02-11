<template>
  <div class="publish">
    <!-- 顶部导航栏 -->
    <div class="publish-header">
      <div class="header-left">
        <span class="header-title">文章</span>
        <span class="header-subtitle">撰写新文章</span>
      </div>
      <div class="header-right">
        <span class="status-indicator">已保存</span>
        <button class="draft-btn">保存草稿</button>
        <button class="publish-btn" @click="submitArticle">发布</button>
      </div>
    </div>
    
    <!-- 文章编辑区域 -->
    <div class="publish-content">
      <!-- 文章标题 -->
      <input 
        type="text" 
        v-model="form.title" 
        class="title-input" 
        placeholder="输入文章标题..."
        required
      >
      
      <!-- 文章摘要 -->
      <div class="excerpt-section">
        <textarea 
          v-model="form.excerpt" 
          class="excerpt-input" 
          placeholder="为搜索引擎和预览写一个简短的摘要..."
          rows="3"
        ></textarea>
      </div>
      
      <!-- 编辑器容器（包含编辑器和状态栏） -->
      <div class="editor-container">
        <!-- WangEditor 富文本编辑器 -->
        <div ref="editorRef" class="wangeditor-container"></div>
        
        <!-- 编辑器状态栏 -->
        <div class="editor-status-bar">
          <div class="status-info">
            <span class="last-saved">● 最后保存: 12:01</span>
            <span class="word-count">254 字</span>
            <span class="char-count">1,890 字符</span>
          </div>
        </div>
      </div>
      
      <!-- 文章信息区域 -->
      <div class="article-info">
        
        <!-- 分类和标签 -->
        <div class="category-tags">
          <div class="info-card">
            <h3 class="card-title">分类</h3>
            <div class="category-selector">
              <div class="tags">
                <span 
                  v-for="(tag, index) in form.tags" 
                  :key="index" 
                  class="tag"
                  @click="removeTag(index)"
                >
                  {{ tag }}
                </span>
                <div v-if="showTagInput" class="tag-input-container">
                  <input 
                    type="text" 
                    v-model="newTag" 
                    class="tag-input"
                    placeholder="输入标签..."
                    @keyup.enter="addTag"
                    @blur="cancelAddTag"
                    ref="tagInput"
                  >
                </div>
                <button 
                  v-else 
                  class="add-tag-btn"
                  @click="showTagInput = true"
                >
                  + 新标签
                </button>
              </div>
            </div>
          </div>
          
          <!-- 封面图片 -->
          <div class="info-card">
            <h3 class="card-title">封面图片</h3>
            <div class="cover-upload">
              <el-upload
                class="upload-area"
                action="#"
                :auto-upload="false"
                :on-change="handleFileUpload"
                :on-drop="handleDragAndDrop"
                :accept="'.jpg,.jpeg,.png'"
                :show-file-list="false"
              >
                <div class="upload-content">
                  <div class="upload-icon">☁️</div>
                  <div class="upload-text">点击上传</div>
                  <div class="upload-hint">或拖放文件</div>
                </div>
              </el-upload>
              <div class="cover-info">
                <span class="size-hint">推荐尺寸: 1200×630px</span>
                <span class="format-hint">支持 JPG, PNG</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import WangEditor from 'wangeditor';

export default {
  name: 'Publish',
  data() {
    return {
      form: {
        title: '',
        content: '',
        category: '',
        excerpt: '',
        tags: ['Vue.js', 'Frontend'],
        coverImage: ''
      },
      editor: null,
      showTagInput: false,
      newTag: ''
    }
  },
  mounted() {
    // 初始化 WangEditor
    const editor = new WangEditor(this.$refs.editorRef);
    
    // 配置编辑器
    editor.config.onchange = (html) => {
      this.form.content = html;
    };
    
    // 配置上传图片（可选）
    editor.config.uploadImgShowBase64 = true;
    
    // 创建编辑器
    editor.create();
    
    // 保存编辑器实例
    this.editor = editor;
  },
  beforeUnmount() {
    // 销毁编辑器
    if (this.editor) {
      this.editor.destroy();
    }
  },
  methods: {
    submitArticle() {
      // 这里可以添加文章发布逻辑
      alert('文章发布成功！');
      // 重置表单
      this.form = {
        title: '',
        content: '',
        category: '',
        excerpt: '',
        tags: ['Vue.js', 'Frontend'],
        coverImage: ''
      };
      // 重置编辑器内容
      if (this.editor) {
        this.editor.txt.clear();
      }
    },
    
    // 移除标签
    removeTag(index) {
      this.form.tags.splice(index, 1);
    },
    
    // 添加标签
    addTag() {
      const tag = this.newTag.trim();
      if (tag && !this.form.tags.includes(tag)) {
        this.form.tags.push(tag);
        this.newTag = '';
        this.showTagInput = false;
      }
    },
    
    // 取消添加标签
    cancelAddTag() {
      this.newTag = '';
      this.showTagInput = false;
    },
    
    // 处理文件选择上传（Element Plus 格式）
    handleFileUpload(file) {
      if (file.raw) {
        this.processFile(file.raw);
      }
    },
    
    // 处理拖拽上传（Element Plus 格式）
    handleDragAndDrop(file) {
      if (file.raw) {
        this.processFile(file.raw);
      }
    },
    
    // 处理文件上传逻辑
    processFile(file) {
      // 检查文件类型
      if (!file.type.match('image/jpeg') && !file.type.match('image/png')) {
        alert('请上传 JPG 或 PNG 格式的图片！');
        return;
      }
      
      // 这里可以添加文件上传逻辑
      console.log('Selected file:', file);
      
      // 示例：将文件转换为 Base64 格式
      const reader = new FileReader();
      reader.onload = (e) => {
        this.form.coverImage = e.target.result;
        // 这里可以添加预览图片的逻辑
        alert('封面图片已选择');
      };
      reader.readAsDataURL(file);
    }
  }
}
</script>

<style scoped>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 主容器 */
.publish {
  min-height: 100vh;
  background-color: #1a1a1a;
  color: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 顶部导航栏 */
.publish-header {
  background-color: #2d2d2d;
  padding: 0.75rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #444;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-title {
  font-size: 1rem;
  color: #ccc;
}

.header-subtitle {
  font-size: 1rem;
  color: #999;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.status-indicator {
  font-size: 0.875rem;
  color: #888;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.draft-btn {
  background-color: transparent;
  color: #ccc;
  border: 1px solid #444;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.2s ease;
}

.draft-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.publish-btn {
  background-color: #0066ff;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  transition: background-color 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.publish-btn:hover {
  background-color: #0052cc;
}

/* 文章编辑区域 */
.publish-content {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

/* 文章标题输入框 */
.title-input {
  width: 100%;
  background-color: transparent;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 2rem;
  font-weight: 600;
  padding: 1rem 0;
  margin-bottom: 2rem;
  border-bottom: 1px solid #444;
}

.title-input::placeholder {
  color: #666;
}

/* 摘要部分 */
.excerpt-section {
  margin-bottom: 2rem;
}

.excerpt-input {
  width: 100%;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid #444;
  border-radius: 4px;
  color: #ffffff;
  padding: 1rem;
  font-size: 0.875rem;
  font-family: inherit;
  resize: vertical;
  min-height: 100px;
  line-height: 1.5;
  outline: none;
}

.excerpt-input::placeholder {
  color: #666;
}

.excerpt-input:focus {
  border-color: #0066ff;
}

/* 编辑器容器（包含编辑器和状态栏） */
.editor-container {
  margin-bottom: 2rem;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid #444;
}

/* WangEditor 容器 */
.wangeditor-container {
  width: 100%;
}

/* 编辑器状态栏 */
.editor-status-bar {
  background-color: #2d2d2d;
  border-top: 1px solid #444;
  padding: 0.5rem 1rem;
  overflow: hidden;
}

.status-info {
  display: flex;
  gap: 1.5rem;
  font-size: 0.75rem;
  color: #888;
  justify-content: flex-end;
}

.status-info span {
  display: flex;
  align-items: center;
}

/* 文章信息区域 */
.article-info {
  margin-top: 3rem;
}

/* 分类和标签 */
.category-tags {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
}

/* 信息卡片 */
.info-card {
  flex: 1;
  background-color: #2d2d2d;
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid #444;
}

.card-title {
  font-size: 1rem;
  font-weight: 600;
  color: #ccc;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.card-title::before {
  content: '📁';
  font-size: 0.875rem;
}

/* 分类选择器 */
.category-selector {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.category-dropdown {
  background-color: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border: 1px solid #444;
  padding: 0.75rem;
  border-radius: 4px;
  font-size: 0.875rem;
  outline: none;
  cursor: pointer;
}

.category-dropdown option {
  background-color: #2d2d2d;
  color: #ffffff;
}

/* 标签 */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.tag {
  background-color: rgba(0, 102, 255, 0.2);
  color: #0066ff;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tag:hover {
  background-color: rgba(0, 102, 255, 0.3);
}

.tag::after {
  content: '×';
  font-size: 0.875rem;
  opacity: 0.7;
}

.tag:hover::after {
  opacity: 1;
}

.tag-input-container {
  display: flex;
  align-items: center;
}

.tag-input {
  background-color: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border: 1px solid #444;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  outline: none;
  width: 120px;
  transition: all 0.2s ease;
}

.tag-input:focus {
  border-color: #0066ff;
  width: 150px;
}

.tag-input::placeholder {
  color: #666;
}

.add-tag-btn {
  background-color: transparent;
  color: #888;
  border: 1px dashed #444;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.add-tag-btn:hover {
  border-color: #666;
  color: #ccc;
}

/* 封面图片上传 */
.cover-upload {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.upload-area {
  background-color: rgba(255, 255, 255, 0.05);
  border: 2px dashed #444;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.upload-area:hover {
  border-color: #666;
  background-color: rgba(255, 255, 255, 0.1);
}

.upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.upload-icon {
  font-size: 2rem;
}

.upload-text {
  font-size: 1rem;
  color: #ccc;
}

.upload-hint {
  font-size: 0.875rem;
  color: #888;
}

.cover-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: #888;
}

/* Element Plus 上传组件样式覆盖 */
:deep(.el-upload-dragger) {
  background-color: transparent !important;
  border: none !important;
}

:deep(.el-upload) {
  width: 100% !important;
}

/* 摘要 */
.excerpt-input {
  width: 100%;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid #444;
  border-radius: 4px;
  color: #ffffff;
  padding: 1rem;
  font-size: 0.875rem;
  font-family: inherit;
  resize: vertical;
  min-height: 100px;
  line-height: 1.5;
  outline: none;
}

.excerpt-input::placeholder {
  color: #666;
}

.excerpt-input:focus {
  border-color: #0066ff;
}

/* 自定义 WangEditor 样式 */
:deep(.w-e-toolbar) {
  background-color: #2d2d2d !important;
  border: none !important;
  border-bottom: 1px solid #444 !important;
}

:deep(.w-e-menu) {
  color: #ccc !important;
}

:deep(.w-e-menu:hover) {
  background-color: rgba(255, 255, 255, 0.1) !important;
}

:deep(.w-e-menu-active) {
  background-color: rgba(0, 102, 255, 0.2) !important;
  color: #0066ff !important;
}

:deep(.w-e-text-container) {
  background-color: #2d2d2d !important;
  border: none !important;
  min-height: 500px !important;
}

:deep(.w-e-text-container p) {
  color: #ffffff !important;
}

:deep(.w-e-text-container h1),
:deep(.w-e-text-container h2),
:deep(.w-e-text-container h3) {
  color: #ffffff !important;
}

:deep(.w-e-text-container ul),
:deep(.w-e-text-container ol) {
  color: #ffffff !important;
}

:deep(.w-e-text-container a) {
  color: #0066ff !important;
}
</style>