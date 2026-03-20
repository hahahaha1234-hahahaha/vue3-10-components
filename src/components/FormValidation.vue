<template>
  <div class="form-validation-demo">
    <h2>表单验证组件</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label>用户名：</label>
        <input v-model="form.username" @input="validateUsername" />
        <span class="error" v-if="errors.username">{{ errors.username }}</span>
        <span class="hint">4-16位字母、数字、下划线</span>
      </div>

      <div class="form-group">
        <label>密码：</label>
        <input type="password" v-model="form.password" @input="validatePassword" />
        <span class="error" v-if="errors.password">{{ errors.password }}</span>
        <span class="hint">至少8位，包含字母和数字</span>
      </div>

      <div class="form-group">
        <label>确认密码：</label>
        <input type="password" v-model="form.confirmPassword" @input="validateConfirm" />
        <span class="error" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</span>
      </div>

      <button type="submit" :disabled="!isValid">提交</button>
    </form>

    <div v-if="submitted" class="success">表单提交成功！</div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const form = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

const submitted = ref(false)

// 验证规则
const validateUsername = () => {
  const regex = /^[a-zA-Z0-9_]{4,16}$/
  if (!form.username) errors.username = '用户名不能为空'
  else if (!regex.test(form.username)) errors.username = '4-16位字母、数字或下划线'
  else errors.username = ''
}

const validatePassword = () => {
  const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
  if (!form.password) errors.password = '密码不能为空'
  else if (!regex.test(form.password)) errors.password = '至少8位，包含字母和数字'
  else errors.password = ''
  // 如果确认密码已填写，同时验证确认密码
  if (form.confirmPassword) validateConfirm()
}

const validateConfirm = () => {
  if (!form.confirmPassword) errors.confirmPassword = '请再次输入密码'
  else if (form.confirmPassword !== form.password) errors.confirmPassword = '两次密码不一致'
  else errors.confirmPassword = ''
}

// 计算属性：整体是否有效
const isValid = computed(() => {
  return !errors.username && !errors.password && !errors.confirmPassword &&
         form.username && form.password && form.confirmPassword
})

const handleSubmit = () => {
  if (isValid.value) {
    submitted.value = true
    setTimeout(() => (submitted.value = false), 3000)
  }
}
</script>

<style scoped>
.form-validation-demo {
  max-width: 500px;
  margin: 0 auto;
}
.form-group {
  margin-bottom: 16px;
}
label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
}
input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
.error {
  color: #e74c3c;
  font-size: 0.85rem;
  display: block;
  margin-top: 4px;
}
.hint {
  color: #7f8c8d;
  font-size: 0.8rem;
  display: block;
  margin-top: 4px;
}
button {
  padding: 10px 20px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:disabled {
  background: #b0bec5;
  cursor: not-allowed;
}
.success {
  margin-top: 20px;
  padding: 10px;
  background: #d4edda;
  color: #155724;
  border-radius: 4px;
  text-align: center;
}
</style>