<template>
  <div>
    <el-card class="panel" style="margin-bottom:12px"><h2>欢迎回来，农谱实验室</h2><p>最近最优实验推荐：SkipSymNet_SNV_SG_v3（R²=0.963）</p></el-card>
    <div class="card-grid" style="margin-bottom:12px">
      <div v-for="s in stats" :key="s.key" style="grid-column:span 2"><StatCard :metric="s" /></div>
    </div>
    <div class="card-grid">
      <el-card class="panel" style="grid-column:span 6"><template #header>训练曲线</template><TrainingCurveChart kind="loss" /></el-card>
      <el-card class="panel" style="grid-column:span 6"><template #header>测试集预测散点图</template><ScatterChart /></el-card>
      <el-card class="panel" style="grid-column:span 6"><template #header>残差分布图</template><ResidualChart /></el-card>
      <el-card class="panel" style="grid-column:span 6"><template #header>模型排行榜</template><el-table :data="experiments"><el-table-column prop="name" label="实验"/><el-table-column prop="r2" label="R²"/><el-table-column prop="rmse" label="RMSE"/></el-table></el-card>
    </div>
  </div>
</template>
<script setup lang="ts">
import StatCard from '@/components/StatCard.vue';
import TrainingCurveChart from '@/components/TrainingCurveChart.vue';
import ScatterChart from '@/components/ScatterChart.vue';
import ResidualChart from '@/components/ResidualChart.vue';
import { dashboardStats, experiments } from '@/mock/data';
const stats = dashboardStats;
</script>
