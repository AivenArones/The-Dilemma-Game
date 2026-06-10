

<script setup>
import Grid from "@/components/Grid.vue";
import { watch } from 'vue'
import {annotate} from "rough-notation";
import {RMark, RSpace,RDialog, RButton} from 'roughness'
import {ref, useTemplateRef} from 'vue'

import router from "@/router/index.js";
import {useElementHover, useNow} from "@vueuse/core";
import roughButton from "../components/roughButton.vue"


const now = useNow({ interval: 100 })
// // https://kids.kiddle.co/Utilitarianism - Reference
// https://helpfulprofessor.com/virtue-ethics-examples/
let open = ref(false)

const openedTabs = ref(new Set())

function show() {
  open.value = true
}

function goToNextPage() {
  router.push('/initialFrameworkAnalysis')
}

let crossOutUtil=ref(false)
let crossOutDeon=ref(false)
let crossOutVirtue=ref(false)
// Toggle Tab
let selectedTab = ref('Not')
function pickUtilitarianism(){
   selectedTab.value = 'Utilitarianism'
  openedTabs.value.add("Utilitarianism")
  crossOutUtil.value = true
  console.log(openedTabs.value.size)
}

function pickDeontology(){
   selectedTab.value = 'Deontology'
  openedTabs.value.add("Deontology")
  crossOutDeon.value = true
  console.log(openedTabs.value.size)
}

// Note: wired-tabs did not allow spaces for wired-tab names, so underscore was added
function pickVirtueEthics(){
   selectedTab.value = 'Virtue'
  openedTabs.value.add("Virtue Ethics")
  crossOutVirtue.value = true
  console.log(openedTabs.value.size)
}

function toggleTabToNull(){
  selectedTab.value = 'Not'

}

// reset counters
function resetEverything(){
  open.value=false
  open2.value=false
  openedTabs.value.clear()
  crossOutVirtue.value=false
  crossOutDeon.value=false
  crossOutUtil.value=false
  toggleTabToNull()
}



// use watch to keep track of how many tabs user clicks
watch(
    () => openedTabs.value.size,
    (size) => {
      if (size === 3) {
        show()
      }

    }
)


// Function that after clicking x and investigating all boxes, user is prompted to enter next page
let open2 = ref(false)
function show2() {
  open2.value = true
}
function promptToGoNextPage(){

    show2()
}

</script>
<link href='https://fonts.googleapis.com/css?family=Cabin Sketch' rel='stylesheet'></link>
<template>

  <div class="container" >

    <Grid/>
    <div class="question" style="font-family: 'Comic Sans MS'">Consider Your Decisions and These Frameworks</div>
    <RDialog :closable = false v-if="open2">
        That's just a brief understanding of the ethical frameworks at your disposal. Don't worry about memorizing them. It's more important that you start considering them when you make decisions. Ethical frameworks are just guidelines, ethical decision making is a process, a skill to be exercised.
      <template #footer>
        <roughButton
            text="I need to read them again"
            width="400px"
            @click="resetEverything"
        />
        <roughButton
            text="I'm ready to go to the next stage"
            width="400px"
            @click="goToNextPage"
        />
      </template>
    </RDialog>
    <RSpace>
    <roughButton
        v-if="!crossOutUtil"
        text="Utilitarianism"
        width="400px"
        @click="pickUtilitarianism"
    />
      <!-- Crossed-out version AFTER click -->
      <RMark
          v-if="crossOutUtil"
          tag="div"
          style="--r-mark-color: #000000;"
          :annotate="annotate"

          :annotation-config="{type: 'strike-through', animationDuration: 500,strokeWidth:0.9,iterations:5}"

      >
        <roughButton
            text="Utilitarianism"
            width="400px"
            @click="pickUtilitarianism"
        />
      </RMark>


    <roughButton
        v-if="!crossOutDeon"
        text="Deontology"
        width="400px"
        @click="pickDeontology"
    />
      <!-- Crossed-out version AFTER click -->
      <RMark
          v-if="crossOutDeon"
          tag="div"
          style="--r-mark-color: #000000;"
          :annotate="annotate"

          :annotation-config="{type: 'strike-through', animationDuration: 500,strokeWidth:0.9,iterations:5}"

      >
        <roughButton
            text="Deontology"
            width="400px"
            @click="pickDeontology"
        />
      </RMark>




    <roughButton
        v-if="!crossOutVirtue"
        text="Virtue Ethics"
        width="400px"
        @click="pickVirtueEthics"
    />
      <!-- Crossed-out version AFTER click -->
      <RMark
          v-if="crossOutVirtue"
          tag="div"
          style="--r-mark-color: #000000;"
          :annotate="annotate"

          :annotation-config="{type: 'strike-through', animationDuration: 500,strokeWidth:0.9,iterations:5}"

      >
        <roughButton
            text="Virtue Ethics"
            width="400px"
            @click="pickVirtueEthics"
        />
      </RMark>
    </RSpace>

      <wired-tab :open = "open" name="Utilitarianism" :selected="selectedTab" style="font-family:'Comic Sans MS'"  v-if="selectedTab === 'Utilitarianism'">


        <RSpace style ="margin-bottom: -20px">
        <h4 >Utilitarianism</h4>
          <RMark v-if="open" tag="button"   class="close-btn"  :annotate="annotate"  :annotation-config="{   type: 'box'}"@click="show2"style="--r-mark-color: #000000;">
            x
          </RMark>

          <button v-if="!open" class="close-btn" @click="toggleTabToNull">x</button>


        </RSpace>
        <p>
          Utilitarianism is a way to figure out if something is good or bad. It suggests that the best choice is always the one that leads to the most happiness and the least sadness for everyone affected. Think of it like a math problem where you're trying to get the highest score for overall happiness.
        </p>
        <p>
          When you're trying to decide what to do, a utilitarian would ask:
        </p>
        <ul>
          <li>What are all the possible actions I could take?</li>
          <li>For each action, who will be affected?</li>
          <li>How much happiness or sadness will each person experience because of this action?</li>
        </ul>
        <p>
          After thinking about all these things, the action that creates the most total happiness is considered the right one.
        </p>



      </wired-tab>
      <wired-tab name="Deontology" :selected="selectedTab" style="font-family:'Comic Sans MS'" v-if="selectedTab === 'Deontology'" >
        <RSpace style ="margin-bottom: -20px">
          <h4 >Deontology</h4>
          <RMark v-if="open" tag="button"   class="close-btn"  :annotate="annotate"  :annotation-config="{   type: 'box',}"@click="show2"style="--r-mark-color: #000000;">
            x
          </RMark>

          <button v-if="!open" class="close-btn" @click="toggleTabToNull">x</button>

        </RSpace>
        <p>
          Deontology is a way of thinking about what makes an action right or wrong. The main idea is that some actions are right or wrong based on a set of rules, not the consequences.
        </p>
        <p>
          When you're trying to decide what to do, a deontologist would say:
        </p>
        <ul>
          <li>People should act out of duty.</li>
          <li>Why you did something is more important than what happened.</li>
        </ul>
        <p>
          Before you do something, ask yourself: "What if everyone in the world did this?" For example, if you consider making a promise you know you can't keep, imagine a world where everyone did that. In that world, promises would be meaningless.
        </p>
      </wired-tab>
      <wired-tab name="Virtue" :selected="selectedTab" style="font-family:'Comic Sans MS'"  v-if="selectedTab === 'Virtue'" >
        <RSpace style ="margin-bottom: -20px">
          <h4 >Virtue Ethics</h4>
          <RMark v-if="open" tag="button"   class="close-btn"  :annotate="annotate"  :annotation-config="{   type: 'box',}"@click="show2" style="--r-mark-color: #000000;">
            x
          </RMark>

          <button v-if="!open" class="close-btn" @click="toggleTabToNull">x</button>
        </RSpace>
        <p>
          Virtue ethics looks at a person's character rather than their specific actions.
          Thinking like this means thinking about your virtues, the character traits that enable us to live virtuously. Honesty, courage and compassion are examples of virtues.
        </p>
        <p>
          When you're trying to decide what to do, a virtue ethicist believe:
        </p>
        <ul>
          <li>Humans should act in ways that seek purpose and meaning</li>
          <li>Always do the action that is honest, courageous and compassionate </li>
          <li>Before making a decision, consider if it is what an honest, courageous and compassionate person would do</li>
        </ul>
      </wired-tab>

  </div>
</template>

<style scoped>
.container {
  height:100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background-color: #85767611;
  position: relative;
  overflow: hidden; 
}

.content {
 
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.question {
  text-align: center;
  margin-bottom: 2%;
  font-size: 25px;
  max-width: 50%;
font-family:'Comic Sans MS'
}

.question h1 {
  font-size: 30px;
  font-family:  cursive;
  margin: 0;
}




.close-btn {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  font-family:"Comic Sans MS";
  /* absolutely position instead of margin, avoid overflowing container */
  position: absolute;
  top: 10px;
  right: 10px;
  margin: 0;
}

</style>
