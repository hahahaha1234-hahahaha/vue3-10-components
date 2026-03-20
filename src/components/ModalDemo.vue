<template>
  <div class="modal-demo">
    <h2>弹窗组件演示</h2>
    <button @click="showModal = true">打开弹窗</button>

    <Modal :visible="showModal" @update:visible="showModal = $event" title="温馨提示">
      <p>这是通过 props 和 emit 控制的弹窗内容。</p >
      <p>你可以放任何内容，因为使用了插槽。</p >
      <template #footer>
        <button @click="showModal = false">确认</button>
        <button class="cancel" @click="showModal = false">取消</button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Modal from './Modal.vue'

const showModal = ref(false)
</script>

<style scoped>
.modal-demo {
  text-align: center;
}
.modal-demo button {
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>