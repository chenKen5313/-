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
            <h1 class="text-xl font-bold text-gray-800">校园智能报修系统 - 管理面板</h1>
          </div>
          <div class="flex items-center space-x-4">
            <span class="text-gray-600">管理员: {{ user?.name }}</span>
            <button @click="handleLogout" class="px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">退出登录</button>
          </div>
        </div>
      </div>
    </header>

    <nav class="bg-gray-800">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex space-x-4">
          <a href="/dashboard" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">首页</a>
          <a href="/reports" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">报修列表</a>
          <a href="/report/create" class="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">提交报修</a>
          <a href="/admin" class="px-4 py-3 text-white bg-blue-600">管理面板</a>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-xl shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">总用户数</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats.totalUsers }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">总报修数</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats.totalReports }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
              </svg>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">待处理</p>
              <p class="text-3xl font-bold text-yellow-600">{{ stats.pendingReports }}</p>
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
              <p class="text-gray-500 text-sm">已完成</p>
              <p class="text-3xl font-bold text-green-600">{{ stats.completedReports }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white rounded-xl shadow-md p-6">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">状态分布</h3>
          <div class="space-y-4">
            <div v-for="stat in statusStats" :key="stat.status" class="flex items-center">
              <div class="w-24 text-sm font-medium text-gray-600">{{ getStatusText(stat.status) }}</div>
              <div class="flex-1 mx-4 bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  :class="getStatusBarClass(stat.status)"
                  class="h-full rounded-full transition-all duration-500"
                  :style="{ width: stat.percentage + '%' }"
                ></div>
              </div>
              <div class="w-20 text-right text-sm font-medium text-gray-800">{{ stat.count }} ({{ stat.percentage }}%)</div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-md p-6">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">分类统计</h3>
          <div class="space-y-4">
            <div v-for="stat in categoryStats" :key="stat.category" class="flex items-center justify-between">
              <span class="text-gray-600">{{ getCategoryText(stat.category) }}</span>
              <span class="font-medium text-gray-800">{{ stat.count }} 条</span>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-6 bg-white rounded-xl shadow-md p-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">用户管理</h3>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50">
                <th class="text-left py-3 px-4 text-gray-600 font-medium">用户名</th>
                <th class="text-left py-3 px-4 text-gray-600 font-medium">姓名</th>
                <th class="text-left py-3 px-4 text-gray-600 font-medium">电话</th>
                <th class="text-left py-3 px-4 text-gray-600 font-medium">角色</th>
                <th class="text-left py-3 px-4 text-gray-600 font-medium">注册时间</th>
                <th class="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="u in users" :key="u.id" class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">{{ u.username }}</td>
                <td class="py-3 px-4">{{ u.name }}</td>
                <td class="py-3 px-4">{{ u.phone || '-' }}</td>
                <td class="py-3 px-4">
                  <span :class="getRoleClass(u.role)" class="px-2 py-1 rounded-full text-xs font-medium">
                    {{ getRoleText(u.role) }}
                  </span>
                </td>
                <td class="py-3 px-4">{{ formatDate(u.created_at) }}</td>
                <td class="py-3 px-4">
                  <button v-if="u.role !== 'admin'" @click="handleDeleteUser(u.id)" class="text-red-500 hover:text-red-600">删除</button>
                  <span v-else class="text-gray-400">不可删除</span>
                </td>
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
import { getAllUsers } from '../api/user';
import { getReportStats, getReports } from '../api/report';

const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));
const users = ref([]);
const statusStats = ref([]);
const categoryStats = ref([]);
const stats = ref({
  totalUsers: 0,
  totalReports: 0,
  pendingReports: 0,
  completedReports: 0
});

onMounted(async () => {
  await loadData();
});

async function loadData() {
  try {
    const [usersRes, statsRes, reportsRes] = await Promise.all([
      getAllUsers(),
      getReportStats(),
      getReports({ limit: 1 })
    ]);

    users.value = usersRes;
    statusStats.value = statsRes.statusStats;
    categoryStats.value = statsRes.categoryStats;

    stats.value = {
      totalUsers: usersRes.length,
      totalReports: reportsRes.total,
      pendingReports: statsRes.statusStats.find(s => s.status === 'pending')?.count || 0,
      completedReports: statsRes.statusStats.find(s => s.status === 'completed')?.count || 0
    };
  } catch (err) {
    console.error('加载数据失败:', err);
  }
}

async function handleDeleteUser(id) {
  if (!confirm('确定要删除该用户吗？')) return;
  
  try {
    await deleteUser(id);
    await loadData();
  } catch (err) {
    alert('删除失败');
  }
}

function handleLogout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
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

function getStatusBarClass(status) {
  const classes = {
    pending: 'bg-yellow-500',
    processing: 'bg-blue-500',
    completed: 'bg-green-500',
    cancelled: 'bg-gray-500'
  };
  return classes[status] || 'bg-gray-500';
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

function getRoleClass(role) {
  const classes = {
    admin: 'bg-red-100 text-red-800',
    student: 'bg-blue-100 text-blue-800',
    maintenance: 'bg-green-100 text-green-800'
  };
  return classes[role] || 'bg-gray-100 text-gray-800';
}

function getRoleText(role) {
  const texts = { admin: '管理员', student: '学生', maintenance: '维修人员' };
  return texts[role] || role;
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString('zh-CN');
}
</script>
