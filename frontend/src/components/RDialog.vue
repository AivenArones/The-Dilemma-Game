<script lang="ts" setup>
import { RButton, RDialog, RSpace } from 'roughness'
import { ref } from 'vue'
import { useNow, useElementHover } from '@vueuse/core'
import { useTemplateRef } from 'vue'

const now = useNow({ interval: 100 })


let open = ref(false)

function show() {
  open.value = true
}


const myHoverableElement = useTemplateRef('myHoverableElement')
const isHovered = useElementHover(() => myHoverableElement.value?.$el || null)
function drawAnimation() {
  if (isHovered.value) {
    now.value
  }
}

const myHoverableElement2 = useTemplateRef('myHoverableElement2')
const isHovered2 = useElementHover(() => myHoverableElement2.value?.$el || null)
function drawAnimation2() {
  if (isHovered2.value) {
    now.value
  }
}
const myHoverableElement3 = useTemplateRef('myHoverableElement3')
const isHovered3 = useElementHover(() => myHoverableElement3.value?.$el || null)
function drawAnimation3() {
  if (isHovered3.value) {
    now.value
  }
}
const emit = defineEmits(['confirm'])

defineProps({
  choice: {
    type: String,
    default: 'This is a wired card component!'
  },
    counterpoint: {
    type: String,
    default: 'This is choice 1'
    },
})


</script>

<template>


  <RButton ref="myHoverableElement" :filled="open||isHovered" @draw="drawAnimation" style="width: 400px; height: 50px;" @click="show" >{{choice}}</RButton>

  <RDialog v-model:open="open" style="width: 75vh; height: 75vh; justify-content: center; align-self: center;margin-bottom: 0%;">
    <template #title>{{choice}}</template>
    <p>{{counterpoint}}</p>
    <h>Are you sure?</h>
    <template #footer>
        
      <RButton ref="myHoverableElement2" :filled="isHovered2" @draw="drawAnimation2" @click="open = false" >I'm not sure</RButton>
      <RButton ref="myHoverableElement3" :filled="isHovered3" @draw="drawAnimation3" @click="emit('confirm')"  >I'm sure</RButton>
    </template>
  </RDialog>
 


</template>

<style>
/* Render thicker borders for all buttons */
:root {


  --r-button-color: #000000 ;
  --r-card-color: #000000 ;
  --r-button-border-dash:none;
}


</style>