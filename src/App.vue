<template>
  <div class="app">
    <aside class="sidebar">
      <h2>📚 组件列表</h2>
      <ul>
        <li v-for="(item, index) in menuItems" :key="index" 
            @click="current = index" 
            :class="{ active: current === index }">
          {{ item.name }}
        </li>
      </ul>
    </aside>
    <main class="content">
      <header class="toolbar">
        <h3>{{ menuItems[current].name }}</h3>
        <p>{{ menuItems[current].desc }}</p >
      </header>
      <div class="demo-container">
        <component :is="currentComponent" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// 导入所有演示组件
import ScrollNumber from './components/ScrollNumber.vue'
import TodoList from './components/TodoList.vue'
import ModalDemo from './components/ModalDemo.vue'
import TabsDemo from './components/TabsDemo.vue'
import Carousel from './components/Carousel.vue'
import ThemeSwitcher from './components/ThemeSwitcher.vue'
import FormValidation from './components/FormValidation.vue'
import ProgressBar from './components/ProgressBar.vue'
import GridLayout from './components/GridLayout.vue'
import ShoppingCart from './components/ShoppingCart.vue'

const menuItems = [
  { name: '数字滚动', component: ScrollNumber, desc: '动态数字递增/递减，带缓动动画' },
  { name: '待办列表', component: TodoList, desc: '响应式列表，编辑/删除/过滤' },
  { name: '弹窗组件', component: ModalDemo, desc: '全局弹窗，插槽 + emit' },
  { name: '选项卡', component: TabsDemo, desc: '动态组件 + keep-alive' },
  { name: '轮播图', component: Carousel, desc: '自动轮播 + 手动切换 + 指示点' },
  { name: '主题切换', component: ThemeSwitcher, desc: '深色/浅色，localStorage持久化' },
  { name: '表单验证', component: FormValidation, desc: '实时校验，正则表达式，计算属性优化' },
  { name: '进度条', component: ProgressBar, desc: '动态样式绑定 + 过渡动画' },
  { name: '网格布局', component: GridLayout, desc: 'CSS Grid 响应式卡片' },
  { name: '购物车', component: ShoppingCart, desc: '增删改查 + 总计' }
]

const current = ref(0)
const currentComponent = computed(() => menuItems[current.value].component)
</script>

<style scoped>
.app {
  display: flex;
  height: 100vh;
  font-family: 'Segoe UI', system-ui, sans-serif;
}
.sidebar {
  width: 260px;
  background: #2c3e50;
  color: #ecf0f1;
  padding: 20px;
  overflow-y: auto;
  box-shadow: 2px 0 8px rgba(0,0,0,0.1);
}
.sidebar h2 {
  font-size: 1.4rem;
  margin-top: 0;
  border-bottom: 1px solid #34495e;
  padding-bottom: 10px;
}
.sidebar ul {
  list-style: none;
  padding: 0;
}
.sidebar li {
  padding: 12px 16px;
  margin: 4px 0;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
  font-weight: 500;
}
.sidebar li:hover {
  background: #34495e;
}
.sidebar li.active {
  background: #42b983;
  color: white;
}
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f8f9fa;
}
.toolbar {
  background: white;
  padding: 16px 24px;
  border-bottom: 1px solid #dee2e6;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
.toolbar h3 {
  margin: 0 0 6px 0;
  color: #2c3e50;
}
.toolbar p {
  margin: 0;
  color: #6c757d;
  font-size: 0.9rem;
}
.demo-container {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}
</style>