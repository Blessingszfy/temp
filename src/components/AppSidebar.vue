<template>
  <aside class="side" :class="{ collapsed: app.sidebarCollapsed }">
    <div class="logo">🌾 <span v-if="!app.sidebarCollapsed">AgroSpec Protein Studio</span></div>
    <el-menu :collapse="app.sidebarCollapsed" :default-active="route.path" router>
      <el-menu-item v-for="m in menus" :key="m.path" :index="m.path">{{ m.label }}</el-menu-item>
    </el-menu>
  </aside>
</template>
<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useAppStore } from '@/stores/app';
const route = useRoute(); const app = useAppStore();
const menus = [
{ path:'/', label:'总览驾驶舱'},{ path:'/dataset', label:'数据集中心'},{ path:'/preprocessing', label:'预处理工坊'},{ path:'/training', label:'模型训练中心'},{ path:'/experiments', label:'实验对比中心'},{ path:'/prediction', label:'在线预测中心'},{ path:'/explainability', label:'光谱解释分析'},{ path:'/models', label:'模型仓库'},{ path:'/settings', label:'系统设置'}
];
</script>
<style scoped>.side{width:240px;background:#fff;border-right:1px solid #e5e7eb;transition:.2s}.collapsed{width:64px}.logo{padding:16px;font-weight:700}</style>
