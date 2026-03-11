<template>
  <div class="layout">
    <AppSidebar />
    <div class="main">
      <AppHeader />
      <section class="workspace"><router-view /></section>
    </div>
  </div>
</template>
<script setup lang="ts">
import AppSidebar from '@/components/AppSidebar.vue';
import AppHeader from '@/components/AppHeader.vue';
</script>
<style scoped>.layout{display:flex;height:100vh;background:#f6f8fc}.main{flex:1;display:flex;flex-direction:column}.workspace{padding:16px;overflow:auto;flex:1}</style>
