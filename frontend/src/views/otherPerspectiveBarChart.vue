<script setup>
import { computed, ref } from 'vue'
import { Bar } from 'vue-chartjs'
import { useColors } from 'roughness'
import 'chartjs-plugin-roughness'
import { BarElement, CategoryScale, Chart, LinearScale, Tooltip, Legend } from 'chart.js'
import { store } from '@/store.js'
import { useRouter } from 'vue-router'
import { useTemplateRef } from 'vue'
import { useElementHover, useNow } from '@vueuse/core'
import { RButton, RDialog } from 'roughness'
import { Info, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const router = useRouter()
const openInfo = ref(false)

function goBack() {
  router.push('/frameworkCountGraph')
}
function goNext() {
  router.push('/insights')
}

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

const colors = useColors()

const data = store.otherPerspective

const dilemma = `${data.dilemma}`

const chartData = computed(() => {
  const labels = [
    store.otherPerspective?.choices?.[0]?.text || 'Choice 1',
    store.otherPerspective?.choices?.[1]?.text || 'Choice 2',
    store.otherPerspective?.choices?.[2]?.text || 'Choice 3',
  ]

  return {
    labels,
    datasets: [
      {
        label: 'number that chose to ' + labels[0].toLowerCase(),
        data: [store.otherPerspectiveChoice1Counter, null, null],
        borderColor: colors.value.primaryColor,
        backgroundColor: colors.value.primaryColor,

      },
      {
        label: 'number that chose to ' + labels[1].toLowerCase(),
        data: [null, store.otherPerspectiveChoice2Counter, null],
        borderColor: colors.value.textColor,
        backgroundColor: colors.value.textColor,

      },
      {
        label: 'number that chose to ' + labels[2].toLowerCase(),
        data: [null, null, store.otherPerspectiveChoice3Counter],
        borderColor: colors.value.errorColor,
        backgroundColor: colors.value.errorColor,

      },
    ],
  }
})


// chart options
const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  grouped: false, // has null values so use false to show full bars
  scales: {
    x: {
      ticks: {
        color: colors.value.textColor,
        font: {
          family: 'Comic Sans MS',
        }
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        color: colors.value.textColor,
        font: {
          family: 'Comic Sans MS',
        }
      },
    },
  },
  plugins: {
    legend: {
      display: true
    }
  }
}))

const myHoverableElement = useTemplateRef('myHoverableElement')
const isHovered = useElementHover(() => myHoverableElement.value?.$el || null)
const now = useNow({ interval: 100 })

function drawAnimation() {
  if (isHovered.value) {
    now.value
  }
}
</script>

<template>
  <div class="container">
    <div class="content">
      <div class="title-row">
        <h1 class="title">Other Perspective Dilemma</h1>
        <button class="info-btn" type="button" @click="openInfo = true" aria-label="Open chart information">
          <Info :size="20"
                :stroke-width="0.75"
                :absoluteStrokeWidth />
        </button>
      </div>
      <div class="chart-wrapper">
        <Bar :data="chartData" :options="chartOptions" />
      </div>
      <RDialog v-model:open="openInfo" style="width: 80vh;">
        <template #title>About this chart</template>
        <p>
          You were asked this question:
        </p>
        <p>
        "{{dilemma}}"
        </p>
        <p>
          This bar chart shows what other people chose given the same three choices.
          Each bar represents one choice, and the height shows how often that choice was selected.
        </p>
        <p>
          You should compare yourself with others and reflect on why you may have selected a different choice than them, 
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
  margin-bottom: 30px;
  color: #333;
  text-align: center;
}

.info-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin-bottom: 30px;
  margin-left: -5px;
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
