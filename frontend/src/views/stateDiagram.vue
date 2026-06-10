<script setup>
import AnimatedMermaidSlideshow from "../components/MermaidDiagram.vue";
</script>

<template>
  <div class="diagram-page">
        <Grid />
    <AnimatedMermaidSlideshow />
  </div>
</template>

<style scoped>
.diagram-page {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
    overflow: hidden; 
}
</style>