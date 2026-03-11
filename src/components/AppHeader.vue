<template>
  <header class="header">
    <div class="left">
      <el-button text @click="app.toggleSidebar()">☰</el-button>
      <el-breadcrumb separator="/"><el-breadcrumb-item>AgroSpec</el-breadcrumb-item><el-breadcrumb-item>{{ title }}</el-breadcrumb-item></el-breadcrumb>
    </div>
    <div class="right">
      <el-input placeholder="全局搜索" style="width:220px" />
      <el-tag type="success">系统状态: {{ app.systemStatus }}</el-tag>
      <el-dropdown><span>研究员 👤</span><template #dropdown><el-dropdown-menu><el-dropdown-item @click="app.toggleTheme()">切换主题</el-dropdown-item></el-dropdown-menu></template></el-dropdown>
    </div>
  </header>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAppStore } from '@/stores/app';
const route = useRoute(); const app = useAppStore();
const title = computed(() => (route.meta.title as string) || '页面');
</script>
<style scoped>.header{height:64px;background:#fff;border-bottom:1px solid #e5e7eb;padding:0 16px;display:flex;align-items:center;justify-content:space-between}.left,.right{display:flex;align-items:center;gap:12px}</style>
