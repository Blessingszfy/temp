<template><div ref="el" class="chart" :style="{ height: props.height || '280px' }"></div></template>
<script setup lang="ts">
import * as echarts from 'echarts';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
const props = defineProps<{ option: echarts.EChartsOption; height?: string }>();
const el = ref<HTMLDivElement>(); let chart: echarts.ECharts | null = null;
onMounted(() => { if (!el.value) return; chart = echarts.init(el.value); chart.setOption(props.option); window.addEventListener('resize', resize); });
watch(() => props.option, (v) => chart?.setOption(v, true), { deep: true });
function resize() { chart?.resize(); }
onBeforeUnmount(() => { window.removeEventListener('resize', resize); chart?.dispose(); });
</script>
<style scoped>.chart{width:100%;}</style>
