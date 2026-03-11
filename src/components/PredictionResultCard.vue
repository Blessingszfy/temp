<template>
<el-card>
  <h4>预测输出</h4>
  <template v-if="result">
    <p>蛋白质含量: <b>{{ result.protein }}%</b></p>
    <p>可信度等级: <el-tag type="success">{{ result.confidence }}</el-tag></p>
    <p>样本质量评级: <el-tag>{{ result.quality }}</el-tag></p>
    <p>与训练集均值偏差: {{ result.deviation }}%</p>
  </template>
  <EmptyState v-else desc="请先执行预测" />
</el-card>
</template>
<script setup lang="ts">
import EmptyState from './EmptyState.vue';
defineProps<{ result: null | { protein:number;confidence:string;quality:string;deviation:number } }>();
</script>
