<script setup>
import ProjectHeader from "@/components/ProjectHeader.vue"
import router from "@/router/index.js"
import OtherPerspective from "@/views/otherPerspective.vue"
import state from "@/views/stateDiagram.vue"
import Grid from "@/components/Grid.vue";
import theReflection from "@/views/theReflection.vue"
import theReflectionWithPeers from "@/views/theReflectionWithPeers.vue"
import homepage from "@/views/homepage.vue"

// sound click effects
import { onMounted, onBeforeUnmount } from 'vue'
import { useSound } from '@vueuse/sound'
import clickFile from '@/components/audio/click.mp3'
/*


const { play } = useSound(clickFile, { volume: 0.2 })
const handleClick = () => play()

onMounted(() => {
  window.addEventListener('click', handleClick)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', handleClick)
})

*/
</script>

<template>


  <div class="app-container">
    <Grid />
 

    <ProjectHeader />

        <div class="view-container">

          <router-view v-slot="{ Component }">
            <transition name = "modal">
              <component :is="Component" />
            </transition>
          </router-view>
        </div>


      </div>



    </template>

    <style>
    html, body, #app {
  height: 100%;
  margin: 0;
}

* {
  box-sizing: border-box;
}
    .app-container {
      display: flex;
      flex-direction: column;
      
      min-height: 100vh;
      max-width: 100vw;
      background-color: #85767611;
    }

    .view-container {
      position: relative;
      flex: 1;
      
    }

    .slide-enter-active,
    .slide-leave-active {
      transition: all 0.3s ease-out;
    }

    .slide-enter-to {
      position: absolute;
      top: 0;
      right: 0;
    }

    .slide-enter-from {
      position: absolute;
      top: 0;
      right: -100%;
    }

    .slide-leave-to {
      position: absolute;
      top: 0;
      left: -100%;
    }

    .slide-leave-from {
      position: absolute;
      top: 0;
      left: 0;
    }


    </style>
