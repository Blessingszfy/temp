<template><el-card><h4>{{ title }}</h4><div class="v">{{ value }}</div><small>{{ sub }}</small></el-card></template>
<script setup lang="ts">defineProps<{ title:string;value:string;sub:string }>();</script>
<style scoped>.v{font-size:24px;font-weight:700;margin:6px 0}</style>
