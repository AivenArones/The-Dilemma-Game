<script setup>
import Grid from "../components/Grid.vue";
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { store } from "../store.js";
import axios from 'axios';
import { RButton } from "roughness"
import { useNow, useElementHover } from "@vueuse/core"
import { useTemplateRef } from "vue"
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const now = useNow({ interval: 100 })

const submitRef = useTemplateRef("submitRef")
const isHovered = useElementHover(() => submitRef.value?.$el || null)

function drawAnimation() {
  if (isHovered.value) {
    now.value
  }
  }

const router = useRouter();

// Use environment variable for API base URL or localhost for testing
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const ADJECTIVES = [
  'Brave', 'Curious', 'Clever', 'Gentle', 'Wise', 'Calm', 'Swift', 'Bright',
  'Kind', 'Bold', 'Quiet', 'Playful', 'Friendly', 'Patient', 'Thoughtful',
  'Creative', 'Fearless', 'Lucky', 'Happy', 'Witty', 'Lively', 'Peaceful'
]

const ANIMAL_NAMES = [
  'Antelope', 'Armadillo', 'Badger', 'Bat', 'Bear', 'Beaver', 'Bison', 'Boar', 'Buffalo', 'Camel',
  'Capybara', 'Caribou', 'Cheetah', 'Chimpanzee', 'Chinchilla', 'Cougar', 'Coyote', 'Crocodile', 'Crow', 'Deer',
  'Dingo', 'Dolphin', 'Donkey', 'Eagle', 'Elephant', 'Elk', 'Falcon', 'Ferret', 'Finch', 'Flamingo',
  'Fox', 'Frog', 'Gazelle', 'Gecko', 'Giraffe', 'Goat', 'Goose', 'Gorilla', 'Hamster', 'Hare',
  'Hawk', 'Hedgehog', 'Heron', 'Hippo', 'Horse', 'Hyena', 'Ibis', 'Iguana', 'Jackal', 'Jaguar',
  'Jay', 'Jellyfish', 'Kangaroo', 'Kingfisher', 'Koala', 'Lemur', 'Leopard', 'Lion', 'Lizard', 'Llama',
  'Lobster', 'Lynx', 'Macaw', 'Magpie', 'Manatee', 'Meerkat', 'Mink', 'Mole', 'Moose', 'Narwhal',
  'Newt', 'Octopus', 'Okapi', 'Opossum', 'Orca', 'Otter', 'Owl', 'Panda', 'Panther', 'Parrot',
  'Peacock', 'Pelican', 'Penguin', 'Pheasant', 'Platypus', 'Porcupine', 'Rabbit', 'Raccoon', 'Raven', 'Rhino',
  'Salamander', 'Seal', 'Shark', 'Skunk', 'Sloth', 'Sparrow', 'Swan', 'Tapir', 'Tiger', 'Tortoise'
]

function getRandomAnimalName() {
  const adjIndex = Math.floor(Math.random() * ADJECTIVES.length)
  const animalIndex = Math.floor(Math.random() * ANIMAL_NAMES.length)

  return ADJECTIVES[adjIndex] + " " + ANIMAL_NAMES[animalIndex]
}

let animalName = getRandomAnimalName()
const expandedNoteIndex = ref(null)
const currentPage = ref(0)
const NOTES_PER_PAGE = 4


// function to format post-it note date
const formatPostItDate = () => {
  const nowDate = new Date()
  const month = nowDate.toLocaleString('en-US', { month: 'short' })
  const day = String(nowDate.getDate()).padStart(2, '0')
  const year = nowDate.getFullYear()
  return `${month}-${day}-${year}`
}

// function to add post-it note name and date
const ensureNoteMeta = (note) => {
  if (!note.name) {
    note.name = animalName
  }
  if (!note.date) {
    note.date = formatPostItDate()
  }
  return note
}

// using shared store array for notes
const postIts = computed(() => [
  ...store.pastPostItNotes,
  ...store.postItNotes
].map(ensureNoteMeta))

const totalPages = computed(() => Math.ceil(postIts.value.length / NOTES_PER_PAGE))

// Note: display notes starting from the end of the array (most recent) to the beginning, so we calculate the slice accordingly
const displayedNotes = computed(() => {
  const pageFromEnd = totalPages.value - 1 - currentPage.value
  const start = pageFromEnd * NOTES_PER_PAGE
  const end = start + NOTES_PER_PAGE
  return postIts.value.slice(start, end)
})
const hasNext = computed(() => currentPage.value < totalPages.value - 1)
const hasPrev = computed(() => currentPage.value > 0)

function nextPage() {
  if (hasNext.value) currentPage.value++
}

function prevPage() {
  if (hasPrev.value) currentPage.value--
}

// function to toggle expanded note view
function toggleNote(index) {
  expandedNoteIndex.value = expandedNoteIndex.value === index ? null : index
}

function getDisplayedAnswer(note, index) {
  const answer = note.answer || 'No answer provided.'

  if (expandedNoteIndex.value === index || answer.length <= 500) {
    return answer
  }

  return answer.slice(0, 500)
}


// go home function to reset state and store answers
const goHome = async () => {
  try {
    const dilemmaId = store.dilemmaTree?.dilemma_id; // get dilemma id
    
    if (!dilemmaId) {
      console.error('Dilemma ID not found');
      router.push('/');
      return;
    }

    // Add all post-it notes to the database
    if (store.postItNotes.length > 0) {
      for (const note of store.postItNotes) {
        ensureNoteMeta(note)
        if(note.answer.trim() === '') {
          // add a default answer if the user left it blank
          note.answer = "No answer provided";
        }
        await axios.patch(
          `${API_BASE_URL}/dilemmas/${dilemmaId}/post-it-notes/${encodeURIComponent(note.question)}/${encodeURIComponent(note.answer)}/${encodeURIComponent(note.color)}/${encodeURIComponent(note.name)}/${encodeURIComponent(note.date)}`
        );
      }
    }

    // Update count of the chosen ending
    if (store.reachedEndings.length > 0) {
      const lastEnding = store.reachedEndings[store.reachedEndings.length - 1];
      console.log(lastEnding)
      await axios.patch(
        `${API_BASE_URL}/dilemmas/${dilemmaId}/increment/conclusions/${encodeURIComponent(lastEnding)}`
      );
    }


    if (store.chosenFramework=='Utilitarianism') {
      await axios.patch(
        `${API_BASE_URL}/dilemmas/${dilemmaId}/increment/framework/utilitarianism`
      );
    }

    if (store.chosenFramework=='Deontology') {
      await axios.patch(
        `${API_BASE_URL}/dilemmas/${dilemmaId}/increment/framework/deontology`
      );
    }

    if (store.chosenFramework=='Virtue Ethics') {
      await axios.patch(
        `${API_BASE_URL}/dilemmas/${dilemmaId}/increment/framework/virtue`
      );
    }

    // increment other perspective choice counters
    if(store.chosenOtherPerspectiveAnswer=='choice1'){
      await axios.patch(
        `${API_BASE_URL}/dilemmas/${dilemmaId}/increment/other-perspective/choice1`
      );
    }

    if(store.chosenOtherPerspectiveAnswer=='choice2'){
      await axios.patch(
        `${API_BASE_URL}/dilemmas/${dilemmaId}/increment/other-perspective/choice2`
      );
    }

    if(store.chosenOtherPerspectiveAnswer=='choice3'){
      await axios.patch(
        `${API_BASE_URL}/dilemmas/${dilemmaId}/increment/other-perspective/choice3`
      );
    }



    store.otherPerspectiveChoice1Counter = 0;
    store.otherPerspectiveChoice2Counter = 0;
    store.otherPerspectiveChoice3Counter = 0;
    store.utilCount = 0;
    store.deonCount = 0;
    store.virtueCount = 0;
  
    // Reset all store values for fresh start
    store.initialReflectionAnswer = '';
    store.reflectAndRevisitAnswer1 = '';
    store.reflectAndRevisitAnswer2 = '';
    store.reflectAndRevisitAnswer3 = '';
    store.otherPerspectiveAnswer = '';
    store.postItNotes = [];
    store.moralStateArr = [];
    store.mermaidDiagramStates = [];
    store.conclusions = [];
    store.reachedEndings = [];
    store.speakThis = '';
    store.otherPerspective = {
      title: '',
      perspective: '',
      dilemma: '',
      choices: []
    };
    store.chosenOtherPerspectiveAnswer = '';
    router.push('/');
  } catch (error) {
    console.error('Error saving data:', error);
    alert('Failed to save your response. Please try again.');
  }
};
</script>

<template>
  <div class="container">
    <!-- background grid stays in place -->
    <Grid/>

    <div class="post-it-board">
      <h1 class="title">Class Notebook</h1>

      <div class="post-it-container">
        <div v-if="postIts.length === 0" class="empty">
          No notes yet.
        </div>
        <div
          v-for="(note, index) in displayedNotes"
          :key="index"
          class="post-it-note"
          :class="{ expanded: expandedNoteIndex === index }"
          :style="{ backgroundColor: note.color || '#FFEAA7' }"
          @click="toggleNote(index)"
        >
          <div class="post-it-question">{{ note.question }}</div>
          <div class="post-it-answer">{{ getDisplayedAnswer(note, index) }}</div>
          <div v-if="expandedNoteIndex !== index && (note.answer || '').length > 500" class="post-it-more">...</div>
          <sub class="post-it-meta">{{ note.name }}, {{ note.date }}</sub>
        </div>
      </div>

      <div v-if="totalPages > 1" class="pagination">
        <ChevronLeft :class="{ disabled: !hasPrev }" class="page-icon" @click="prevPage" />
        <span class="page-info">{{ currentPage + 1 }} / {{ totalPages }}</span>
        <ChevronRight :class="{ disabled: !hasNext }" class="page-icon" @click="nextPage" />
      </div>

<div class="button-wrapper">
  <RButton
    ref="submitRef"
    :filled="isHovered"
    @draw="drawAnimation"
    @click="goHome"
    :style="{
      width: '100px',
      height: '50px',
      
      '--r-button-color': isHovered ? '#50C878' : '#000000',
     
    }"
    
  >
    Submit
  </RButton>
</div>
    </div>
  </div>
</template>

<style scoped>
.button-wrapper {
  margin-top: 20px;   /* space above button */
  display: flex;
  justify-content: center;  /* center horizontally */

}
.container {
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #85767611;
  font-family: "Comic Sans MS", cursive, sans-serif;
  padding: 40px 20px;

      background-color: #85767611;


}

.post-it-board {
  width: 90%;
  max-width: 1200px;
  text-align: center;
}

.title {
  font-size: 2.3em;
  margin-bottom: 30px;
  color: #333;
}
/* 1st column notes move right when expanded (To fix overlow)*/
.post-it-note:nth-child(4n+1).expanded {
  transform: translateX(120px) rotate(-1deg);
}

/* 4th column notes move left when expanded (To fix overlow)*/
.post-it-note:nth-child(4n).expanded {
  transform: translateX(-120px) rotate(-1deg);
}
.post-it-container {
  display: grid;
  grid-template-columns: repeat(4, 280px);
  justify-content: center;
  gap: 30px;
}

.post-it-note {
  padding: 20px;
  width: 280px;
  height: 280px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  justify-self: center;
  box-shadow: 3px 3px 8px rgba(0, 0, 0, 0.2);
  transform: rotate(-1deg);
  transition: transform 0.2s;
}

.post-it-note.expanded {
  width: 520px;
  height: auto;
  min-height: 280px;
  overflow: visible;
  z-index: 2;
}

.post-it-note:nth-child(even) {
  transform: rotate(1deg);
}

.post-it-note:hover {
  transform: rotate(0deg) scale(1.05);
  box-shadow: 5px 5px 12px rgba(0, 0, 0, 0.3);
}

.post-it-question {
  font-size: 0.92em;
  font-weight: bold;
  margin-bottom: 15px;
  color: #333;
}

.post-it-answer {
  flex: 1;
  font-size: 0.9em;
  color: #222;
  line-height: 1.4;
  text-align: left;
  overflow: hidden;
  overflow-wrap: break-word;
  word-break: break-word;
}

.post-it-note.expanded .post-it-answer {
  overflow: visible;
}

.post-it-meta {
  margin-top: auto;
  text-align: left;
  font-size: 0.7em;
  color: #555;
}

.post-it-more {
  font-size: 1.1em;
  line-height: 1;
  text-align: left;
  color: #333;
}

.empty {
  font-style: italic;
  color: #666;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 30px;
}

.page-icon {
  cursor: pointer;
  color: #555;
  width: 36px;
  height: 36px;
  transition: color 0.2s, transform 0.2s;
}



.page-info {
  font-size: 0.95em;
  color: #555;
  min-width: 60px;
  text-align: center;
}

.submit-btn {
  margin-top: 40px;
  padding: 12px 30px;
  font-size: 1.1em;
  font-family: "Comic Sans MS", cursive, sans-serif;

  border: 2px solid #333;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 3px 3px 8px rgba(0, 0, 0, 0.2);
}

.submit-btn:hover {

  transform: translateY(-2px);
  box-shadow: 5px 5px 12px rgba(0, 0, 0, 0.3);
}

.submit-btn:active {
  transform: translateY(0);
  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
}
</style>