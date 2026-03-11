<template><BaseEChart :option="option" /></template>
<script setup lang="ts">
import { computed } from 'vue';
import BaseEChart from './BaseEChart.vue';
const props = defineProps<{ kind: 'loss'|'r2'|'lr'; points?: number[] }>();
const option = computed(() => ({ tooltip: { trigger: 'axis' }, xAxis: { type: 'category', data: Array.from({length:30}).map((_,i)=>i+1) }, yAxis: { type: 'value' }, series: [{
  type: 'line', smooth: true, name: props.kind.toUpperCase(),
  data: props.points || Array.from({length:30}).map((_,i)=> props.kind==='loss'?0.9-i*0.02+Math.random()*0.03: props.kind==='r2'?0.75+i*0.006+Math.random()*0.01: 0.001*Math.pow(0.95,i))
}] }));
</script>
