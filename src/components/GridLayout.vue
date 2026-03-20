<template>
  <div class="grid-layout-demo">
    <h2>响应式网格布局</h2>
    <div class="grid">
      <div v-for="n in 8" :key="n" class="grid-item">卡片 {{ n }}</div>
    </div>
    <p class="note">调整窗口大小查看响应式变化（移动端 → 2列，平板 → 3列，桌面 → 4列）</p >
  </div>
</template>

<style scoped>
.grid-layout-demo {
  max-width: 1200px;
  margin: 0 auto;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}
.grid-item {
  background: #42b983;
  color: white;
  padding: 30px 20px;
  text-align: center;
  border-radius: 8px;
  font-size: 1.2rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.2s;
}
.grid-item:hover {
  transform: translateY(-5px);
}
.note {
  margin-top: 20px;
  color: #7f8c8d;
  font-style: italic;
}
</style>