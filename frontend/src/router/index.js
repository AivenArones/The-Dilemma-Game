import {createRouter, createWebHistory} from 'vue-router'
import ExploreDilemma from '../views/exploreDilemma.vue'
import InitialReflectionStageStage from '../views/initialReflectionStage.vue'
import InitialFrameworkAnalysis from "@/views/initialFrameworkAnalysis.vue";
import learnAboutFrameworks from "@/views/LearnAboutFrameworks.vue";
import otherPerspective from "@/views/otherPerspective.vue";
import reflectAndRevisit from "@/views/reflectAndRevisitStage.vue"
import state from "@/views/stateDiagram.vue"
import theReflectionWithPeers from "@/views/theReflectionWithPeers.vue"
import frameworkCountGraph from "@/views/frameworkCountGraph.vue"
import otherPerspectiveBarChart from "@/views/otherPerspectiveBarChart.vue"
import insights from "@/views/insights.vue"
import PostItBoardPageFinal from "@/views/postItBoardPageFinal.vue"
import homePage from "@/views/homepage.vue"
// https://router.vuejs.org/guide/
import otherPerspectiveReflectionStage from "@/views/otherPerspectiveReflectionStage.vue";
import theReflection from "@/views/theReflection.vue"


// Define routes to different views
const routes =[
    {
        path: "/", name: 'homePage', component: homePage
    },
    {
        path: "/dilemma", name: 'dilemma', component: ExploreDilemma
    },
    {
        path: "/reflection", name: 'reflection', component: InitialReflectionStageStage
    },
    {
        path: "/initialFrameworkAnalysis", name: 'initialFrameworkAnalysis', component: InitialFrameworkAnalysis
    },
    {
        path: "/otherPerspective", name: 'otherPerspective', component: otherPerspective

    },
    {
        path: "/otherPerspectiveReflectionStage", name: 'otherPerspectiveReflectionStage', component: otherPerspectiveReflectionStage
    },
    {
        path: "/learnAboutFrameworks", name: 'learnAboutFrameworks', component: learnAboutFrameworks
    },
    {
        path: "/reflectAndRevisit", name: 'reflectAndRevisit', component: reflectAndRevisit
    },
    {
        path: "/state", name: 'state', component: state
    },
    {
        path: "/theReflection", name: 'theReflection', component: theReflection
    },
    {
        path: "/theReflectionWithPeers", name: 'theReflectionWithPeers', component: theReflectionWithPeers
    },
    {
        path: "/frameworkCountGraph", name: 'frameworkCountGraph', component: frameworkCountGraph
    },
    {
        path: "/otherPerspectiveBarChart", name: 'otherPerspectiveBarChart', component: otherPerspectiveBarChart
    },
    {
        path: "/insights", name: 'insights', component: insights
    },
    {
        path: "/postItBoard", name: 'postItBoard', component: PostItBoardPageFinal
    }

]
const router = createRouter({
    history: createWebHistory(),
    routes,
})
export default router