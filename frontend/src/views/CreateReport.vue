<template>
  <div class="min-h-screen bg-gray-100">
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
            </div>
            <h1 class="text-xl font-bold text-gray-800">校园智能报修系统</h1>
          </div>
          <div class="flex items-center space-x-4">
            <span class="text-gray-600">欢迎, {{ user?.name }}</span>
            <button @click="handleLogout" class="px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">退出登录</button>
          </div>
        </div>
      </div>
    </header>

    <nav class="bg-gray-800">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex space-x-4">
          <a href="/dashboard" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">首页</a>
          <a href="/reports" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">我的报修</a>
          <a href="/report/create" class="px-4 py-3 text-white bg-blue-600">提交报修</a>
          <a v-if="user?.role === 'admin'" href="/admin" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">管理面板</a>
        </div>
      </div>
    </nav>

    <main class="max-w-3xl mx-auto px-4 py-8">
      <div class="bg-white rounded-xl shadow-md p-8">
        <h2 class="text-xl font-semibold text-gray-800 mb-6">提交报修申请</h2>

        <form @submit.prevent="handleSubmit">
          <div class="mb-6">
            <label class="block text-gray-700 text-sm font-medium mb-2">报修标题</label>
            <input
              v-model="form.title"
              type="text"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="请输入报修标题"
            />
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 text-sm font-medium mb-2">故障分类</label>
            <select
              v-model="form.category"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              <option value="">请选择故障分类</option>
              <option value="electric">电器故障</option>
              <option value="water">水管维修</option>
              <option value="building">建筑维护</option>
              <option value="furniture">家具损坏</option>
              <option value="network">网络问题</option>
              <option value="other">其他</option>
            </select>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 text-sm font-medium mb-2">详细位置</label>
            <input
              v-model="form.location"
              type="text"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="例如：教学楼A栋302室"
            />
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 text-sm font-medium mb-2">优先级</label>
            <div class="flex space-x-4">
              <label v-for="p in priorities" :key="p.value" class="flex items-center">
                <input
                  v-model="form.priority"
                  type="radio"
                  :value="p.value"
                  class="w-4 h-4 text-blue-500"
                />
                <span :class="p.class" class="ml-2 text-sm font-medium">{{ p.label }}</span>
              </label>
            </div>
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 text-sm font-medium mb-2">故障描述</label>
            <textarea
              v-model="form.description"
              rows="4"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
              placeholder="请详细描述故障情况..."
            ></textarea>
          </div>

          <div class="flex space-x-4">
            <button
              type="submit"
              :disabled="loading"
              class="flex-1 bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="loading" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                提交中...
              </span>
              <span v-else>提交报修</span>
            </button>
            <button
              type="button"
              @click="handleReset"
              class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              重置
            </button>
          </div>
        </form>

        <div v-if="error" class="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-red-600">{{ error }}</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { createReport } from '../api/report';

const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));
const loading = ref(false);
const error = ref('');

const form = reactive({
  title: '',
  category: '',
  location: '',
  priority: 'medium',
  description: ''
});

const priorities = [
  { value: 'high', label: '高', class: 'text-red-600' },
  { value: 'medium', label: '中', class: 'text-yellow-600' },
  { value: 'low', label: '低', class: 'text-green-600' }
];

async function handleSubmit() {
  if (!form.title || !form.category || !form.location || !form.description) {
    error.value = '请填写所有必填项';
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    await createReport(form);
    alert('报修申请提交成功！');
    window.location.href = '/reports';
  } catch (err) {
    error.value = err.response?.data?.error || '提交失败，请重试';
  } finally {
    loading.value = false;
  }
}

function handleReset() {
  form.title = '';
  form.category = '';
  form.location = '';
  form.priority = 'medium';
  form.description = '';
  error.value = '';
}

function handleLogout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
}
</script>
