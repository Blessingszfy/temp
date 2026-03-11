<template>
<div class="card-grid">
  <el-card class="panel" style="grid-column:span 12"><el-button type="primary">上传数据</el-button><el-button @click="mapVisible=true">字段映射</el-button><el-tag>数据健康评分 {{ ds.healthScore }}</el-tag></el-card>
  <div style="grid-column:span 3"><DatasetSummaryCard title="训练样本" value="8,960" sub="占比 70%" /></div>
  <div style="grid-column:span 3"><DatasetSummaryCard title="验证样本" value="2,560" sub="占比 20%" /></div>
  <div style="grid-column:span 3"><DatasetSummaryCard title="测试样本" value="1,320" sub="占比 10%" /></div>
  <div style="grid-column:span 3"><DatasetSummaryCard title="异常样本" value="126" sub="建议复核" /></div>
  <el-card class="panel" style="grid-column:span 6"><template #header>平均光谱曲线</template><SpectrumChart /></el-card>
  <el-card class="panel" style="grid-column:span 6"><template #header>PCA 异常检测</template><ScatterChart /><el-slider v-model="threshold" :max="100" /><el-button type="warning">确认剔除异常样本</el-button></el-card>
  <el-card class="panel" style="grid-column:span 12"><template #header>样本表格</template><el-table :data="ds.samples"><el-table-column prop="id" label="ID"/><el-table-column prop="crop" label="作物"/><el-table-column prop="protein" label="蛋白质"/><el-table-column><template #default="{row}"><el-button link @click="open(row.id)">详情</el-button></template></el-table-column></el-table></el-card>
  <SampleDetailDrawer v-model="detailVisible" :sample-id="sampleId" />
  <el-dialog v-model="mapVisible" title="字段映射"><el-form label-width="90"><el-form-item label="波长列"><el-input value="wavelength" /></el-form-item></el-form><template #footer><el-button type="primary">确认</el-button></template></el-dialog>
</div>
</template>
<script setup lang="ts">
import { ref } from 'vue';import { useDatasetStore } from '@/stores/dataset';import DatasetSummaryCard from '@/components/DatasetSummaryCard.vue';import SpectrumChart from '@/components/SpectrumChart.vue';import ScatterChart from '@/components/ScatterChart.vue';import SampleDetailDrawer from '@/components/SampleDetailDrawer.vue';
const ds = useDatasetStore(); const threshold = ref(68); const detailVisible = ref(false); const sampleId = ref('S-1000'); const mapVisible = ref(false);
const open=(id:string)=>{sampleId.value=id;detailVisible.value=true;};
</script>
