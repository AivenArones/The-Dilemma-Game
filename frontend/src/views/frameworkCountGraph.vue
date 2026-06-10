<script setup>
import { useColors } from 'roughness'
import { computed, ref } from 'vue'
import { Bar } from 'vue-chartjs'
import 'chartjs-plugin-roughness'
import { BarElement, CategoryScale, Chart, LinearScale, Tooltip, Legend } from 'chart.js'
import { store } from '@/store.js'
import { useRouter } from 'vue-router'
import { useTemplateRef } from 'vue'
import { useElementHover, useNow } from '@vueuse/core'
import { RButton, RDialog } from 'roughness'
import { Info, ChevronLeft, ChevronRight } from 'lucide-vue-next'
Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

// Documentation: https://roughness.vercel.app/guide/diagram.html#chart-js
const colors = useColors()
const router = useRouter()
const openInfo = ref(false)

// chart data
const chartData = computed(() => ({
  labels: ['Utilitarianism', 'Deontology', 'Virtue Ethics'],
  datasets: [
    {
      label: 'utilitarianism',
      data: [store.utilCount, null, null],
      borderColor: colors.value.primaryColor,
      backgroundColor: colors.value.primaryColor,
      barPercentage: 1,
      categoryPercentage: 0.8,
    },
    {
      label: 'deontology',
      data: [null, store.deonCount, null],
      borderColor: colors.value.textColor,
      backgroundColor: colors.value.textColor,
      barPercentage: 1,
      categoryPercentage: 0.8,
    },
    {
      label: 'virtue ethics',
      data: [null, null, store.virtueCount],
      borderColor: colors.value.errorColor,
      backgroundColor: colors.value.errorColor,
      barPercentage: 1,
      categoryPercentage: 0.8,
    },
  ],
}))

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

function goBack() {
  router.push('/theReflectionWithPeers')
}
function goNext() {
  router.push('/otherPerspectiveBarChart')
}
</script>

<template>
  <div class="container">
    <div class="content">
      <div class="title-row">
        <h1 class="title">Which Ethical Framework Best Described Your Choices</h1>
        <button class="info-btn" type="button" @click="openInfo = true" aria-label="Open chart information">
          <Info :size="20"
              :stroke-width="0.75"
          absoluteStrokeWidth />
        </button>
      </div>
      <div class="chart-wrapper">
        <Bar :data="chartData" :options="chartOptions" />
      </div>
      <RDialog v-model:open="openInfo" style="width: 80vh;">
        <template #title>About this chart</template>
        <p>
        When asked what ethical framework best describes your choices, you selected the ethical framework that you felt most aligned with your decision-making process throughout the dilemma.
        </p>
        <p>
        This bar chart shows how many students selected each ethical framework. Each bar represents one ethical framework, and the height shows how often that framework was selected.
        </p>
        <p>
          You should compare yourself with others and reflect on why you may have selected a different ethical framework than them.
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
  font-family: 'Comic Sans MS', cursive, sans-serif;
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

  margin-bottom: 40px;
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
