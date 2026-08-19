const MEME_SOUNDS = [
    '/sfx/bruhh.mp3',
    '/sfx/fahhh.mp3',
    '/sfx/kids_cheering.mp3'
]
const BG = '/sfx/subway_surfer.mp3'

let bgAudio = null
let cheerAudio = null

export function startBackground() {
    try {
        if (!bgAudio) {
            bgAudio = new Audio(BG)
            bgAudio.loop = true
            bgAudio.volume = 0.25
        }
        bgAudio.play().catch(() => { })
    } catch (e) {
        // ignore
    }
}

export function stopBackground() {
    try {
        if (bgAudio) { bgAudio.pause(); bgAudio.currentTime = 0 }
    } catch (e) { }
}

export function playMemeSound() {
    try {
        const src = MEME_SOUNDS[Math.floor(Math.random() * MEME_SOUNDS.length)]
        const a = new Audio(src)
        a.volume = 0.9
        a.play().catch(() => { })
    } catch (e) { }
}

export function playFaahAndBruh() {
    // Alternate between fahhh and bruhh on each call so it's one or the other
    try {
        if (typeof playFaahAndBruh._last === 'undefined') playFaahAndBruh._last = false
        const src = playFaahAndBruh._last ? '/sfx/bruhh.mp3' : '/sfx/fahhh.mp3'
        playFaahAndBruh._last = !playFaahAndBruh._last
        const a = new Audio(src)
        a.volume = 0.9
        a.play().catch(() => { })
    } catch (e) { }
}

export function playSound(name) {
    try {
        const a = new Audio(name)
        a.play().catch(() => { })
    } catch (e) { }
}

export function playCheer() {
    try {
        if (!cheerAudio) {
            cheerAudio = new Audio('/sfx/kids_cheering.mp3')
            cheerAudio.loop = true
            cheerAudio.volume = 0.9
        }
        cheerAudio.play().catch(() => { })
    } catch (e) { }
}

export function stopCheer() {
    try {
        if (cheerAudio) {
            cheerAudio.pause()
            cheerAudio.currentTime = 0
        }
    } catch (e) { }
}
