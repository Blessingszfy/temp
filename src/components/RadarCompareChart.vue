<template><BaseEChart :option="option" /></template>
<script setup lang="ts">import { computed } from 'vue';import BaseEChart from './BaseEChart.vue';
const option = computed(()=>({legend:{data:['实验A','实验B']},radar:{indicator:[{name:'R²',max:1},{name:'RMSE',max:.4},{name:'MAE',max:.4},{name:'RPD',max:4},{name:'稳定性',max:1}]},series:[{type:'radar',data:[{value:[.96,.21,.17,3.2,.93],name:'实验A'},{value:[.94,.25,.19,2.9,.89],name:'实验B'}]}]}));
</script>
