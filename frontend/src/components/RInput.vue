<script setup>
    
import { RInput } from 'roughness'
import { ref } from 'vue'

import { useNow, useElementHover } from '@vueuse/core'
import { useTemplateRef } from 'vue'
import router from "@/router/index.js";
const props = defineProps({
  nextPage: {
    type: String,
    required: false
  },
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const handleInput = (e) => {
  emit('update:modelValue', e.target.value)
  //console.log("This is the Input stored and what is emitted: ")
 // console.log(e.target.value)
}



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
let isTyping = ref(false)
function drawAnimation2() {
  if (isHovered2.value) {
    now.value
  }
}

</script>

<template>

 

  <RInput 
    placeholder="Enter your thoughts here..." 
    :lines="3" 
    :value="modelValue"
    @input="handleInput"
    style="width: 90%;margin-bottom:2%;--r-input-border-dash: none;"
  />


</template>

<style scoped>


.container {

  width: 100%;
  height:95vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background-color: #85767611;
}

.content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

</style>
