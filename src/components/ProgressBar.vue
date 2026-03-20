<template>
  <div class="progress-bar-demo">
    <h2>进度条组件</h2>
    <div class="progress-container">
      <div class="progress-bar" :style="{ width: progress + '%' }"></div>
    </div>
    <p>当前进度：{{ progress }}%</p >
    <div class="controls">
      <button @click="startSimulate" :disabled="simulating">模拟上传</button>
      <button @click="reset">重置</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const progress = ref(0)
const simulating = ref(false)
let interval = null

const startSimulate = () => {
  if (simulating.value) return
  simulating.value = true
  progress.value = 0
  interval = setInterval(() => {
    if (progress.value >= 100) {
      clearInterval(interval)
      simulating.value = false
    } else {
      progress.value += 1
    }
  }, 30)
}

const reset = () => {
  clearInterval(interval)
  simulating.value = false
  progress.value = 0
}
</script>

<style scoped>
.progress-bar-demo {
  max-width: 500px;
  margin: 0 auto;
  text-align: center;
}
.progress-container {
  width: 100%;
  height: 30px;
  background-color: #f0f0f0;
  border-radius: 15px;
  overflow: hidden;
  margin: 20px 0;
}
.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #42b983, #2ecc71);
  transition: width 0.1s linear;
  border-radius: 15px;
}
.controls button {
  margin: 0 8px;
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.controls button:disabled {
  background: #b0bec5;
}
</style>