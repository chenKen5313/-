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
          <a href="/reports" class="px-4 py-3 text-white bg-blue-600">我的报修</a>
          <a href="/report/create" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">提交报修</a>
          <a v-if="user?.role === 'admin'" href="/admin" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">管理面板</a>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-4 py-8">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-semibold text-gray-800">我的报修记录</h2>
        <a href="/report/create" class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
          <svg class="w-5 h-5 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          提交报修
        </a>
      </div>

      <div class="flex space-x-4 mb-6">
        <button
          v-for="filter in filters"
          :key="filter.value"
          @click="currentFilter = filter.value"
          :class="currentFilter === filter.value ? 'bg-blue-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'"
          class="px-4 py-2 rounded-lg transition-colors"
        >
          {{ filter.label }}
        </button>
      </div>

      <div class="bg-white rounded-xl shadow-md overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50">
                <th class="text-left py-4 px-6 text-gray-600 font-medium">标题</th>
                <th class="text-left py-4 px-6 text-gray-600 font-medium">分类</th>
                <th class="text-left py-4 px-6 text-gray-600 font-medium">位置</th>
                <th class="text-left py-4 px-6 text-gray-600 font-medium">优先级</th>
                <th class="text-left py-4 px-6 text-gray-600 font-medium">状态</th>
                <th class="text-left py-4 px-6 text-gray-600 font-medium">创建时间</th>
                <th class="text-left py-4 px-6 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="report in reports" :key="report.id" class="border-b hover:bg-gray-50">
                <td class="py-4 px-6">{{ report.title }}</td>
                <td class="py-4 px-6">{{ getCategoryText(report.category) }}</td>
                <td class="py-4 px-6">{{ report.location }}</td>
                <td class="py-4 px-6">
                  <span :class="getPriorityClass(report.priority)" class="px-2 py-1 rounded-full text-xs font-medium">
                    {{ getPriorityText(report.priority) }}
                  </span>
                </td>
                <td class="py-4 px-6">
                  <span :class="getStatusClass(report.status)" class="px-2 py-1 rounded-full text-xs font-medium">
                    {{ getStatusText(report.status) }}
                  </span>
                </td>
                <td class="py-4 px-6">{{ formatDate(report.created_at) }}</td>
                <td class="py-4 px-6">
                  <a :href="`/report/${report.id}`" class="text-blue-500 hover:text-blue-600 mr-3">查看</a>
                  <button v-if="report.status === 'pending'" @click="handleDelete(report.id)" class="text-red-500 hover:text-red-600">删除</button>
                </td>
              </tr>
              <tr v-if="reports.length === 0">
                <td colspan="7" class="py-12 text-center text-gray-500">暂无报修记录</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-if="total > limit" class="px-6 py-4 bg-gray-50 flex items-center justify-between">
          <span class="text-gray-600">显示 {{ ((currentPage - 1) * limit) + 1 }} - {{ Math.min(currentPage * limit, total) }} 条，共 {{ total }} 条</span>
          <div class="flex space-x-2">
            <button
              @click="currentPage--"
              :disabled="currentPage <= 1"
              class="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >上一页</button>
            <span class="px-3 py-1">{{ currentPage }}</span>
            <button
              @click="currentPage++"
              :disabled="currentPage >= Math.ceil(total / limit)"
              class="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >下一页</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { getReports, deleteReport } from '../api/report';

const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));
const reports = ref([]);
const total = ref(0);
const currentPage = ref(1);
const limit = ref(10);
const currentFilter = ref('all');

const filters = [
  { label: '全部', value: 'all' },
  { label: '待处理', value: 'pending' },
  { label: '处理中', value: 'processing' },
  { label: '已完成', value: 'completed' }
];

onMounted(async () => {
  await loadReports();
});

watch(currentFilter, async () => {
  currentPage.value = 1;
  await loadReports();
});

watch(currentPage, async () => {
  await loadReports();
});

async function loadReports() {
  try {
    const params = {
      page: currentPage.value,
      limit: limit.value
    };
    if (currentFilter.value !== 'all') {
      params.status = currentFilter.value;
    }
    const response = await getReports(params);
    reports.value = response.reports;
    total.value = response.total;
  } catch (err) {
    console.error('加载报修记录失败:', err);
  }
}

async function handleDelete(id) {
  if (!confirm('确定要删除这条报修记录吗？')) return;
  
  try {
    await deleteReport(id);
    await loadReports();
  } catch (err) {
    alert('删除失败');
  }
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
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800'
  };
  return classes[priority] || 'bg-gray-100 text-gray-800';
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
