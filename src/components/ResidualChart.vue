<template><BaseEChart :option="option" /></template>
<script setup lang="ts">import { computed } from 'vue';import BaseEChart from './BaseEChart.vue';
const option = computed(()=>({tooltip:{trigger:'axis'},xAxis:{type:'category',data:Array.from({length:40}).map((_,i)=>i+1)},yAxis:{type:'value'},series:[{type:'bar',data:Array.from({length:40}).map(()=>Number(((Math.random()-.5)*0.8).toFixed(2))),itemStyle:{color:'#14B8A6'}}]}));
</script>
