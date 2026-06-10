<script setup>
import inputField from "../components/RInput.vue"
import {RBox, RButton, RInput} from 'roughness'
import {ref, useTemplateRef} from 'vue'
import { Send } from 'lucide-vue-next'
import Grid from "../components/Grid.vue";
import router from "@/router/index.js";
import {useElementHover, useNow} from "@vueuse/core";
import {store} from "@/store.js";


let question = store.reflectiveQuestion1;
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
  if(answer.value.trim() === '') {
    answer.value = "No answer provided"
  }
  store.initialReflectionAnswer=answer
  console.log('Stored answer:', store.initialReflectionAnswer)
  router.push('/learnAboutFrameworks')

}

</script>
<link href='https://fonts.googleapis.com/css?family=Cabin Sketch' rel='stylesheet'></link>
<template>
 <Grid/>
  <div class="container">
    <div class="question">
      <h1>{{question}}</h1>
    </div>
    <div class="post-it-note" ref="myHoverableElement2" @mouseover="isHovered2=true" @mouseleave="isHovered2=false">
      <textarea v-model="answer" class="post-it-input" placeholder="Type your response..." maxlength="700"></textarea>
      <div class="send-btn-row">
        <Send class="send-icon" @click="goToNextPage" />
      </div>
    </div>

<!---
    <RBox color="custom-box" :filled="isHovered2"  ref="myHoverableElement2" @draw="drawAnimation2" style="width: 60%; height: 30%; display: flex; flex-direction: column; justify-content: center; align-items: center;">    <inputField v-model="answer"/>
      <RButton color = "primary" ref="myHoverableElement" :filled="isHovered" @draw="drawAnimation" @click = "goToNextPage">Submit</RButton>
    </RBox>
-->
   
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  height:100vh;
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

/* post-it note styling */
.post-it-note {
  background-color: #FFEAA7;
  padding: 20px;
  width: 60%;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  box-shadow: 3px 3px 8px rgba(0,0,0,0.2);
  transform: rotate(-1deg);
  transition: transform 0.2s;
}
.post-it-note:hover {
  transform: rotate(0deg) scale(1.02);
}
.post-it-input {
  width: 100%;
  height: 100%;
  border: none;
  background: transparent;
  resize: none;
  outline: none;
  font-family: 'Comic Sans MS', cursive, sans-serif;
  font-size: 0.9em;
}

.send-btn-row {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
}

.send-icon {
  cursor: pointer;
  color: #555;
  transition: color 0.2s, transform 0.2s;
}

.send-icon:hover {
  color: #222;
  transform: scale(1.2);
}
</style>
