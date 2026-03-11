<template>
<el-drawer v-model="visible" title="双实验对比" size="55%">
  <el-descriptions :column="2" border>
    <el-descriptions-item label="实验A">SkipSymNet_SNV_SG_v3</el-descriptions-item>
    <el-descriptions-item label="实验B">MultiFeatureCNN_Derivative2</el-descriptions-item>
    <el-descriptions-item label="参数差异">A启用PINN + MixUp</el-descriptions-item>
    <el-descriptions-item label="指标差异">R² +0.019, RMSE -0.035</el-descriptions-item>
  </el-descriptions>
</el-drawer>
</template>
<script setup lang="ts">
const visible = defineModel<boolean>({ default: false });
</script>
