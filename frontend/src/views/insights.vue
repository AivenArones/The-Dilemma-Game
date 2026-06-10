<script setup>
import Grid from "../components/Grid.vue"
import { computed, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { RBox, RButton, RSpace } from 'roughness'
import { store } from '@/store.js'
import gsap from 'gsap' 
import { ref } from 'vue'
import { useNow } from '@vueuse/core'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const router = useRouter()
const hoveredCardIndex = ref(null)
const now = useNow({ interval: 100 })

function drawAnimation(idx) {
  if (hoveredCardIndex.value === idx) now.value
}

const frameworkLabels = {
  Utilitarianism: 'Utilitarianism',
  Deontology: 'Deontology',
  'Virtue Ethics': 'Virtue Ethics'
}

function percentage(value, total) {
  if (!total) return 0
  return Math.round((value / total) * 100)
}

const frameworkInsights = computed(() => {
  const counts = {
    Utilitarianism: store.utilCount || 0,
    Deontology: store.deonCount || 0,
    'Virtue Ethics': store.virtueCount || 0
  }

  const total = counts.Utilitarianism + counts.Deontology + counts['Virtue Ethics']
  const userFramework = store.chosenFramework || ''

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])
  const mostCommon = sorted[0] || ['No data', 0]

  let comparisonText = 'No framework data yet.'
  if (userFramework && total > 0 && counts[userFramework] !== undefined) {
    const others = Object.entries(counts)
      .filter(([name]) => name !== userFramework)
      .map(([name, count]) => `${percentage(count, total)}% chose ${frameworkLabels[name]}`)

    comparisonText = `You chose ${userFramework}, while ${others[0]} and ${others[1]}.`
  }

  const mostCommonText = total > 0
    ? `Most students selected ${mostCommon[0]} (${percentage(mostCommon[1], total)}%).`
    : 'Most common framework will appear after responses are collected.'

  return { comparisonText, mostCommonText }
})

const perspectiveInsights = computed(() => {
  const labels = [
    store.otherPerspective?.choices?.[0]?.text || 'Choice 1',
    store.otherPerspective?.choices?.[1]?.text || 'Choice 2',
    store.otherPerspective?.choices?.[2]?.text || 'Choice 3'
  ]

  const counts = [
    store.otherPerspectiveChoice1Counter || 0,
    store.otherPerspectiveChoice2Counter || 0,
    store.otherPerspectiveChoice3Counter || 0
  ]

  const total = counts[0] + counts[1] + counts[2]
  const chosenKey = store.chosenOtherPerspectiveAnswer
  const chosenIndex = chosenKey === 'choice1' ? 0 : chosenKey === 'choice2' ? 1 : chosenKey === 'choice3' ? 2 : -1

  const maxValue = Math.max(...counts)
  const maxIndex = counts.findIndex(v => v === maxValue)

  const yourChoiceText = chosenIndex >= 0 && total > 0
    ? `You chose "${labels[chosenIndex]}". ${percentage(counts[chosenIndex], total)}% of people chose the same option.`
    : 'Your perspective choice comparison will appear after you choose an option.'

  const mostCommonChoiceText = total > 0
    ? `Most common perspective choice: "${labels[maxIndex]}" (${percentage(counts[maxIndex], total)}%).`
    : 'Most common perspective choice will appear after responses are collected.'

  return { yourChoiceText, mostCommonChoiceText }
})

const endingInsights = computed(() => {
  const conclusions = Array.isArray(store.conclusions) ? store.conclusions : []
  const total = conclusions.reduce((sum, c) => sum + (c.count || 0), 0)
  const sorted = [...conclusions].sort((a, b) => (b.count || 0) - (a.count || 0))
  const mostCommon = sorted[0]

  const reached = Array.isArray(store.reachedEndings) ? store.reachedEndings : []
  const userEnding = reached.length > 0 ? reached[reached.length - 1] : ''

  let endingCompareText = 'Ending comparison will appear after you reach a conclusion.'
  if (userEnding && mostCommon) {
    endingCompareText = userEnding === mostCommon.title
      ? `You ended on the most common ending: ${userEnding}.`
      : `You ended on "${userEnding}", while the most common ending is "${mostCommon.title}".`
  }

  const endingStatsText = mostCommon && total > 0
    ? `Top ending "${mostCommon.title}" was reached ${mostCommon.count} times (${percentage(mostCommon.count, total)}%).`
    : 'Top ending statistics will appear after conclusions are recorded.'

  return { endingCompareText, endingStatsText }
})

const insights = computed(() => [
  {
    title: 'Framework Comparison',
    text: frameworkInsights.value.comparisonText
  },
  {
    title: 'Most Common Framework',
    text: frameworkInsights.value.mostCommonText
  },
  {
    title: 'Your Perspective Choice',
    text: perspectiveInsights.value.yourChoiceText
  },
  {
    title: 'Most Common Perspective Choice',
    text: perspectiveInsights.value.mostCommonChoiceText
  },
  {
    title: 'Your Ending vs Crowd',
    text: endingInsights.value.endingCompareText
  },
  {
    title: 'Top Ending Stats',
    text: endingInsights.value.endingStatsText
  }
])

function animateIn() {
  nextTick(() => {
    gsap.set('.title, .insight-card, .next-btn', { opacity: 1, y: 0 })

    gsap.killTweensOf('.title, .insight-card, .next-btn')

    gsap.from('.title', {
      y: 14,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    })

    gsap.from('.insight-card', {
      y: 14,
      opacity: 0,
      duration: 0.8,
      delay: 0.15,
      ease: 'power3.out',
      stagger: 0.12
    })

    gsap.from('.next-btn', {
      y: 14,
      opacity: 0,
      duration: 0.8,
      delay: 0.35,
      ease: 'power3.out'
    })
  })
}

watch(insights, () => {
  animateIn()
})

animateIn()

function goNext() {
  router.push('/postItBoard')
}

function goBack() {
  router.push('/otherPerspectiveBarChart')
}
</script>

<template>
  <div class="container">
    <div class="content">
      <h1 class="title">Insights</h1>

      <RSpace vertical class="cards-wrap" :style="{ gap: '12px' }">
        <RBox
          v-for="(item, idx) in insights"
          :key="idx"
          class="insight-card"
          :filled="hoveredCardIndex === idx"
          @draw="drawAnimation(idx)"
          @mouseenter="hoveredCardIndex = idx"
          @mouseleave="hoveredCardIndex = null"
        >
          <h3 class="card-title">{{ item.title }}</h3>
          <p class="card-text">{{ item.text }}</p>
        </RBox>
      </RSpace>

      <div class="nav-controls">
        <ChevronLeft class="nav-icon" @click="goBack" />
        <ChevronRight class="nav-icon" @click="goNext" />
      </div>
    </div>

    <Grid/>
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
  font-family: 'Comic Sans MS', cursive, sans-serif;
}

.content {
  width: 90%;
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title {
  margin-bottom: 15px;
  text-align: center;
}

.cards-wrap {
  width: 100%;
}

.insight-card {
  width: 100%;
  display: block;
  padding: 14px;
  margin-bottom: 1px;
}

.card-title {
  margin: 0 0 8px 0;
  font-size: 1rem;
}

.card-text {
  margin: 0;
  line-height: 1.2;
  font-size: 0.8rem;
}

.next-btn {
  margin-top: 24px;
}

.nav-controls {
  display: flex;
  gap: 24px;
  margin-top: 24px;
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
