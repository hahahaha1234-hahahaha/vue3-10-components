<template>
  <div class="scroll-number-demo">
    <h2>数字滚动组件</h2>
    <div class="display">{{ animatedNumber.toFixed(0) }}</div>
    <div class="controls">
      <button @click="changeValue(-50)">-50</button>
      <button @click="changeValue(-10)">-10</button>
      <button @click="changeValue(10)">+10</button>
      <button @click="changeValue(50)">+50</button>
    </div>
    <p>当前目标值：{{ target }}</p >
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const target = ref(0)
const current = ref(0)
const animatedNumber = ref(0)

let rafId = null

const easeOutQuad = (t) => t * (2 - t)

const animate = (start, end, duration = 600) => {
  const startTime = performance.now()
  const change = end - start

  const update = (now) => {
    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = easeOutQuad(progress)
    current.value = start + change * eased

    if (progress < 1) {
      rafId = requestAnimationFrame(update)
    } else {
      current.value = end
      rafId = null
    }
  }
  rafId = requestAnimationFrame(update)
}

const changeValue = (delta) => {
  target.value += delta
}

watch(target, (newVal, oldVal) => {
  if (rafId) cancelAnimationFrame(rafId)
  animate(oldVal, newVal)
})

watch(current, (val) => {
  animatedNumber.value = Math.round(val)
})
</script>

<style scoped>
.scroll-number-demo {
  max-width: 400px;
  margin: 0 auto;
  text-align: center;
  font-family: system-ui;
}
.display {
  font-size: 4rem;
  font-weight: bold;
  color: #42b983;
  margin: 20px 0;
}
.controls button {
  margin: 0 5px;
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.controls button:hover {
  background: #369f6b;
}
</style>