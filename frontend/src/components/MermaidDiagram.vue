<script setup>
import { onMounted, ref, watch, nextTick, onUnmounted } from "vue";
import mermaid from "mermaid";
import { store } from "@/store.js";
import { gsap } from "gsap";
import roughButton from "./roughButton.vue"
import { ChevronLeft, ChevronRight, CheckCheck } from 'lucide-vue-next'
import { useRouter } from "vue-router";
const currentIndex = ref(0);
const svgContents = ref([]);
const isAnimating = ref(false);
const router = useRouter()

// Pan and zoom state
const zoomLevel = ref(1);
const panX = ref(0);
const panY = ref(0);
const isPanning = ref(false);
const startPanX = ref(0);
const startPanY = ref(0);
const minZoom = 0.5;
const maxZoom = 3;
const zoomStep = 0.1;

// Generate all SVGs from mermaid diagram strings
const generateAllSVGs = async () => {
  const diagrams = store.mermaidDiagramStates;
  if (!diagrams || diagrams.length === 0) return;

  svgContents.value = [];

  for (let i = 0; i < diagrams.length; i++) {
    try {
      const { svg } = await mermaid.render(`mermaid-slide-${i}`, diagrams[i]);
      svgContents.value.push(svg);
    } catch (error) {
      console.error(`Failed to render diagram ${i}:`, error);
      const existing = document.getElementById(`mermaid-slide-${i}`);
      if (existing) existing.remove();
    }
  }
};

// Update SVG transform
const updateSVGTransform = () => {
  const mermaidSvgs = document.querySelectorAll('.mermaid-svg');
  mermaidSvgs.forEach(svg => {
    svg.style.transform = `translate(${panX.value}px, ${panY.value}px) scale(${zoomLevel.value})`;
  });
};

// Handle mouse wheel zoom
const handleWheel = (e) => {
  if (isAnimating.value) return;
  e.preventDefault();
  
  const delta = e.deltaY > 0 ? -zoomStep : zoomStep;
  const newZoom = Math.max(minZoom, Math.min(maxZoom, zoomLevel.value + delta));
  
  // Get the wrapper bounding box for zoom center
  const wrapper = document.querySelector('.slides-wrapper');
  if (!wrapper) return;
  
  const rect = wrapper.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  
  const scale = newZoom / zoomLevel.value;
  panX.value = mouseX - (mouseX - panX.value) * scale;
  panY.value = mouseY - (mouseY - panY.value) * scale;
  
  zoomLevel.value = newZoom;
  updateSVGTransform();
};

// Handle pan start
const handleMouseDown = (e) => {
  if (isAnimating.value || e.button !== 0) return;
  isPanning.value = true;
  startPanX.value = e.clientX - panX.value;
  startPanY.value = e.clientY - panY.value;
};

// Handle panning
const handleMouseMove = (e) => {
  if (!isPanning.value) return;
  panX.value = e.clientX - startPanX.value;
  panY.value = e.clientY - startPanY.value;
  updateSVGTransform();
};

// Handle pan end
const handleMouseUp = () => {
  isPanning.value = false;
};

// Animate to next diagram
const animateToNext = () => {
  if (isAnimating.value || currentIndex.value >= svgContents.value.length - 1) return;

  isAnimating.value = true;
  const current = document.querySelector('.slide.active');
  const next = document.querySelector(`.slide[data-index="${currentIndex.value + 1}"]`);

  if (current && next) {
    gsap.timeline({
      onComplete: () => {
        currentIndex.value++;
        isAnimating.value = false;
      }
    })
        .to(current, { opacity: 0, scale: 0.9, duration: 0.5, ease: "power2.in" })
        .set(next, { display: 'block' })
        .fromTo(next,
            { opacity: 0, scale: 1.1 },
            { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
            "-=0.2"
        )
        .set(current, { display: 'none' });
  }
};

// Animate to previous diagram
const animateToPrev = () => {
  if (isAnimating.value || currentIndex.value <= 0) return;

  isAnimating.value = true;
  const current = document.querySelector('.slide.active');
  const prev = document.querySelector(`.slide[data-index="${currentIndex.value - 1}"]`);

  if (current && prev) {
    gsap.timeline({
      onComplete: () => {
        currentIndex.value--;
        isAnimating.value = false;
      }
    })
        .to(current, { opacity: 0, scale: 1.1, duration: 0.5, ease: "power2.in" })
        .set(prev, { display: 'block' })
        .fromTo(prev,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
            "-=0.2"
        )
        .set(current, { display: 'none' });
  }
};

import { useColors } from 'roughness'
const colors = useColors()

function goToReflectionWithPeers() {
  router.push('/theReflectionWithPeers')
}
onMounted(async () => {
  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    look: "handDrawn",
    themeVariables: {
      fontFamily: 'var(--r-common-font-family)',
      primaryColor: "rgba(255,255,255,0.57)",
      primaryTextColor: colors.value.textColor,
      primaryBorderColor: "#000000",
      lineColor: colors.value.textColor,
    },
  });

  await generateAllSVGs();

  // Initial animation for first slide
  nextTick(() => {
    const firstSlide = document.querySelector('.slide[data-index="0"]');
    if (firstSlide) {
      gsap.fromTo(firstSlide,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }
      );
    }
  });

  // Attach pan and zoom event listeners
  const wrapper = document.querySelector('.slides-wrapper');
  if (wrapper) {
    wrapper.addEventListener('wheel', handleWheel, { passive: false });
    wrapper.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }
});

// Cleanup event listeners
onUnmounted(() => {
  const wrapper = document.querySelector('.slides-wrapper');
  if (wrapper) {
    wrapper.removeEventListener('wheel', handleWheel);
    wrapper.removeEventListener('mousedown', handleMouseDown);
  }
  document.removeEventListener('mousemove', handleMouseMove);
  document.removeEventListener('mouseup', handleMouseUp);
});

// Regenerate SVGs when store updates
watch(() => store.mermaidDiagramStates, async () => {
  await generateAllSVGs();
}, { deep: true });
</script>

<template>
  <div class="slideshow-container">
    <!-- SVG Slides -->
    <div class="slides-wrapper">
      <div
          v-for="(svg, index) in svgContents"
          :key="index"
          :data-index="index"
          :class="['slide', { active: index === currentIndex }]"
          :style="{ display: index === currentIndex ? 'block' : 'none' }"
      >
        <div v-html="svg" class="mermaid-svg"></div>
      </div>
    </div>

  </div>
  <!-- Controls -->
  <div class="controls" v-if="svgContents.length > 1">
    <ChevronLeft class="ctrl-icon"       :size="25"
          :stroke-width="1"@click="animateToPrev" />

    <ChevronRight
        v-if="currentIndex < svgContents.length - 1"
            :size="25"
          :stroke-width="1"
        
        class="ctrl-icon"
        @click="animateToNext"
    />

    <CheckCheck
        v-else

      :size="25"
          :stroke-width="1"        class="ctrl-icon ctrl-icon--finish"
        @click="goToReflectionWithPeers"
    />
  </div>
</template>

<style>
.slideshow-container {
  width: 50%;
  height: 50%;
  max-height: 80%;
  max-width: 80%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

}

.slides-wrapper {
  width: 20%;
  height: 20%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.slide {
  width: 90%;
  height: 90%;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;

}

.mermaid-svg {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  align-self: center;
  cursor: grab;
  user-select: none;
  transform-origin: center center;
  transition: none;
}

.mermaid-svg:active {
  cursor: grabbing;
}

.controls {
  position: absolute;
  bottom: 20px;
  display: flex;
  gap: 80px;
  align-items: center;
  margin-bottom: 20px;
  padding: 10px 20px;

}

.nav-btn {
  padding: 8px 16px;
  background: #333;

  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.nav-btn:hover:not(:disabled) {
  background: #555;
}

.nav-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.ctrl-icon {
  cursor: pointer;
  color: #555;
  width: 32px;
  height: 32px;
  transition: color 0.2s, transform 0.2s;
}

.ctrl-icon:hover {
  color: #111;
  transform: scale(1.25);
}

.ctrl-icon--finish:hover {
  color: #2a9d2a;
  transform: scale(1.25);
}
</style>