<template>
  <div class="panel">
    <h3>设置面板</h3>
    <label>
      <input type="checkbox" v-model="notifications" /> 启用通知
    </label>
    <p>通知状态：{{ notifications ? '开启' : '关闭' }}</p >
  </div>
</template>

<script setup>
import { ref } from 'vue'
const notifications = ref(true)
</script>