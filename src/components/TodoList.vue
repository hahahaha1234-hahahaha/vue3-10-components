<template>
  <div class="todo-list-demo">
    <h2>响应式任务列表</h2>
    <div class="input-group">
      <input v-model="newTask" @keyup.enter="addTask" placeholder="添加新任务..." />
      <button @click="addTask">添加</button>
    </div>

    <div class="filters">
      <button @click="filter = 'all'" :class="{ active: filter === 'all' }">全部</button>
      <button @click="filter = 'active'" :class="{ active: filter === 'active' }">未完成</button>
      <button @click="filter = 'completed'" :class="{ active: filter === 'completed' }">已完成</button>
    </div>

    <transition-group name="list" tag="ul">
      <li v-for="task in filteredTasks" :key="task.id" class="task-item">
        <input type="checkbox" v-model="task.completed" />
        <input
          v-if="task.editing"
          v-model="task.title"
          @blur="finishEdit(task)"
          @keyup.enter="finishEdit(task)"
        />
        <span v-else :class="{ done: task.completed }">{{ task.title }}</span>
        <div class="actions">
          <button @click="startEdit(task)" v-if="!task.editing">✏️</button>
          <button @click="deleteTask(task.id)">🗑️</button>
        </div>
      </li>
    </transition-group>
    <p v-if="!filteredTasks.length" class="empty">暂无任务</p >
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const newTask = ref('')
let nextId = 3
const tasks = ref([
  { id: 1, title: '学习Vue3', completed: false, editing: false },
  { id: 2, title: '写简历项目', completed: true, editing: false },
])

const filter = ref('all')

const addTask = () => {
  if (!newTask.value.trim()) return
  tasks.value.push({
    id: nextId++,
    title: newTask.value,
    completed: false,
    editing: false,
  })
  newTask.value = ''
}

const deleteTask = (taskId) => {
  tasks.value = tasks.value.filter(t => t.id !== taskId)
}

const startEdit = (task) => {
  task.editing = true
}

const finishEdit = (task) => {
  task.editing = false
}

const filteredTasks = computed(() => {
  if (filter.value === 'active') return tasks.value.filter(t => !t.completed)
  if (filter.value === 'completed') return tasks.value.filter(t => t.completed)
  return tasks.value
})
</script>

<style scoped>
.todo-list-demo {
  max-width: 600px;
  margin: 0 auto;
}
.input-group {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}
.input-group input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
button {
  padding: 8px 12px;
  border: none;
  border-radius: 4px;
  background: #42b983;
  color: white;
  cursor: pointer;
}
.filters {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}
.filters button.active {
  background: #2c3e50;
}
ul {
  list-style: none;
  padding: 0;
}
.task-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-bottom: 1px solid #eee;
}
.task-item span.done {
  text-decoration: line-through;
  color: #999;
}
.task-item .actions {
  margin-left: auto;
}
.task-item button {
  background: transparent;
  color: #666;
  padding: 4px;
}
.empty {
  text-align: center;
  color: #aaa;
}
.list-enter-active, .list-leave-active {
  transition: all 0.3s;
}
.list-enter-from, .list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>