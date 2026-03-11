<template>
<div class="card-grid">
  <el-card class="panel" style="grid-column:span 6"><template #header>系统设置</template>
    <el-form label-width="140px">
      <el-form-item label="主题切换"><el-switch :model-value="app.theme==='dark'" @change="app.toggleTheme" /></el-form-item>
      <el-form-item label="图表动画"><el-switch v-model="app.chartAnimation" /></el-form-item>
      <el-form-item label="默认导出格式"><el-select><el-option label="CSV" value="csv"/><el-option label="XLSX" value="xlsx"/></el-select></el-form-item>
      <el-form-item label="API 地址"><el-input placeholder="http://127.0.0.1:8000/api" /></el-form-item>
    </el-form>
  </el-card>
  <el-card class="panel" style="grid-column:span 6"><template #header>关于系统</template><p>基于光谱分析的作物蛋白质含量预测系统，支持科研建模、实验对比与在线检测。</p><el-descriptions :column="1" border><el-descriptions-item label="用户">Graduate Researcher</el-descriptions-item><el-descriptions-item label="版本">v1.0.0</el-descriptions-item></el-descriptions></el-card>
</div>
</template>
<script setup lang="ts">import { useAppStore } from '@/stores/app';const app=useAppStore();</script>
