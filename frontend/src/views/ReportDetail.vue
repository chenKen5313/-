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
          <a href="/report/create" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">提交报修</a>
          <a v-if="user?.role === 'admin'" href="/admin" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">管理面板</a>
        </div>
      </div>
    </nav>

    <main class="max-w-3xl mx-auto px-4 py-8" v-if="report">
      <button @click="goBack" class="mb-6 text-blue-500 hover:text-blue-600 flex items-center">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
        返回列表
      </button>

      <div class="bg-white rounded-xl shadow-md p-8">
        <div class="flex items-start justify-between mb-6">
          <h2 class="text-2xl font-semibold text-gray-800">{{ report.title }}</h2>
          <span :class="getStatusClass(report.status)" class="px-3 py-1 rounded-full text-sm font-medium">
            {{ getStatusText(report.status) }}
          </span>
        </div>

        <div class="grid grid-cols-2 gap-4 mb-6">
          <div class="bg-gray-50 rounded-lg p-4">
            <p class="text-gray-500 text-sm mb-1">故障分类</p>
            <p class="text-gray-800 font-medium">{{ getCategoryText(report.category) }}</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-4">
            <p class="text-gray-500 text-sm mb-1">优先级</p>
            <p :class="getPriorityClass(report.priority)" class="font-medium">{{ getPriorityText(report.priority) }}</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-4">
            <p class="text-gray-500 text-sm mb-1">详细位置</p>
            <p class="text-gray-800 font-medium">{{ report.location }}</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-4">
            <p class="text-gray-500 text-sm mb-1">报修人</p>
            <p class="text-gray-800 font-medium">{{ report.user_name }} ({{ report.user_phone || '未提供' }})</p>
          </div>
        </div>

        <div class="mb-6">
          <p class="text-gray-500 text-sm mb-2">故障描述</p>
          <p class="text-gray-800 bg-gray-50 rounded-lg p-4">{{ report.description }}</p>
        </div>

        <div class="flex items-center justify-between text-sm text-gray-500 border-t pt-4">
          <div>
            <p>创建时间：{{ formatDate(report.created_at) }}</p>
            <p v-if="report.updated_at !== report.created_at">更新时间：{{ formatDate(report.updated_at) }}</p>
          </div>
          <div v-if="report.assigned_name">
            <p>处理人：{{ report.assigned_name }}</p>
          </div>
        </div>

        <div v-if="user?.role === 'admin'" class="mt-6 pt-6 border-t">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">管理操作</h3>
          
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-medium mb-2">修改状态</label>
            <select v-model="status" class="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option value="pending">待处理</option>
              <option value="processing">处理中</option>
              <option value="completed">已完成</option>
              <option value="cancelled">已取消</option>
            </select>
          </div>

          <button
            @click="handleUpdate"
            :disabled="loading"
            class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="loading" class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              更新中...
            </span>
            <span v-else>更新状态</span>
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getReportById, updateReport } from '../api/report';

const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));
const report = ref(null);
const status = ref('');
const loading = ref(false);

onMounted(async () => {
  const id = window.location.pathname.split('/').pop();
  await loadReport(id);
});

async function loadReport(id) {
  try {
    const response = await getReportById(id);
    report.value = response;
    status.value = response.status;
  } catch (err) {
    console.error('加载报修详情失败:', err);
  }
}

async function handleUpdate() {
  if (status.value === report.value.status) {
    alert('状态未变化');
    return;
  }

  loading.value = true;

  try {
    await updateReport(report.value.id, { status: status.value });
    report.value.status = status.value;
    alert('状态更新成功');
  } catch (err) {
    alert('更新失败');
  } finally {
    loading.value = false;
  }
}

function goBack() {
  window.location.href = '/reports';
}

function handleLogout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
}

function getCategoryText(category) {
  const texts = {
    'electric': '电器故障',
    'water': '水管维修',
    'building': '建筑维护',
    'furniture': '家具损坏',
    'network': '网络问题',
    'other': '其他'
  };
  return texts[category] || category;
}

function getPriorityClass(priority) {
  const classes = {
    high: 'text-red-600',
    medium: 'text-yellow-600',
    low: 'text-green-600'
  };
  return classes[priority] || 'text-gray-600';
}

function getPriorityText(priority) {
  const texts = { high: '高', medium: '中', low: '低' };
  return texts[priority] || priority;
}

function getStatusClass(status) {
  const classes = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-gray-100 text-gray-800'
  };
  return classes[status] || 'bg-gray-100 text-gray-800';
}

function getStatusText(status) {
  const texts = {
    pending: '待处理',
    processing: '处理中',
    completed: '已完成',
    cancelled: '已取消'
  };
  return texts[status] || status;
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString('zh-CN');
}
</script>
