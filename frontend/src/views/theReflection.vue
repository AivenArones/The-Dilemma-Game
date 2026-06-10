<script setup>
import Grid from "../components/Grid.vue";
import { RButton } from 'roughness';
import { computed, ref, useTemplateRef } from 'vue'
import { useRouter } from "vue-router";
import { store } from "../store.js";
import { useElementHover, useNow } from "@vueuse/core";

const router = useRouter();
const now = useNow({ interval: 100 })
const expandedNoteIndex = ref(null)

// Questions mapping to store answers
const reflectionData = computed(() => [
  {
    question: store.reflectiveQuestion1,
    answer: store.initialReflectionAnswer,
    color: '#FFEAA7'
  },
  {
    question: store.reflectiveQuestion2,
    answer: store.reflectAndRevisitAnswer3,
    color: '#FDCAE1'
  },
  {
    question: store.reflectiveQuestion3,
    answer: store.reflectAndRevisitAnswer1,
    color: '#CAFFBF'
  },
  {
    question: store.reflectiveQuestion4,
    answer: store.reflectAndRevisitAnswer2,
    color: '#A0C4FF'
  }
]);

// Toggle between collapsed and expanded state for a single note.
function toggleNote(index) {
  expandedNoteIndex.value = expandedNoteIndex.value === index ? null : index
}

// Keep cards compact by default, and reveal full text when expanded.
function getDisplayedAnswer(item, index) {
  const answer = item.answer || 'No answer provided.'

  if (expandedNoteIndex.value === index || answer.length <= 500) {
    return answer
  }

  return answer.slice(0, 500)
}

const myHoverableElement = useTemplateRef('myHoverableElement')
const isHovered = useElementHover(() => myHoverableElement.value?.$el || null)

function drawAnimation() {
  if (isHovered.value) {
    now.value
  }
}

function finish() {
  // transfer reflection answers into post-it board storage
  store.postItNotes = reflectionData.value.map(item => ({
    question: item.question,
    answer: item.answer,
    color: item.color
  }));
  router.push('/state')
}
</script>

<template>
  <div class="container">

    <div class="post-it-board">
      <h1 class="title">Your Reflections</h1>

      <div class="post-it-container">
        <div
          v-for="(item, index) in reflectionData"
          :key="index"
          class="post-it-note"
          :class="{ expanded: expandedNoteIndex === index }"
          :style="{ backgroundColor: item.color }"
          @click="toggleNote(index)"
        >
          <div class="post-it-question">{{ item.question }}</div>
          <div class="post-it-answer">{{ getDisplayedAnswer(item, index) }}</div>
          <div v-if="expandedNoteIndex !== index && (item.answer || '').length > 500" class="post-it-more">...</div>
        </div>
      </div>

      <RButton
        ref="myHoverableElement"
        :filled="isHovered"
        @draw="drawAnimation"
        @click="finish"
        class="finish-btn"
      >
        Finish
      </RButton>
    </div>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #85767611;
  font-family: "Comic Sans MS", cursive, sans-serif;
  padding: 40px 20px;
}

.post-it-board {
  
  width: 90%;
  max-width: 1200px;
  text-align: center;
}

.title {
  font-size: 2.5em;
  margin-bottom: 30px;
  color: #333;
}

.post-it-container {
  display: grid;
  grid-template-columns: repeat(4, 280px);
  justify-content: center;
  gap: 30px;
  margin-bottom: 40px;
}

.post-it-note {
  padding: 20px;
  width: 280px;
  height: 280px;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;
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
  font-size: 1.1em;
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
/* 1st column notes move right when expanded (To fix overlow)*/
.post-it-note:nth-child(4n+1).expanded {
  transform: translateX(120px) rotate(-1deg);
}

/* 4th column notes move left when expanded (To fix overlow)*/
.post-it-note:nth-child(4n).expanded {
  transform: translateX(-120px) rotate(-1deg);
}
.post-it-note.expanded .post-it-answer {
  overflow: visible;
}

.post-it-more {
  font-size: 1.1em;
  line-height: 1;
  text-align: left;
  color: #333;
}

.finish-btn {
  margin-top: 20px;
}
</style>