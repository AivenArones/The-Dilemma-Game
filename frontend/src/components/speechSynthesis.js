// src/composables/useSpeechSynthesis.js
import { ref, onUnmounted } from "vue"

export function useSpeechSynthesis() {
    const isSupported = "speechSynthesis" in window
    const isSpeaking = ref(false)
    const isPaused = ref(false)

    let utterance = null
    let voices = []

    function loadVoices() {
        voices = window.speechSynthesis.getVoices()
    }

    // load voices
    if (isSupported) {
        loadVoices()
        window.speechSynthesis.onvoiceschanged = loadVoices
    }

    function speak(
        text,
        {
            voiceName = null,
            rate = 1,
            pitch = 1,
            volume = 1,
            lang = "en-IE",
            interrupt = true
        } = {}
    ) {
        if (!isSupported || !text) return

        if (interrupt) {
            stop()
        }

        utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = lang
        utterance.rate = rate
        utterance.pitch = pitch
        utterance.volume = volume

        if (voiceName) {
            const selectedVoice = voices.find(v => v.name === voiceName)
            if (selectedVoice) utterance.voice = selectedVoice
        }

        utterance.onstart = () => {
            isSpeaking.value = true
            isPaused.value = false
        }

        utterance.onend = () => {
            isSpeaking.value = false
            isPaused.value = false
        }

        utterance.onerror = () => {
            isSpeaking.value = false
            isPaused.value = false
        }

        window.speechSynthesis.speak(utterance)
    }

    function stop() {
        if (!isSupported) return
        window.speechSynthesis.cancel()
        isSpeaking.value = false
        isPaused.value = false
    }

    function pause() {
        if (!isSupported || !isSpeaking.value) return
        window.speechSynthesis.pause()
        isPaused.value = true
    }

    function resume() {
        if (!isSupported || !isPaused.value) return
        window.speechSynthesis.resume()
        isPaused.value = false
    }

    onUnmounted(() => {
        stop()
    })

    return {
        speak,
        stop,
        pause,
        resume,
        isSpeaking,
        isPaused,
        isSupported
    }
}
