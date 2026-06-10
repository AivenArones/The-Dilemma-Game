<script setup >
import { RButton, RDialog, RSpace,RPopover } from "roughness"
import { ref } from "vue"
import { useNow, useElementHover } from "@vueuse/core"
import { useTemplateRef } from "vue"

// define props
defineProps({
  choice: {
    type: String,
    required: true
  },
  counterpoint: {
    type: String,
    required: true
  }
})

const emit = defineEmits(["confirm", "open","closed"])

// button functions

const open = ref(false) // is button open

// function to show dialog box if open
function show() {
  open.value = true
  emit("open")
}

// confirm choice function if user presses i'm sure
function confirmChoice() {
  open.value = false
  emit("confirm")
}

// pressed go back
function notSureHandler(){
  open.value=false
  emit("closed")
}
const now = useNow({ interval: 100 })
// hover animation functions
const myHoverableElement = useTemplateRef("myHoverableElement")
const isHovered = useElementHover(() => myHoverableElement.value?.$el || null)

const myHoverableElement2 = useTemplateRef("myHoverableElement2")
const isHovered2 = useElementHover(() => myHoverableElement2.value?.$el || null)

const myHoverableElement3 = useTemplateRef("myHoverableElement3")
const isHovered3 = useElementHover(() => myHoverableElement3.value?.$el || null)

function drawAnimation() {
  if (isHovered.value) now.value
}
function drawAnimation2() {
  if (isHovered2.value) now.value
}
function drawAnimation3() {
  if (isHovered3.value) now.value
}
</script>

<template>
  <!-- Button component (choice) -->

  <RButton ref="myHoverableElement"
      :filled="open || isHovered"
      @draw="drawAnimation"
      style="width: 400px; height: 50px"
      @click="show"
  >
    {{ choice }}
  </RButton>

  <!-- Dialog box component (counterpoint) Note to self - added state manual to test -->
  <RDialog
      v-model:open="open"
      :closable="false"
      state="manual"
      style="width: 75vh; height: 75vh; justify-content: center; margin-bottom: 0%; "
  >
    <template #title>{{ choice }}</template>

    <RSpace vertical>
      <p>{{ counterpoint }}</p>
      <strong>Are you sure?</strong>
    </RSpace>

    <template #footer>
      <RButton
          ref="myHoverableElement2"
          :filled="isHovered2"
          @draw="drawAnimation2"
          @click="notSureHandler"
      >
        I'm not sure
      </RButton>

      <RButton
          ref="myHoverableElement3"
          :filled="isHovered3"
          @draw="drawAnimation3"
          @click="confirmChoice"
      >
        I'm sure
      </RButton>
    </template>
  </RDialog>
</template>

<style>
:root {
  --r-button-color: #000000;
  --r-card-color: #000000;
  --r-button-border-dash: none;
}
</style>
