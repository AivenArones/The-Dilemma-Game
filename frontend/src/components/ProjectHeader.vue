<script setup>
import { useRouter } from 'vue-router'
import Grid from "../components/Grid.vue"
import {RIcon, RButton, RSpace, RBox} from "roughness"
import roughButton from "../components/roughButton.vue"
import { RDrawer } from 'roughness'
import { Music, NotebookPen, Speech } from 'lucide-vue-next';
import { ref, onMounted } from 'vue'
import { watch } from "vue"
import { useSpeechSynthesis } from "./speechSynthesis.js"
import { store } from "../store.js"

const { speak, stop } = useSpeechSynthesis()

function speakFromStore() {
  if (!store.speakThis || typeof store.speakThis !== "string") return

  speak(store.speakThis)
}

// Audio Functions

let bgMusic = null
// toggle background music
function toggleBackgroundMusic() {
  if (!bgMusic) return

  if (bgMusic.paused) {
    bgMusic.play()
  } else {
    bgMusic.pause()
  }
}
onMounted(() => {


  // background music (persistent)
  bgMusic = new Audio('/src/components/audio/bossaNova.mp3')
  bgMusic.loop = true
  bgMusic.volume = 0.4

  document.addEventListener('click', () => {


    audio.currentTime = 0
    audio.play()
  })
})

// Info Drawer Functions
let bottomOpen = ref(false)
function showDrawer() {
  bottomOpen.value = true
}

// Info cards for the info drawer (hardcoded)
const cards = [
  { title: 'Ethical Thinking', subtext: 'The act of identifying ethical issues in different situations, describing the ethical considerations involved in each choice, and giving reasons that takes into account each of those ethical considerations. It is a skill that is best learned through action.' },
  { title: 'Ethical Dilemma', subtext: 'Problems that can not be solved with just facts and rules. You have to think about what is right or wrong and how each choice affects the rights and dignity of other people. They force you to make a choice between moral principles and your beliefs.' },
  { title: 'Ethical Framework', subtext: 'Theories that provides ideas, principles and guidelines to help determine what is morally right and wrong. They can be used when confronted by ethical dilemmas to make a correct choice. They are tools that can be used to help you make an ethical decision.' }
]


// Music Drawer Functions
let bottomOpen2 = ref(false)

function showDrawer2() {
  bottomOpen2.value = true
}
const router = useRouter()

const goTo = (page) => {
  console.log(`Navigating to ${page}`)
  if (page === 'home') {
    router.push('/')
  }

}


</script>

<template>

  <header class="project-header">

    <Grid/>




    <div class="nav-container">
      <NotebookPen
          :size="25"
          :stroke-width="1.2"
          absoluteStrokeWidth
          class="nav-icon-info"
          @click="showDrawer"
      />
      <!-- Info Drawer-->
      <RDrawer v-model:open="bottomOpen" side="left" style="width: 30vw; margin-left: 0;" >
        <div class="definitions-panel">


                    <h3 style = "font-size: 1em;">Key Terms:</h3>
          <div class="info-cards">
            <RBox v-for="(card, idx) in cards" :key="idx" class="info-card">
              
              <div class="card-title-text">{{ card.title }}</div>
              <div class="card-subtext-text">{{ card.subtext }}</div>
            </RBox>
          </div>
        </div>
      </RDrawer>
      <div style="display: flex; gap: 10px">
        <Music
            :size="25"
            :stroke-width="1.2"
            absoluteStrokeWidth
            class="nav-icon-music"
            @click="toggleBackgroundMusic"

        />

        <!---
        <Speech :size="25" :stroke-width="0.75" absoluteStrokeWidth class="nav-icon-speech"   @click="speakFromStore"/>
      -->
      </div>



      <!-- Audio Drawer-->
      <RDrawer v-model:open="bottomOpen2" side="top">

        <RSpace style="gap: 100px" align="center" justify="center" >
          <rough-button text="Background Music" width="250px" @click="toggleBackgroundMusic"></rough-button>
          <rough-button text="Accessibility Mode" width="250px"></rough-button>

        </RSpace>
      </RDrawer>


    </div>

  </header>
</template>



<style scoped>
.project-header {
  width: 100%;

  padding-top: 0px;

  position: absolute;
  z-index: 1000;

}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 0 2%;
  margin-top: 2%;
}

.nav-icon-info {
  cursor: pointer;
  transition: color 0.2s, transform 0.2s;
}
.nav-icon-info:hover {
  color: #444;
  transform: scale(1.2) rotate(-8deg);
}

.nav-icon-speech {
  cursor: pointer;
  transition: color 0.2s, transform 0.2s;
}
.nav-icon-speech:hover {
  color: #444;
  transform: scale(1.2);
}

.nav-icon-music {
  cursor: pointer;
  transition: color 0.2s, transform 0.2s;
}
.nav-icon-music:hover {
  color: #444;
  transform: scale(1.2) rotate(12deg);
}
wired-button {
  font-family: 'Cabin Sketch', cursive;
  cursor: pointer;
}

/* Definitions panel styles */
.definitions-panel {
  padding: 20px;
}

.definitions-panel h3 {
  margin: 0 0 15px 0;
  font-family: 'Comic Sans MS', cursive, sans-serif;
}

.info-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.info-card {
  padding: 10px;
  display: block;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.info-card:hover {
  transform: translateY(-4px) rotate(-0.5deg);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.card-title-text {
  margin-bottom: 8px;
  font-size: 1rem;
  font-weight: 700;
  font-family: 'Comic Sans MS', cursive, sans-serif;
}

.card-subtext-text {
  font-size: 0.8rem;
  line-height: 1.35;
  font-family: 'Comic Sans MS', cursive, sans-serif;
}
</style>
