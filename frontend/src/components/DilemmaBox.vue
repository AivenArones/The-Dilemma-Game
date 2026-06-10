<script setup>
import { ref } from 'vue'
import { RBox } from 'roughness'
import { useElementHover, useNow } from '@vueuse/core'

const props = defineProps({
  dilemma: {
    type: Object,
    required: true
  }
})
const emit = defineEmits(['navigate'])

const boxRef = ref(null)
const isHovered = useElementHover(() => boxRef.value?.$el || null)
const now = useNow({ interval: 100 })

function drawAnimation() {
  if (isHovered.value) now.value
}

function handleClick() {
  emit('navigate', props.dilemma)
}
</script>

<template>
  <RBox
    ref="boxRef"
    class="dilemma-box"
    :filled="isHovered"
    @draw="drawAnimation"
    @click="handleClick"
  >
    <h2 class="dilemma-title">{{ dilemma.title }}</h2>
    <p class="dilemma-description">{{ dilemma.description }}</p>
  </RBox>
</template>

<style scoped>
.dilemma-box {
  width: 100%;
  height: 250px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.dilemma-box:hover {
  transform: translateY(-4px) rotate(-0.5deg);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
.dilemma-title {
  font-family: 'Comic Sans MS', cursive;
  font-size: 1.8rem;
  margin-bottom: 15px;
}
.dilemma-description {
  flex-grow: 1;
  line-height: 1.6;
  margin-bottom: 20px;
}
</style>