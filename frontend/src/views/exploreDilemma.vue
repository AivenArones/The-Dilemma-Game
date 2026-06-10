<script setup>
import Grid from "../components/Grid.vue"
import RDialog2 from "../components/Rdialog2.vue"
import { RSpace } from "roughness"
import roughButton from "../components/roughButton.vue"
import { ref, computed } from "vue"
import { useRouter } from 'vue-router'
import {store} from "@/store.js";
import { WiredDivider } from 'wired-elements';
import {useSpeechSynthesis} from '@/components/speechSynthesis.js'
const { speak, stop } = useSpeechSynthesis()
const router = useRouter()



// Dilemma Tree Interaction Functions
const dilemmaTree = store.dilemmaTree

// Sync to store once on load
if (dilemmaTree && dilemmaTree.otherPerspective) {
  store.otherPerspective = dilemmaTree.otherPerspective
}

const interactionHistory = ref([])
const currentNode = ref(dilemmaTree || {})
const historyStack = ref([])
const canGoBack = computed(() => historyStack.value.length > 0)

// card animate in animations from gsap
import {  watch, nextTick } from 'vue'
import gsap from 'gsap'

function animateIn() {
  nextTick(() => {
    // Reset elements to visible state before animating
    gsap.set('.title, .description', {opacity: 1, y: 0})
    gsap.set('.r-button, wired-button, button', {opacity: 1, y: 0})

    // Kill any previous tweens to avoid stacking
    gsap.killTweensOf('.title, .description')
    gsap.killTweensOf('.r-button, wired-button, button')

    // Animate in
    gsap.from('.title, .description', {
      y: 8,
      opacity: 0,
      duration: 0.35,
      ease: 'power2.out',
      stagger: 0.1
    })

    gsap.from('.r-button, wired-button, button', {
      y: 8,
      opacity: 0,
      duration: 0.35,
      delay: 0.15,
      ease: 'power2.out',
      stagger: 0.06
    })
  })
}

// Watch for node changes to trigger animations
watch(currentNode, () => {
  animateIn()
})

animateIn() // initial animation on page load

// function to build mermaid diagram from interaction history
function buildMermaidDiagram(stack) {
  if (!stack || stack.length === 0) return "";

  const edges = [];
  for (let i = 0; i < stack.length - 1; i++) {
    edges.push([stack[i].value, stack[i + 1].value]);
  }

  const unique = new Set();
  stack.forEach(item => unique.add(item.value));

  const idMap = {};
  let n = 1;
  unique.forEach(label => {
    idMap[label] = `N${n}`;
    n++;
  });

  let out = "flowchart TD\n";
  unique.forEach(label => {
    out += idMap[label] + '["' + label + '"]\n';
  });

  for (let i = 0; i < edges.length; i++) {
    const id1 = idMap[edges[i][0]];
    const id2 = idMap[edges[i][1]];
    out += id1 + " --> " + id2 + "\n";
  }

  return out;
}

// function to add to interaction stack
function addToInteractionStack(value){
  if(value !== undefined){
    interactionHistory.value.push({ value })

    // Update store arrays
    store.moralStateArr = interactionHistory.value.map(item => item.value)

    // Generate and store new mermaid diagram
    const mermaidString = buildMermaidDiagram(interactionHistory.value)
    store.mermaidDiagramStates.push(mermaidString)

    /*
    console.log(mermaidString)
    console.log("-------------------------------------------------")
    interactionHistory.value.forEach((entry, index) => {
      console.log(index, entry)
    })
    */

  }
}

// function to handle user choice
function handleChoice(choice) {
  historyStack.value.push(currentNode.value) // push choice to historyStack

  currentNode.value = choice.consequence // update currentNode to the consequence

  // the current node is a conclusion if the choices array is empty
  if(currentNode.value.choices.length === 0){
    addToInteractionStack("Conclusion: " + choice.consequence.description)

  }
  // if the choices array in the current node is not empty, then the node is a consequence
  else {
    addToInteractionStack("Consequence: " + choice.consequence.description)
  }

  //changeSpeakField()
}

// function to go back to previous node
function goBack() {
  if (historyStack.value.length === 0) return

  currentNode.value = historyStack.value.pop()

  if(historyStack.value.length > 0){
    addToInteractionStack('Consequence: ' + currentNode.value.description)
  } else {
    addToInteractionStack('Root: ' + currentNode.value.title)
  }

  changeSpeakField()
}

// function to go to reflection page after user is satisfied with their decision
function goToReflection() {

  // only record the conclusion count when the user is satisfied
  if (currentNode.value && (!currentNode.value.choices || currentNode.value.choices.length === 0)) {
    registerConclusion(currentNode.value.title)
  }

  store.moralStateArr = interactionHistory.value.map(item => item.value)

  router.push('/reflection')
}

// dialog box closed handler
function closedDialogBoxHandler(){
  const currConsequence = currentNode.value.description
  if(historyStack.value.length > 0){
    addToInteractionStack('Consequence: ' + currConsequence)
  } else {
    addToInteractionStack('Root: ' + currentNode.value.title)
  }
}

addToInteractionStack('Root: ' + currentNode.value.title)

function changeSpeakField(){
  let narration = ""
  if (currentNode.value.description) {
    narration += currentNode.value.description
  }

  if (currentNode.value.choices && currentNode.value.choices.length > 0) {
    currentNode.value.choices.forEach((choice, index) => {
      narration += " Option " + (index + 1) + "... " + choice.text + "..."
    })
  }

  store.speakThis = narration
}

changeSpeakField()


// endings handler
const reachedEndings = ref([])

function registerConclusion(conclusionTitle) {
  // prevent double-counting
  if (reachedEndings.value.includes(conclusionTitle)) return

  // track session ending
  reachedEndings.value.push(conclusionTitle)
  store.reachedEndings = [...reachedEndings.value]

  // update conclusion counters
  const conclusion = dilemmaTree.conclusions.find(c => c.title === conclusionTitle)

  if (conclusion) {
    conclusion.count++
  }

  // update conclusion count in store.js
  store.conclusions = dilemmaTree.conclusions.map(c => ({
  title: c.title,
  count: c.count
 }))
}


</script>

<template>

  <div class="container">
    
    <RSpace vertical align="center" justify="center" class="content">
      <div v-if="!canGoBack" class="title">
        <h1>{{ currentNode.title }}</h1>
      </div>

      <div v-if="currentNode.choices.length !== 0 && canGoBack">
        <h1>Consequence</h1>
      </div>

      <div v-if="!currentNode.choices || currentNode.choices.length === 0">
        <h1>Conclusion Reached - {{currentNode.title}}</h1>
                     
      </div>

      <div class="description">

        <p>{{ currentNode.description }}</p>
      </div>

      <RSpace justify="center" :style="{ gap: '10px' }">
        <RDialog2
            v-for="(choice, index) in currentNode.choices"
            :key="index"
            :choice="choice.text"
            :counterpoint="choice.counterpoint"
            @confirm="handleChoice(choice)"
            @open="addToInteractionStack('Considered Choice: ' + choice.text)"
            @closed="closedDialogBoxHandler()"
        />
      </RSpace>

      <RSpace>
        <roughButton v-if="canGoBack"
                     text="Go Back"
                     width="400px"
                     @click="goBack"
        />

        <div v-if="!currentNode.choices || currentNode.choices.length === 0">
          <roughButton
              text="I am satisfied with my decision"
              width="400px"
              @click="goToReflection"
          />
        </div>
      </RSpace>
    </RSpace>
    <Grid/>
  
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #85767611;
}

.content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.title {
  text-align: center;
  margin-bottom: 2.5%;
}

.description {
  text-align: center;
  margin-bottom: 2.5%;
  font-size: 1.1em;
  max-width: 80%;
}
</style>