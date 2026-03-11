<template>
<div class="card-grid">
  <div v-for="m in models" :key="m.id" style="grid-column:span 4">
    <el-card class="panel"><template #header>{{ m.name }} <el-tag v-if="m.status==='best'" type="success">最优模型</el-tag></template>
      <p>参数量 {{ m.params }} | FLOPs {{ m.flops }}</p><p>训练时长 {{ m.trainTime }} | R² {{ m.r2 }}</p>
      <el-button @click="drawer=true">详情</el-button><el-button>下载模型</el-button><el-button type="primary">设为部署</el-button><el-button type="danger">删除</el-button>
    </el-card>
  </div>
  <el-drawer v-model="drawer" title="模型详情"><el-descriptions border :column="1"><el-descriptions-item label="摘要">SkipSymNet_v3.2 在多作物测试集表现稳定。</el-descriptions-item></el-descriptions></el-drawer>
</div>
</template>
<script setup lang="ts">import { ref } from 'vue';import { modelRepo as models } from '@/mock/data';const drawer=ref(false);</script>
