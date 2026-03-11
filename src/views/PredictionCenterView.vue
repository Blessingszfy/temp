<template>
<el-card class="panel"><el-tabs>
  <el-tab-pane label="单样本预测">
    <div class="card-grid">
      <el-card class="panel" style="grid-column:span 7"><el-upload action="#" :auto-upload="false"><el-button>上传单条光谱</el-button></el-upload><SpectrumChart /><el-button type="primary" @click="ps.runSingle">预测</el-button></el-card>
      <div style="grid-column:span 5"><PredictionResultCard :result="ps.singleResult" /></div>
    </div>
  </el-tab-pane>
  <el-tab-pane label="批量预测">
    <el-upload action="#" :auto-upload="false"><el-button>上传批量文件</el-button></el-upload>
    <el-button type="primary" @click="ps.runBatch" :loading="ps.batchRunning">开始批量预测</el-button>
    <el-progress :percentage="ps.batchProgress" />
    <ScatterChart />
    <el-button>导出结果</el-button>
  </el-tab-pane>
</el-tabs></el-card>
</template>
<script setup lang="ts">import { usePredictionStore } from '@/stores/prediction';import SpectrumChart from '@/components/SpectrumChart.vue';import PredictionResultCard from '@/components/PredictionResultCard.vue';import ScatterChart from '@/components/ScatterChart.vue';
const ps=usePredictionStore();
</script>
