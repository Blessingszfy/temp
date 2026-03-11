<template>
<div class="card-grid">
  <el-card class="panel" style="grid-column:span 8"><template #header>关键波段贡献曲线</template><SpectrumChart /></el-card>
  <el-card class="panel" style="grid-column:span 4"><template #header>物理区间解释</template><el-alert type="success" title="1450nm-1510nm 为蛋白质相关吸收区间" /><el-alert type="warning" title="去除 attention 后 R² 下降 0.021"/></el-card>
  <el-card class="panel" style="grid-column:span 6"><template #header>样本级解释面板</template><ResidualChart /></el-card>
  <el-card class="panel" style="grid-column:span 6"><template #header>波长热力图 / 特征贡献</template><RadarCompareChart /></el-card>
</div>
</template>
<script setup lang="ts">import SpectrumChart from '@/components/SpectrumChart.vue';import ResidualChart from '@/components/ResidualChart.vue';import RadarCompareChart from '@/components/RadarCompareChart.vue';</script>
