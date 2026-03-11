<template><BaseEChart :option="option" /></template>
<script setup lang="ts">import { computed } from 'vue';import BaseEChart from './BaseEChart.vue';
const option = computed(()=>({tooltip:{},xAxis:{name:'实测值'},yAxis:{name:'预测值'},series:[{type:'scatter',symbolSize:8,data:Array.from({length:60}).map(()=>{const x=10+Math.random()*8;return [x,x+(Math.random()-.5)*.8];})}]}));
</script>
