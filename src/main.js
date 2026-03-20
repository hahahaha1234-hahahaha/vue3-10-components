import { createApp } from 'vue'
import App from './App.vue'

// 创建 Vue 应用实例
const app = createApp(App)

// 如果有全局组件或插件，在这里注册
// 例如：app.use(router) 或 app.component('MyComponent', MyComponent)

// 挂载到 #app 元素
app.mount('#app')