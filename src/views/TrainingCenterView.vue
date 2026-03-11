<template>
<div class="card-grid">
  <el-card class="panel" style="grid-column:span 3"><template #header>训练参数</template>
    <el-form label-position="top" :model="form">
      <el-form-item label="模型"><el-select v-model="form.model"><el-option label="MultiFeatureCNN" value="MultiFeatureCNN"/><el-option label="SkipSymNet" value="SkipSymNet"/></el-select></el-form-item>
      <el-form-item label="Batch Size"><el-input-number v-model="form.batch"/></el-form-item>
      <el-form-item label="Learning Rate"><el-input v-model="form.lr"/></el-form-item>
      <el-form-item label="Epochs"><el-input-number v-model="form.epochs"/></el-form-item>
      <el-form-item label="增强"><el-switch v-model="form.mixup" active-text="MixUp"/></el-form-item>
      <el-button type="primary" @click="ts.start">开始训练</el-button><el-button type="danger" @click="ts.stop">停止训练</el-button><el-button @click="ts.reset">重置</el-button>
    </el-form>
  </el-card>
  <div style="grid-column:span 4;display:flex;flex-direction:column;gap:12px">
    <ModelTopologyCard title="MultiFeatureCNN" :nodes="['Input','Conv1D','SE-Block','Fusion','Regressor']" />
    <ModelTopologyCard title="SkipSymNet" :nodes="['Input','Skip Encoder','Symmetric Decoder','Attention','Output']" />
  </div>
  <el-card class="panel" style="grid-column:span 5"><template #header>实时监控</template>
    <el-descriptions :column="2" border>
      <el-descriptions-item label="Epoch">{{ ts.epoch }}/{{ ts.totalEpoch }}</el-descriptions-item><el-descriptions-item label="状态"><el-tag :type="ts.running?'warning':'info'">{{ ts.running?'running':'stopped' }}</el-tag></el-descriptions-item>
      <el-descriptions-item label="Train Loss">{{ ts.trainLoss.toFixed(4) }}</el-descriptions-item><el-descriptions-item label="Val Loss">{{ ts.valLoss.toFixed(4) }}</el-descriptions-item>
      <el-descriptions-item label="Val R²">{{ ts.valR2.toFixed(4) }}</el-descriptions-item><el-descriptions-item label="Best R²">{{ ts.bestR2.toFixed(4) }}</el-descriptions-item>
    </el-descriptions>
    <el-progress :percentage="Math.floor((ts.epoch/ts.totalEpoch)*100)" status="success" />
    <TrainingLogPanel :logs="ts.logs" />
  </el-card>
  <el-card class="panel" style="grid-column:span 12"><el-tabs><el-tab-pane label="Loss"><TrainingCurveChart kind="loss" /></el-tab-pane><el-tab-pane label="R²"><TrainingCurveChart kind="r2" /></el-tab-pane><el-tab-pane label="LR"><TrainingCurveChart kind="lr" /></el-tab-pane><el-tab-pane label="预测散点"><ScatterChart /></el-tab-pane><el-tab-pane label="残差"><ResidualChart /></el-tab-pane></el-tabs></el-card>
</div>
</template>
<script setup lang="ts">import { reactive } from 'vue';import { useTrainingStore } from '@/stores/training';import ModelTopologyCard from '@/components/ModelTopologyCard.vue';import TrainingLogPanel from '@/components/TrainingLogPanel.vue';import TrainingCurveChart from '@/components/TrainingCurveChart.vue';import ScatterChart from '@/components/ScatterChart.vue';import ResidualChart from '@/components/ResidualChart.vue';
const ts=useTrainingStore();const form=reactive({model:'SkipSymNet',batch:64,lr:'0.001',epochs:120,mixup:true});
</script>
