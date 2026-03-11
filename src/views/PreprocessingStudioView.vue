<template>
<div class="card-grid">
  <el-card class="panel" style="grid-column:span 3">
    <template #header>流程配置</template>
    <el-form label-position="top">
      <el-switch v-for="s in steps" :key="s" v-model="enabled[s]" :active-text="s" style="display:block;margin-bottom:10px" />
      <el-form-item label="SG Window"><el-input-number v-model="sgWin" :min="5" :max="21" /></el-form-item>
      <el-button type="primary" @click="dialog=true">保存预处理方案</el-button>
    </el-form>
  </el-card>
  <el-card class="panel" style="grid-column:span 6"><template #header>光谱预览与关键区间高亮</template><SpectrumChart height="420px" /></el-card>
  <el-card class="panel" style="grid-column:span 3"><template #header>处理效果评估</template><TrainingCurveChart kind="loss" /><el-timeline><el-timeline-item v-for="s in steps" :key="s">{{ s }} 已执行</el-timeline-item></el-timeline></el-card>
  <el-dialog v-model="dialog" title="保存预处理方案"><el-input v-model="name" placeholder="方案名称"/><template #footer><el-button type="primary">保存</el-button></template></el-dialog>
</div>
</template>
<script setup lang="ts">import { reactive, ref } from 'vue';import SpectrumChart from '@/components/SpectrumChart.vue';import TrainingCurveChart from '@/components/TrainingCurveChart.vue';
const steps=['基线校正','SNV','SG 平滑','一阶导','二阶导','物理特征提取','特征选择']; const enabled=reactive<Record<string,boolean>>({}); steps.forEach(s=>enabled[s]=['基线校正','SNV','SG 平滑'].includes(s));
const sgWin=ref(11);const dialog=ref(false);const name=ref('SNV_SG_Optimized');
</script>
