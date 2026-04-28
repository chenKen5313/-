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
            <button
              @click="handleLogout"
              class="px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              退出登录
            </button>
          </div>
        </div>
      </div>
    </header>

    <nav class="bg-gray-800">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex space-x-4">
          <a href="/dashboard" class="px-4 py-3 text-white bg-blue-600">首页</a>
          <a href="/reports" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">我的报修</a>
          <a href="/report/create" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">提交报修</a>
          <a v-if="user?.role === 'admin'" href="/admin" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">管理面板</a>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-xl shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">总报修数</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats.total }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">待处理</p>
              <p class="text-3xl font-bold text-yellow-600">{{ stats.pending }}</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">处理中</p>
              <p class="text-3xl font-bold text-blue-600">{{ stats.processing }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">已完成</p>
              <p class="text-3xl font-bold text-green-600">{{ stats.completed }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-md p-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">最近报修记录</h2>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b">
                <th class="text-left py-3 px-4 text-gray-600 font-medium">标题</th>
                <th class="text-left py-3 px-4 text-gray-600 font-medium">位置</th>
                <th class="text-left py-3 px-4 text-gray-600 font-medium">状态</th>
                <th class="text-left py-3 px-4 text-gray-600 font-medium">创建时间</th>
                <th class="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="report in recentReports" :key="report.id" class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">{{ report.title }}</td>
                <td class="py-3 px-4">{{ report.location }}</td>
                <td class="py-3 px-4">
                  <span :class="getStatusClass(report.status)" class="px-2 py-1 rounded-full text-xs font-medium">
                    {{ getStatusText(report.status) }}
                  </span>
                </td>
                <td class="py-3 px-4">{{ formatDate(report.created_at) }}</td>
                <td class="py-3 px-4">
                  <a :href="`/report/${report.id}`" class="text-blue-500 hover:text-blue-600">查看详情</a>
                </td>
              </tr>
              <tr v-if="recentReports.length === 0">
                <td colspan="5" class="py-8 text-center text-gray-500">暂无报修记录</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getReports, getReportStats } from '../api/report';

const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));
const stats = ref({ total: 0, pending: 0, processing: 0, completed: 0 });
const recentReports = ref([]);

onMounted(async () => {
  await loadData();
});

async function loadData() {
  try {
    const [reportRes, statsRes] = await Promise.all([
      getReports({ limit: 5 }),
      user.value?.role === 'admin' ? getReportStats() : null
    ]);
    
    recentReports.value = reportRes.reports;
    
    if (statsRes) {
      stats.value = {
        total: statsRes.statusStats.reduce((sum, s) => sum + s.count, 0),
        pending: statsRes.statusStats.find(s => s.status === 'pending')?.count || 0,
        processing: statsRes.statusStats.find(s => s.status === 'processing')?.count || 0,
        completed: statsRes.statusStats.find(s => s.status === 'completed')?.count || 0
      };
    } else {
      stats.value = {
        total: recentReports.value.length,
        pending: recentReports.value.filter(r => r.status === 'pending').length,
        processing: recentReports.value.filter(r => r.status === 'processing').length,
        completed: recentReports.value.filter(r => r.status === 'completed').length
      };
    }
  } catch (err) {
    console.error('加载数据失败:', err);
  }
}

function handleLogout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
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
