<template>
  <div class="tabs-demo">
    <h2>动态选项卡</h2>
    <div class="tab-header">
      <button
        v-for="tab in tabs"
        :key="tab.name"
        @click="currentTab = tab.name"
        :class="{ active: currentTab === tab.name }"
      >
        {{ tab.label }}
      </button>
    </div>
    <div class="tab-content">
      <KeepAlive>
        <component :is="currentComponent" />
      </KeepAlive>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import HomePanel from './panels/HomePanel.vue'
import UserPanel from './panels/UserPanel.vue'
import SettingsPanel from './panels/SettingsPanel.vue'

const tabs = [
  { name: 'home', label: '🏠 首页', component: HomePanel },
  { name: 'user', label: '👤 用户', component: UserPanel },
  { name: 'settings', label: '⚙️ 设置', component: SettingsPanel },
]

const currentTab = ref('home')

const currentComponent = computed(() => {
  return tabs.find(tab => tab.name === currentTab)?.component
})
</script>

<style scoped>
.tabs-demo {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
}
.tab-header {
  display: flex;
  background: #f5f5f5;
  border-bottom: 1px solid #ddd;
}
.tab-header button {
  flex: 1;
  padding: 12px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  transition: 0.2s;
}
.tab-header button.active {
  background: #42b983;
  color: white;
}
.tab-content {
  padding: 20px;
  min-height: 200px;
}
</style>