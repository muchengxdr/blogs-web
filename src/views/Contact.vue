<template>
  <div class="contact">
    <div class="container">
      <el-page-header :title="'联系我'" class="page-header" />
      <el-card class="contact-content" shadow="hover">
        <el-row :gutter="20">
          <el-col :xs="24" :md="12">
            <div class="contact-form">
              <h2>发送消息</h2>
              <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
                <el-form-item label="姓名" prop="name">
                  <el-input v-model="form.name" placeholder="请输入您的姓名" />
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                  <el-input v-model="form.email" type="email" placeholder="请输入您的邮箱" />
                </el-form-item>
                <el-form-item label="主题" prop="subject">
                  <el-input v-model="form.subject" placeholder="请输入消息主题" />
                </el-form-item>
                <el-form-item label="消息" prop="message">
                  <el-input v-model="form.message" type="textarea" :rows="5" placeholder="请输入您的消息" />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="submitForm">发送消息</el-button>
                </el-form-item>
              </el-form>
            </div>
          </el-col>
          <el-col :xs="24" :md="12">
            <div class="contact-info">
              <h2>联系方式</h2>
              <el-card v-for="(item, index) in contactItems" :key="index" shadow="hover" style="margin-bottom: 1rem;">
                <template #header>
                  <div class="info-header">
                    <h3>{{ item.title }}</h3>
                  </div>
                </template>
                <p v-if="!item.link">{{ item.content }}</p>
                <el-link v-else :href="item.link" target="_blank">{{ item.content }}</el-link>
              </el-card>
            </div>
          </el-col>
        </el-row>
      </el-card>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Contact',
  data() {
    return {
      form: {
        name: '',
        email: '',
        subject: '',
        message: ''
      },
      rules: {
        name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
        ],
        subject: [{ required: true, message: '请输入主题', trigger: 'blur' }],
        message: [{ required: true, message: '请输入消息', trigger: 'blur' }]
      },
      contactItems: [
        {
          title: '邮箱',
          content: 'example@example.com',
          link: ''
        },
        {
          title: 'GitHub',
          content: 'github.com/example',
          link: 'https://github.com/example'
        },
        {
          title: '微博',
          content: 'weibo.com/example',
          link: 'https://weibo.com/example'
        },
        {
          title: '微信公众号',
          content: '我的前端博客',
          link: ''
        }
      ]
    }
  },
  methods: {
    submitForm() {
      this.$refs.formRef.validate((valid) => {
        if (valid) {
          // 这里可以添加表单提交逻辑
          this.$message.success('消息发送成功！');
          // 重置表单
          this.$refs.formRef.resetFields();
        } else {
          this.$message.error('请填写所有必填字段');
          return false;
        }
      });
    }
  }
}
</script>

<style scoped>
.contact {
  padding: 2rem 0;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-header {
  margin-bottom: 2rem;
}

.contact-content {
  margin-bottom: 2rem;
}

.contact-form h2,
.contact-info h2 {
  color: #333;
  margin-top: 0;
  margin-bottom: 1.5rem;
}

.info-header h3 {
  margin: 0;
  color: #555;
  font-size: 1.1rem;
}
</style>