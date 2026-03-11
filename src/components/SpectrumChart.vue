<template><BaseEChart :option="option" :height="height" /></template>
<script setup lang="ts">
import { computed } from 'vue';
import BaseEChart from './BaseEChart.vue';
const props = defineProps<{ seriesA?: number[]; seriesB?: number[]; height?: string }>();
const x = Array.from({ length: 30 }).map((_, i) => 900 + i * 40);
const option = computed(() => ({ tooltip: { trigger: 'axis' }, legend: { data: ['原始', '处理后'] }, xAxis: { type: 'category', data: x }, yAxis: { type: 'value' }, series: [
  { name: '原始', type: 'line', smooth: true, data: props.seriesA || x.map((_,i)=>1.2+Math.sin(i/4)*0.2+Math.random()*0.1) },
  { name: '处理后', type: 'line', smooth: true, data: props.seriesB || x.map((_,i)=>1.0+Math.sin(i/4)*0.12+Math.random()*0.06), areaStyle: {opacity:.1} }
]}));
</script>
