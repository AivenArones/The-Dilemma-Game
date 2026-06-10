import { reactive, watch } from 'vue'

const STORE_STORAGE_KEY = 'fyp-store-state'

// global variables
export const store = reactive({

  // dilemmaTree (branching narrative of dilemma, choices and consequences)
  dilemmaTree: {},

  // temporary variables for storing user responses
  initialReflectionAnswer: '',
  reflectAndRevisitAnswer1: '',
  reflectAndRevisitAnswer2: '',
  reflectAndRevisitAnswer3: '',
  otherPerspectiveAnswer: '',

  // temporary variables for generating moral state diagrams
  moralStateArr:[],
  mermaidDiagramStates:[],
  conclusions:[],
  reachedEndings: [],

  speakThis:'',

  chosenFramework: null, // will hold the ethical framework chosen by the user

  // counters for each ethical framework (to track how many times each framework was chosen)
  // initially set to 0
  utilCount: 0,
  deonCount: 0,
  virtueCount: 0,


  // reflective questions
  reflectiveQuestion1: '',
  reflectiveQuestion2: '',
  reflectiveQuestion3: '',
  reflectiveQuestion4: '',

  // other perspective variables
  // Note: other perspective currently only uses 3 choices
  otherPerspective: {
    title: '',
    perspective: '',
    dilemma: '',
    choices: []   // [{ text, counterpoint }]
  },

  // other perspective choice counters
  otherPerspectiveChoice1Counter: 0,
  otherPerspectiveChoice2Counter: 0,
  otherPerspectiveChoice3Counter: 0,

  chosenOtherPerspectiveAnswer: '',
  postItNotes: [],  // will hold objects with question/answer/color for post‑it board
  pastPostItNotes: [],    // all previous users (loaded per dilemma)




})

// Simple persistence: restore once, then save on every change.
try {
  Object.assign(store, JSON.parse(localStorage.getItem(STORE_STORAGE_KEY) || '{}'))
} catch (error) {
  console.error('Failed to load saved store state:', error)
}

watch(store, () => {
  localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(store))
}, { deep: true })

// function to reset store
export function resetStore() {
  store.chosenFramework = null
  store.utilCount = 0
  store.deonCount = 0
  store.virtueCount = 0
  store.otherPerspectiveChoice1Counter = 0
  store.otherPerspectiveChoice2Counter = 0
  store.otherPerspectiveChoice3Counter = 0
  store.chosenOtherPerspectiveAnswer = ''
  store.pastPostItNotes = []
  store.dilemmaTree = {}
  store.initialReflectionAnswer = ''
  store.otherPerspectiveAnswer = ''
  store.reflectAndRevisitAnswer1 = ''
  store.reflectAndRevisitAnswer2 = ''
  store.reflectAndRevisitAnswer3 = ''
  store.moralStateArr = []
  store.speakThis = ''
  store.mermaidDiagramStates = []
  store.conclusions = []
  store.reachedEndings = []
  store.postItNotes = []
  store.reflectiveQuestion1 = ''
  store.reflectiveQuestion2 = ''
  store.reflectiveQuestion3 = ''
  store.reflectiveQuestion4 = ''
  store.otherPerspective = {
    title: '',
    perspective: '',
    dilemma: '',
    choices: []
  }


}