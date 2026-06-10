<script setup>
import RDialog from "../components/Rdialog2.vue";
import Grid from "../components/Grid.vue";
import { RSpace, RDialog as RInfoDialog } from 'roughness';
import { ref } from 'vue'
import { useRouter } from "vue-router";
import {store} from "@/store.js";
import { Info } from 'lucide-vue-next'
const router = useRouter();
const openInfo = ref(false)

function goToNextPageUtil() {
  // update store with ethical framework choices for framework analysis stage
  store.chosenFramework = 'Utilitarianism'; // Example, replace with actual chosen framework
  store.utilCount += 1; // Increment utilitarian count in store
  console.log(store.conclusions)
  console.log(store.reachedEndings)
  router.push('/otherPerspective')

}

function goToNextPageDeon() {
  // update store with ethical framework choices for framework analysis stage
  store.chosenFramework = 'Deontology'; // Example, replace with actual chosen framework
  store.deonCount += 1; // Increment deontological count in store
  console.log(store.conclusions)
  console.log(store.reachedEndings)
  router.push('/otherPerspective')

}

function goToNextPageVirtue() {
  // update store with ethical framework choices for framework analysis stage
  store.chosenFramework = 'Virtue Ethics'; // Example, replace with actual chosen framework
  store.virtueCount += 1; // Increment virtue count in store
  console.log(store.conclusions)
  console.log(store.reachedEndings)
  router.push('/otherPerspective')

}
let title = ref('What ethical framework best describes your choices?');

let choice1 = ref('Utilitarianism: For the greatest good');
let choice2 = ref('Deontology: Duty and rules guide my actions.');
let choice3 = ref('Virtue Ethics: Reflects my character and values.');

let counterpoint1 = ref('Utilitarianism judges actions solely by their outcomes, so the morally right action is the one that produces the makes the most people happy');
let counterpoint2 = ref('Deontology is about rules, an actional is right if it follows moral laws or duties, regardless of the consequences.');
let counterpoint3 = ref('Virtue Ethics focuses on your character rather than rules or outcomes, an action is right if it shows good character (honesty, kindness and bravery)');
</script>

<template>

  <div class="container">
    <Grid/>

    <RSpace vertical align="center" justify="center" class="content">

      <div class="title" :style="{ 'font-size': '40px' }">
        <p>{{title}}</p>
        <button class="info-btn" type="button" @click="openInfo = true" aria-label="Open framework information">
          <Info :size="20" />
        </button>
      </div>

      <RInfoDialog v-model:open="openInfo" style="width: 80vh;">
        <template #title>Ethical Frameworks</template>
        <p>
          An ethical framework is a set of ideas and principles that helps us determine what is right and wrong. It provides a way to think about ethical dilemmas and make decisions. 
        </p>
        <p>
          Open each option, then think back to the choices you made during the dilemma and choose the ethical framework that best describes your choices.
        </p>
      </RInfoDialog>


      <div class="triangle">
        <div class="top">
          <RDialog :choice="choice1" :counterpoint="counterpoint1" @confirm="goToNextPageUtil" />
        </div>
        <div class="bottom">
          <RDialog :choice="choice2" :counterpoint="counterpoint2" @confirm="goToNextPageDeon" />
          <RDialog :choice="choice3" :counterpoint="counterpoint3" @confirm="goToNextPageVirtue" />
        </div>
      </div>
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

.triangle {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.top {
  display: flex;
  justify-content: center;
}

.bottom {
  display: flex;
  justify-content: center;
  gap: 20px;
}
</style>
