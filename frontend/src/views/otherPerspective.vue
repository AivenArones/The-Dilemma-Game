<script setup>
import RDialog from "../components/Rdialog2.vue";
import Grid from "../components/Grid.vue";
import { RSpace, RDialog as RInfoDialog } from 'roughness';
import { ref } from 'vue'
import { useRouter } from "vue-router";
import { store } from "@/store.js"
import { Info } from 'lucide-vue-next'
const router = useRouter();
const openInfo = ref(false)

function goToNextPage() {
  router.push('/reflectAndRevisit')
}

function chooseOtherPerspectiveChoice1(){
  store.chosenOtherPerspectiveAnswer = 'choice1'
  store.otherPerspectiveChoice1Counter+=1 // increment counter
  router.push('/reflectAndRevisit')

}
function chooseOtherPerspectiveChoice2(){
  store.chosenOtherPerspectiveAnswer = 'choice2'

  store.otherPerspectiveChoice2Counter+=1 // increment counter
  router.push('/reflectAndRevisit')

}

function chooseOtherPerspectiveChoice3(){
  store.chosenOtherPerspectiveAnswer = 'choice3'

  store.otherPerspectiveChoice3Counter+=1 // increment counter

  router.push('/reflectAndRevisit')

}

const data = store.otherPerspective

const otherPerspective = ref(data.perspective)
const dilemma = ref(`Consider the scenario from the perspective of the ${data.perspective}. ${data.dilemma}`)

const choice1 = ref(data.choices[0].text)
const choice2 = ref(data.choices[1].text)
const choice3 = ref(data.choices[2].text)

const counterpoint1 = ref(data.choices[0].counterpoint)
const counterpoint2 = ref(data.choices[1].counterpoint)
const counterpoint3 = ref(data.choices[2].counterpoint)


</script>

<template>

  <div class="container">
    <Grid/>

    <RSpace vertical align="center" justify="center" class="content">

      <div class="title">
        <h1>{{otherPerspective}}</h1>
        <button class="info-btn" type="button" @click="openInfo = true" aria-label="Open perspective information">
          <Info :size="20" />
        </button>
      </div>

      <div class="description">
        <p>{{dilemma}}</p>
      </div>

      <RInfoDialog v-model:open="openInfo" style="width: 80vh;">
        <template #title>Reflecting from Another Perspective</template>
        <p>
          This section asks you to explore the dilemma from another perspective. It is important to understand the different perspectives involved in an ethical dilemma to make a well-informed decision. 
        </p>
        <p>
          Review each option and counterpoint before choosing what you believe is the right decision.
        </p>
      </RInfoDialog>

      <RSpace justify="center" :style="{ 'gap': '10px' }">
        <RDialog  :choice="choice1" :counterpoint="counterpoint1" @confirm="chooseOtherPerspectiveChoice1" />
        <RDialog :choice="choice2" :counterpoint="counterpoint2" @confirm="chooseOtherPerspectiveChoice2" />
        <RDialog :choice="choice3" :counterpoint="counterpoint3" @confirm="chooseOtherPerspectiveChoice3" />
      </RSpace>
    </RSpace>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  height:100vh;


  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #85767611;

}

:root {
  --r-dialog-color: #85767611;
}
.content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 2.5%;
}

.title h1 {
  font-size: 2.5em;
  margin: 0;
}

.info-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  appearance: none;
  cursor: pointer;
}

.info-btn:hover {
  background-color: #d0d0d0;
  border-radius: 20%;
}

.description {
  text-align: center;
  margin-bottom: 2.5%;
  font-size: 1.1em;
  max-width: 80%;
}

.description p {
  margin: 0;
}
</style>