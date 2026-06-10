<script setup>
import { RButton } from "roughness"
import { ref } from "vue"
import { useNow, useElementHover } from "@vueuse/core"
import { useTemplateRef } from "vue"

// Props
defineProps({
  text: {
    type: String,
    required: true
  },
  width: {
    type: String,
    default: "400px"
  },
  height: {
    type: String,
    default: "50px"
  },
  filledOnHover: {
    type: Boolean,
    default: true
  }
})

// emit click event
const emit = defineEmits(["click"])

const now = useNow({ interval: 100 })

const buttonRef = useTemplateRef("buttonRef")
const isHovered = useElementHover(() => buttonRef.value?.$el || null)

function drawAnimation() {
  if (isHovered.value) now.value
}


function handleClick() {
  emit("click")
}
</script>

<template>

<!-- Go Back Button (not hovered) -->
  <RButton
      v-if="text === 'Go Back' && !isHovered"
      ref="buttonRef"
      :filled="false"
      @draw="drawAnimation"
      :style="{
    width,
    height,
    '--r-button-color': '#000000',

  }"
      @click="handleClick"
  >
    {{ text }}
  </RButton>

  <!-- Go Back Button (hovered) -->
  <RButton
      v-else-if="text === 'Go Back' && isHovered"
      ref="buttonRef"
      :filled="true"
      @draw="drawAnimation"
      :style="{
    width,
    height,
    '--r-button-color': '#ff4d4f',
  }"
      @click="handleClick"
  >
    {{ text }}
  </RButton>


  <!-- satisfied button (not hovered) -->
  <RButton
      v-if="text === 'I am satisfied with my decision' && !isHovered"
      ref="buttonRef"
      :filled="false"
      @draw="drawAnimation"
      :style="{
    width,
    height,
    '--r-button-color': '#000000',

  }"
      @click="handleClick"
  >
    {{ text }}
  </RButton>

  <!-- satisfied Button (hovered) -->
  <RButton
      v-else-if="text === 'I am satisfied with my decision' && isHovered"
      ref="buttonRef"
      :filled="true"
      @draw="drawAnimation"
      :style="{
    width,
    height,
    '--r-button-color': '#50C878',
  }"
      @click="handleClick"
  >
    {{ text }}
  </RButton>

<!-- Anything Else ---->

  <!-- satisfied button (not hovered) -->
  <RButton
      v-else-if="text != 'I am satisfied with my decision' && text != 'Go Back' &&!isHovered"
      ref="buttonRef"
      :filled="false"
      @draw="drawAnimation"
      :style="{
    width,
    height,


  }"
      @click="handleClick"
  >
    {{ text }}
  </RButton>


  <RButton
      v-else-if="text != 'I am satisfied with my decision' && text != 'Go Back' &&isHovered"
      ref="buttonRef"
      :filled="true"
      @draw="drawAnimation"
      :style="{
    width,
    height,

  }"
      @click="handleClick"
  >
    {{ text }}
  </RButton>
</template>

<style>
:root {
  --r-button-color: #000000;
  --r-button-border-dash: none;
}
</style>
