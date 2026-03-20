<template>
  <div class="carousel-demo">
    <h2>图片轮播组件</h2>
    <div class="carousel-container">
      <div class="carousel-track" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
        <div v-for="(slide, i) in slides" :key="i" class="carousel-slide">
          < img :src="slide.image" :alt="slide.title" />
          <div class="caption">{{ slide.title }}</div>
        </div>
      </div>
      <button class="prev" @click="prev" :disabled="isAnimating">❮</button>
      <button class="next" @click="next" :disabled="isAnimating">❯</button>
      <div class="dots">
        <span
          v-for="(_, i) in slides"
          :key="i"
          :class="{ active: i === currentIndex }"
          @click="goTo(i)"
        ></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const slides = [
  { image: 'https://picsum.photos/id/1015/600/300', title: '山水' },
  { image: 'https://picsum.photos/id/1018/600/300', title: '峡谷' },
  { image: 'https://picsum.photos/id/1043/600/300', title: '瀑布' },
  { image: 'https://picsum.photos/id/1/600/300', title: '笔记本' },
]

const currentIndex = ref(0)
const isAnimating = ref(false)
let intervalId = null
const duration = 3000

const next = () => {
  if (isAnimating.value) return
  isAnimating.value = true
  currentIndex.value = (currentIndex.value + 1) % slides.length
  setTimeout(() => (isAnimating.value = false), 300)
}

const prev = () => {
  if (isAnimating.value) return
  isAnimating.value = true
  currentIndex.value = (currentIndex.value - 1 + slides.length) % slides.length
  setTimeout(() => (isAnimating.value = false), 300)
}

const goTo = (index) => {
  if (isAnimating.value || index === currentIndex.value) return
  isAnimating.value = true
  currentIndex.value = index
  setTimeout(() => (isAnimating.value = false), 300)
}

onMounted(() => {
  intervalId = setInterval(next, duration)
})

onUnmounted(() => {
  clearInterval(intervalId)
})
</script>

<style scoped>
.carousel-demo {
  max-width: 700px;
  margin: 0 auto;
}
.carousel-container {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}
.carousel-track {
  display: flex;
  transition: transform 0.3s ease;
}
.carousel-slide {
  flex: 0 0 100%;
  position: relative;
}
.carousel-slide img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
}
.caption {
  position: absolute;
  bottom: 20px;
  left: 20px;
  background: rgba(0,0,0,0.6);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
}
.prev, .next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.8);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.2s;
}
.prev:hover, .next:hover {
  background: white;
}
.prev {
  left: 10px;
}
.next {
  right: 10px;
}
.prev:disabled, .next:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.dots {
  position: absolute;
  bottom: 10px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 8px;
}
.dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255,255,255,0.5);
  cursor: pointer;
  transition: 0.2s;
}
.dots span.active {
  background: white;
  transform: scale(1.3);
}
</style>