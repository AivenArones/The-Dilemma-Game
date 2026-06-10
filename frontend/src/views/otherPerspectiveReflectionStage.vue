<script setup>
import inputField from "../components/RInput.vue"
import {RBox, RButton, RInput} from 'roughness'
import {ref, useTemplateRef} from 'vue'
import Grid from "../components/Grid.vue";
import {store} from "@/store.js";

import {useElementHover, useNow} from "@vueuse/core";
import { useRouter } from "vue-router";
const router = useRouter();


let question = ref('How does seeing the world from the perspective of the victim change the dilemma?');
const answer = ref('')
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

function goToNextPage() {
  store.otherPerspectiveAnswer=answer
  console.log(store.otherPerspectiveAnswer)
  router.push('/reflectAndRevisit')


}

</script>
<link href='https://fonts.googleapis.com/css?family=Cabin Sketch' rel='stylesheet'></link>
<template>

  <div class="container">
    <div class="question">
      <h1>{{question}}</h1>
    </div>
    <RBox 
      ref="myHoverableElement2" 
      @draw="drawAnimation2" 
      style="width: 60%; height: 30%; display: flex; flex-direction: column; justify-content: center; align-items: center; --r-box-fill-color: #FDCAE1;"
      filled
    >
      <inputField v-model="answer"/>
      <RButton ref="myHoverableElement" :filled="isHovered" @draw="drawAnimation" @click = "goToNextPage">Submit</RButton>
    </RBox>

    <Grid/>
  </div>
</template>

<style scoped>
.container {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background-color: #85767611;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

.content {
  width: 100%;
  
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.question {
  text-align: center;
  margin-bottom: 2.5%;
  max-width: 50%;
}

.question h1 {
  font-size: 30px;
  font-family:  cursive;
  margin: 0;
}

</style>
