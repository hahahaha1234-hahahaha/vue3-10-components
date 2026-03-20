<template>
  <div class="shopping-cart-demo">
    <h2>简易购物车</h2>

    <div class="product-list">
      <h3>商品列表</h3>
      <div v-for="product in products" :key="product.id" class="product-item">
        <span>{{ product.name }} - ¥{{ product.price }}</span>
        <button @click="addToCart(product)">加入购物车</button>
      </div>
    </div>

    <div class="cart">
      <h3>购物车</h3>
      <div v-if="cart.length === 0" class="empty">购物车空空如也</div>
      <div v-for="item in cart" :key="item.id" class="cart-item">
        <span>{{ item.name }} x {{ item.quantity }}</span>
        <span>¥{{ item.price * item.quantity }}</span>
        <div class="cart-actions">
          <button @click="increase(item)">+</button>
          <button @click="decrease(item)" :disabled="item.quantity <= 1">-</button>
          <button @click="remove(item.id)">移除</button>
        </div>
      </div>
      <div class="total" v-if="cart.length">
        总计：¥{{ total }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// 商品列表
const products = [
  { id: 1, name: 'Vue 3基础教程', price: 49 },
  { id: 2, name: 'JavaScript高级设计', price: 79 },
  { id: 3, name: 'CSS 揭秘', price: 59 },
  { id: 4, name: '前端工程化实践', price: 99 },
]

// 购物车数据：包含商品信息和数量
const cart = ref([])

const addToCart = (product) => {
  const existing = cart.value.find(item => item.id === product.id)
  if (existing) {
    existing.quantity++
  } else {
    cart.value.push({ ...product, quantity: 1 })
  }
}

const increase = (item) => {
  item.quantity++
}

const decrease = (item) => {
  if (item.quantity > 1) {
    item.quantity--
  }
}

const remove = (id) => {
  cart.value = cart.value.filter(item => item.id !== id)
}

const total = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})
</script>

<style scoped>
.shopping-cart-demo {
  max-width: 800px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}
h3 {
  margin-top: 0;
  border-bottom: 2px solid #42b983;
  padding-bottom: 8px;
}
.product-list, .cart {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
}
.product-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding: 8px;
  background: white;
  border-radius: 4px;
}
.product-item button {
  background: #42b983;
  color: white;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
}
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding: 8px;
  background: white;
  border-radius: 4px;
}
.cart-actions button {
  margin: 0 2px;
  background: #3498db;
  color: white;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
}
.cart-actions button:last-child {
  background: #e74c3c;
}
.total {
  margin-top: 20px;
  text-align: right;
  font-weight: bold;
  font-size: 1.2rem;
}
.empty {
  text-align: center;
  color: #999;
  padding: 20px;
}
</style>