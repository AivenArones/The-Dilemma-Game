<script setup>
import {RButton} from 'roughness'
import {ref, useTemplateRef, computed} from 'vue'
import { Send } from 'lucide-vue-next'
import Grid from "../components/Grid.vue";
import router from "@/router/index.js";
import {useElementHover, useNow} from "@vueuse/core";
import {store} from "@/store.js";
// Go to next page
function goToNextPage() {
  // replace empty answers in store.js with default text to avoid issues in theReflection.vue using for loop
  if(store.reflectAndRevisitAnswer1.trim() === '') {
    store.reflectAndRevisitAnswer1 = "No answer provided"
  }
  if(store.reflectAndRevisitAnswer2.trim() === '') {
    store.reflectAndRevisitAnswer2 = "No answer provided"
  }
  if(store.reflectAndRevisitAnswer3.trim() === '') {
    store.reflectAndRevisitAnswer3 = "No answer provided"
   }

  router.push('/theReflection')
}


const now = useNow({ interval: 100 })




const myHoverableElement = useTemplateRef('myHoverableElement')
const isHovered = useElementHover(() => myHoverableElement.value?.$el || null)
function drawAnimation() {
  if (isHovered.value) {
    now.value
  }
}

const myHoverableElement2 = useTemplateRef('myHoverableElement2')
const isHovered2 = ref(false)


const questions = [
  store.reflectiveQuestion2,
  store.reflectiveQuestion3,
  store.reflectiveQuestion4,

]
// change questions
const currentQuestionIndex = ref(0)
const question = ref(questions[currentQuestionIndex.value])

const colors = ['#FDCAE1', '#CAFFBF', '#A0C4FF']
const currentColor = computed(() => colors[currentQuestionIndex.value])

// User input
const currentResponse = ref('')
const responses = ref([])  // Store all answers
let numberOfSubmissions = ref(0)

function handleSubmit() {
  // Save current answer
  numberOfSubmissions.value=numberOfSubmissions.value+1
  responses.value.push(currentResponse.value)
  console.log(currentResponse)
  // Reset input for next question
  currentResponse.value = ''

  if (currentQuestionIndex.value < questions.length - 1) {
    currentQuestionIndex.value++
    question.value = questions[currentQuestionIndex.value]
  } else {
    //store responses in correct order matching theReflection.vue
    store.reflectAndRevisitAnswer3 = responses.value[0]
    store.reflectAndRevisitAnswer1 = responses.value[1]
    store.reflectAndRevisitAnswer2 = responses.value[2]

    console.log("answer3",store.reflectAndRevisitAnswer3)
    console.log("answer1",store.reflectAndRevisitAnswer1)
    console.log("answer2",store.reflectAndRevisitAnswer2)
    // Finished reflection → go to next page
    goToNextPage()
  }

}


</script>
<link href='https://fonts.googleapis.com/css?family=Cabin Sketch' rel='stylesheet'></link>
<template>

  <div class="container">
    <div class="question">
      <h1>{{question}}</h1>
    </div>
    <div class="post-it-note" ref="myHoverableElement2" @mouseover="isHovered2=true" @mouseleave="isHovered2=false" :style="{ backgroundColor: currentColor }">
      <textarea v-model="currentResponse" class="post-it-input" placeholder="Type your response..." maxlength="700"></textarea>
      <div class="send-btn-row">
        <Send class="send-icon" @click="handleSubmit" />
      </div>
    </div>
    <Grid/>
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
