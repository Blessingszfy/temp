<template>
<el-drawer v-model="visible" title="样本详情" size="40%">
  <el-descriptions :column="1" border>
    <el-descriptions-item label="样本ID">{{ sampleId }}</el-descriptions-item>
    <el-descriptions-item label="说明">该样本在 1450nm 附近出现异常吸收峰。</el-descriptions-item>
  </el-descriptions>
</el-drawer>
</template>
<script setup lang="ts">
const visible = defineModel<boolean>({ default: false });
defineProps<{ sampleId: string }>();
</script>
