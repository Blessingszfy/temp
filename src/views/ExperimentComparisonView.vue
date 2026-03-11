<template>
<div class="card-grid">
  <el-card class="panel" style="grid-column:span 12"><el-form inline><el-form-item label="模型"><el-select placeholder="全部" style="width:160px"/></el-form-item><el-form-item label="日期"><el-date-picker type="daterange"/></el-form-item><el-form-item><el-button type="primary">筛选</el-button></el-form-item></el-form></el-card>
  <el-card class="panel" style="grid-column:span 7"><template #header>实验记录</template><el-table :data="exp.records" @selection-change="onSel"><el-table-column type="selection"/><el-table-column prop="name" label="实验"/><el-table-column prop="model" label="模型"/><el-table-column prop="r2" label="R²"/></el-table><el-button :disabled="exp.selected.length!==2" @click="drawer=true">双实验对比</el-button></el-card>
  <el-card class="panel" style="grid-column:span 5"><template #header>对比雷达图</template><RadarCompareChart /></el-card>
  <ExperimentCompareDrawer v-model="drawer" />
</div>
</template>
<script setup lang="ts">import { ref } from 'vue';import { useExperimentStore } from '@/stores/experiment';import RadarCompareChart from '@/components/RadarCompareChart.vue';import ExperimentCompareDrawer from '@/components/ExperimentCompareDrawer.vue';
const exp=useExperimentStore();const drawer=ref(false);const onSel=(rows:any[])=>exp.selected=rows.map(r=>r.id);
</script>
