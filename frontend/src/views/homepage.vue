<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { RSpace, RInput } from 'roughness'
import DilemmaBox from '@/components/DilemmaBox.vue'
import { store } from '@/store.js'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import axios from 'axios'

// Reset store state on homepage load
import { resetStore } from '@/store.js'
import gsap from 'gsap'

// Use environment variable for API base URL or localhost for testing
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// State variables
const dilemmas = ref([])
const searchQuery = ref('')
const loadError = ref('')

onMounted(async () => {

  resetStore() // Clear any previous dilemma data when returning to homepage
  
  // gsap animation for title and subtitle
  gsap.from('.title', {
    y: -40,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out'
  })

  gsap.from('.subtitle', {
    y: 20,
    opacity: 0,
    duration: 0.9,
    delay: 0.3,
    ease: 'power3.out'
  })

  // Fetch dilemma summaries for homepage display using axios middleware
  try {
    const response = await axios.get(`${API_BASE_URL}/dilemmas/homepage`) // Return array of dilemmas with dilemma_id, title, and briefDescription from backend
    
    // Map backend response to expected format for DilemmaBox component
    dilemmas.value = response.data.map(d => ({
      dilemma_id: d.dilemma_id,
      title: d.title,
      description: d.briefDescription
    }))

    // Reset load errors
    loadError.value = ''
  } catch (error) {

    // Log error and set user-friendly message
    console.error('Failed to load homepage dilemmas:', error)
    loadError.value = 'Failed to load dilemmas from backend.'
  }
})

const router = useRouter() // Vue Router instance for navigation

// filter dilemmas based on search query
const filteredDilemmas = computed(() => {
  let filtered = dilemmas.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()

    filtered = filtered.filter(d =>
      d.title.toLowerCase().includes(query) 
      //||d.description.toLowerCase().includes(query)
    )
  }

  return filtered
})

// Function to navigate to exploreDilemma view and load full dilemma data into store.js
const navigateToDilemma = async (dilemma) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/dilemmas/${dilemma.dilemma_id}`) // Get full dilemma data using dilemma_id from backend
    const selectedDilemma = response.data

    // update store.js
    store.dilemmaTree = selectedDilemma
    store.reflectiveQuestion1 = selectedDilemma.reflectiveQuestion1
    store.reflectiveQuestion2 = selectedDilemma.reflectiveQuestion2
    store.reflectiveQuestion3 = selectedDilemma.reflectiveQuestion3
    store.reflectiveQuestion4 = selectedDilemma.reflectiveQuestion4

    // statistics count
    store.utilCount = selectedDilemma.utilitarianCount
    store.deonCount = selectedDilemma.deontologicalCount
    store.virtueCount = selectedDilemma.virtueCount
    store.otherPerspectiveChoice1Counter = selectedDilemma.otherPerspectiveChoice1Counter || 0
    store.otherPerspectiveChoice2Counter = selectedDilemma.otherPerspectiveChoice2Counter || 0
    store.otherPerspectiveChoice3Counter = selectedDilemma.otherPerspectiveChoice3Counter || 0


    store.pastPostItNotes = selectedDilemma.pastPostItNotes || [] // store post it notes from other users into store.js

    store.otherPerspective = selectedDilemma.otherPerspective || {
      title: '',
      perspective: '',
      dilemma: '',
      choices: []
    }
    store.conclusions = selectedDilemma.conclusions || []

    router.push('/dilemma') // go to exploreDilemma view

  } catch (error) {
    console.error(`Failed to load dilemma ${dilemma.dilemma_id}:`, error)
    window.alert('Failed to load selected dilemma from backend.')
  }
}


// Pagination Functions
const currentPage = ref(1)
const itemsPerPage = 3

// Reset when searching
watch(searchQuery, () => {
  currentPage.value = 1
})

const totalPages = computed(() => {
  return Math.ceil(filteredDilemmas.value.length / itemsPerPage)
})

const paginatedDilemmas = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredDilemmas.value.slice(start, end)
})

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}
</script>

<template>
  <div class="homepage-container">
  
    <div class="content">
      <header class="hero">
        <h1 class="title">Ethical Dilemma Explorer</h1 >
        <p class="subtitle">Dive into complex moral questions and explore different perspectives.</p>

        <div class="search-container">
          <RInput
              placeholder="Search dilemmas..."
              class="search-bar"
              v-model="searchQuery
              "
          ></RInput>
        </div>
      </header>

      <div class="dilemma-grid">
        <transition-group name="fade-slide">
          <div v-for="dilemma in paginatedDilemmas" :key="dilemma.dilemma_id" class="dilemma-card-wrapper">
            <DilemmaBox :dilemma="dilemma" @navigate="navigateToDilemma" />
          </div>
        </transition-group>
      </div>

      <div v-if="loadError" class="no-results">
        <p>{{ loadError }}</p>
      </div>

<!-- Nav Bar-->
 <!-- Pagination -->
<div v-if="totalPages > 1" class="pagination">

  <ChevronLeft
    :size="28"
    class="nav-icon"
    :class="{ disabled: currentPage === 1 }"
    @click="prevPage"
  />

  <span class="page-indicator">
    {{ currentPage }} / {{ totalPages }}
  </span>

  <ChevronRight
    :size="28"
    class="nav-icon"
    :class="{ disabled: currentPage === totalPages }"
    @click="nextPage"
  />

</div>
      <div v-if="filteredDilemmas.length === 0" class="no-results">
        <p>No dilemmas found matching your search.</p >
      </div>
    </div>
  </div>
</template>

<style scoped>
.homepage-container {
  width: 100%;
  min-height: 100vh;

  align-items: center;
  align-self: center;
  position: relative;
  background-color: #85767611;

  font-family: 'Comic Sans MS', cursive;
}

.content {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.hero {
  text-align: center;
  margin-bottom: 60px;
  font-family: 'Comic Sans MS', cursive;
}

.title {
  
  font-size: 4rem;
  margin-bottom: 1rem;
}

.subtitle {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  opacity: 0.8;
}

.search-container {
  display: flex;
  justify-content: center;
  margin-top: 30px;
  margin-bottom:2%;
  --r-input-border-dash: none;
}

.search-bar {
  width: 100%;
  max-width: 500px;
  font-family: inherit;
  --r-input-bg: white;
}

.dilemma-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  align-items: start;
  position: relative; /* needed for absolute positioning of leaving items */
}

.dilemma-card-wrapper {
  display: flex;
}

.fade-slide-enter-active {
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.fade-slide-leave-active {
  display: none;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(16px);
}

.fade-slide-move {
  transition: transform 0.6s ease;
}

.dilemma-title {
  font-family: 'Comic Sans MS', cursive;
  font-size: 1.8rem;
  margin-bottom: 15px;
}

.dilemma-description {
  flex-grow: 1;
  line-height: 1.6;
  margin-bottom: 20px;
}

.card-footer {
  margin-top: auto;
}

.no-results {
  text-align: center;
  font-size: 1.2rem;
  margin-top: 40px;
}

@media (max-width: 768px) {
  .title {
    font-size: 2.5rem;
  }

  .dilemma-grid {
    grid-template-columns: 1fr;
  }
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 40px;
  font-family: 'Comic Sans MS', cursive;
}

.nav-icon {
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.nav-icon:hover {
  transform: scale(1.15);
}

.nav-icon.disabled {
  opacity: 0.3;
  pointer-events: none;
  transform: none;
}

.page-indicator {
  font-size: 1.1rem;
  min-width: 60px;
  text-align: center;
}

</style>
