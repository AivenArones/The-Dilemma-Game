<script setup>
import { useColors } from 'roughness'
import { computed, ref } from 'vue'
import { Bar } from 'vue-chartjs'
import 'chartjs-plugin-roughness'
import { BarElement, CategoryScale, Chart, LinearScale, Tooltip, Legend } from 'chart.js'
import { store } from "@/store.js";
import { useRouter } from 'vue-router';
import { useTemplateRef } from 'vue';
import { useElementHover, useNow } from '@vueuse/core';
import { RButton, RDialog } from 'roughness';
import { Info, ChevronLeft, ChevronRight } from 'lucide-vue-next'

// Documentation: https://roughness.vercel.app/guide/diagram.html#chart-js

// Register Chart.js components and the roughness plugin
Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

const colors = useColors()
const openInfo = ref(false)

const conclusions = store.conclusions;
// create labels
const titles = conclusions.map(c => c.title)
const data = conclusions.map(c2 => c2.count)
const palette = [
  colors.value.primaryColor,
  colors.value.textColor,
  colors.value.errorColor,
  '#4e79a7',
  '#f28e2b',
  '#e15759',
  '#76b7b2',
  '#59a14f',
  '#edc948',
  '#b07aa1',
  '#ff9da7',
  '#9c755f',
  '#bab0ac',
]
const chartData = computed(() => ({
  labels: titles,
  datasets: conclusions.map((c, i) => ({
    label: c.title,
    data: titles.map((_, j) => (j === i ? c.count : null)), // only show the count for the current conclusion, others are null to create gaps between bars
    borderColor: palette[i % palette.length],  // cycle through the palette for each conclusion
    backgroundColor: palette[i % palette.length], 
  })),
}))

const router = useRouter();
const myHoverableElement = useTemplateRef('myHoverableElement');
const isHovered = useElementHover(() => myHoverableElement.value?.$el || null);
const now = useNow({ interval: 100 });
function drawAnimation() {
  if (isHovered.value) {
    now.value;
  }
}

function goBack() {
  router.push('/state');
}
function goNext() {
  router.push('/frameworkCountGraph');
}
const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  grouped: false,  // has null values so use false to show full bars
  scales: {
    x: {
      grouped: false,  // ← add this
      ticks: {
        color: colors.value.textColor,
        font: { family: 'Comic Sans MS' }
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        color: colors.value.textColor,
        font: { family: 'Comic Sans MS' }
      },
    },
  },
  plugins: {
    legend: {
      display: true  // ← was false
    }
  }
}))
</script>

<template>
  <div class="container">
    <div class="content">
      <div class="title-row">
        <h1 class="title">Endings</h1>
        <button class="info-btn" type="button" @click="openInfo = true" aria-label="Open chart information"           :size="25"
>
          <Info :size="20"           
          :stroke-width="0.75"
          absoluteStrokeWidth/>
        </button>
      </div>
      <div class="chart-wrapper">
        <Bar :data="chartData" :options="chartOptions" />
      </div>
      <RDialog v-model:open="openInfo" style="width: 80vh;">
        <template #title>About this chart</template>
        <p>
          This bar chart shows the number of students who reached each of the different endings in the ethical dilemma. 
          Each bar represents a different ending, 
          and the height of the bar corresponds to how many students 
          reached that ending based on their choices throughout the dilemma. 
        </p>
        <p>
          This visualization helps us understand which endings were more commonly 
          reached.
        </p>
        <p>
          You should compare yourself with others and reflect on why you may have reached a different ending than them, 
          and what that means about your ethical framework and decision-making process.
        </p>
      </RDialog>
      <div class="nav-controls">
        <ChevronLeft class="nav-icon" @click="goBack" />
        <ChevronRight class="nav-icon" @click="goNext" />
      </div>
    </div>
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
  font-family: "Comic Sans MS", cursive, sans-serif;
}

.content {
  width: 90%;
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.title {
  font-size: 1.5em;
  margin-bottom: 40px;
  color: #333;
}

.info-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin-bottom: 40px;
  margin-left: -10px;
  border: none;
  background: transparent;
  appearance: none;
  cursor: pointer;
}
.info-btn:hover {
  background-color: #d0d0d0;
  border-radius: 20%;
}

.chart-wrapper {
  width: 100%;
  height: 500px;
}

.nav-controls {
  display: flex;
  gap: 24px;
  margin-top: 30px;
}

.nav-icon {
  cursor: pointer;
  color: #555;
  width: 36px;
  height: 36px;
  transition: color 0.2s, transform 0.2s;
}

.nav-icon:hover {
  color: #111;
  transform: scale(1.25);
}
</style>