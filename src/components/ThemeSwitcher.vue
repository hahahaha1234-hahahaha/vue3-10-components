<template>
  <div class="theme-switcher-demo" :class="theme">
    <h2>主题切换组件</h2>
    <p>当前主题：{{ theme === 'light' ? '☀️ 浅色' : '🌙 深色' }}</p >
    <button @click="toggleTheme">切换主题</button>
    <div class="card">
      <p>这是一个示例卡片，主题变化会改变背景和文字颜色。</p >
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

// 从localStorage读取主题，默认为'light'
const theme = ref(localStorage.getItem('theme') || 'light')

// 应用到html根元素（或body）
const applyTheme = (newTheme) => {
  document.documentElement.setAttribute('data-theme', newTheme)
  localStorage.setItem('theme', newTheme)
}

// 初始化
applyTheme(theme.value)

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

watch(theme, (newTheme) => {
  applyTheme(newTheme)
})
</script>

<style scoped>
.theme-switcher-demo {
  padding: 20px;
  border-radius: 8px;
  transition: background-color 0.3s, color 0.3s;
  max-width: 500px;
  margin: 0 auto;
}
/* 浅色主题样式 */
:host-context([data-theme="light"]) .theme-switcher-demo {
  background-color: #ffffff;
  color: #333333;
  border: 1px solid #ddd;
}
/* 深色主题样式 */
:host-context([data-theme="dark"]) .theme-switcher-demo {
  background-color: #2c3e50;
  color: #ecf0f1;
  border: 1px solid #1e2b38;
}
.card {
  margin-top: 20px;
  padding: 16px;
  border-radius: 6px;
  background-color: var(--card-bg, #f5f5f5);
  color: var(--card-text, #333);
}
:host-context([data-theme="dark"]) .card {
  --card-bg: #34495e;
  --card-text: #ecf0f1;
}
:host-context([data-theme="light"]) .card {
  --card-bg: #f5f5f5;
  --card-text: #333;
}
button {
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>

<!-- 额外全局样式（通常写在 index.html 或 App.vue 中） -->
<!-- 这里为了演示，我们在组件内通过 :host-context 配合 data-theme 属性控制 -->
<!-- 实际使用时，需要在 index.html 或 App.vue 中添加基础样式定义 -->