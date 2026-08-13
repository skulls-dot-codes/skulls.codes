<template>
  <div>
    <div id="circle" class="absolute inset-0 border-10 border-double border-purple-800 rounded-full z-10"></div>

    <div id="sticker" class="relative duration-200 brightness-100 cursor-crosshair z-20">
      <img src="/images/skull.svg" decoding="async" class="w-full h-auto" width="392" height="375" alt="skull hover hologram image"/>

      <div id="hologram" class="absolute inset-0 overflow-hidden opacity-0 contrast-125 saturate-150 duration-500 bg-center"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  // Set sticker, and hologram elements
  let sticker: HTMLElement | null = null
  let hologram: HTMLElement | null = null

  // Set default center to 0,0
  const center = { x: 0, y: 0 }

  // Set default canMotion and canHolo booleans
  let canMotion: MediaQueryList | null = null
  let canHolo = ref(false)

  // Sets canHolo
  function setCanHolo() {
    canHolo.value = canMotion?.matches || false
  }

  // Get center of bounding rectangle
  function getCenters() {
    if (canHolo.value) {
      const bound = sticker!.getBoundingClientRect()
      // Center x is half of width
      center.x = bound.left + bound.width / 2
      // Center y is half of height
      center.y = bound.top + window.scrollY + bound.height / 2
    } else {
      center.x = 0
      center.y = 0
    }
  }

  // Resize window
  function resizeWindow() {
    setCanHolo()
    getCenters()
  }

  // Rotate hologram element
  function rotateHolo(event: MouseEvent) {
    if (canHolo.value) {
      const el = event.target as HTMLElement
      const bound = el.getBoundingClientRect()

      // Set cursor coordinates
      const cursor = {
        x: (event.x - bound.left).toFixed(2),
        y: (event.y - bound.top).toFixed(2)
      }

      // Set cursor coordinates in pixels for CSS variable
      sticker!.style.setProperty('--cursor-x-px', `${cursor.x}px`)
      sticker!.style.setProperty('--cursor-y-px', `${cursor.y}px`)

      // Set rotation in degrees
      const rotate = {
        x: `${-useRotation(event.y, center.y)}deg`,
        y: `${useRotation(event.x, center.x)}deg`
      }

      // Set transform rotation for sticker
      sticker!.style.transform = `perspective(2000px) rotateX(${rotate.x}) rotateY(${rotate.y})`
      // Set filter brightness for sticker
      sticker!.style.filter = `brightness(${useBrightness(event.y, center.y)})`
      // Set opacity for hologram
      hologram!.style.opacity = useOpacity(event.y, center.y).toString()
    }
  }

  // Reset hologram element
  function resetHolo() {
    if (canHolo.value) {
      // Reset cursor coordinates
      sticker!.style.setProperty('--cursor-x-px', '0px')
      sticker!.style.setProperty('--cursor-y-px', '0px')

      // Reset transform for sticker
      sticker!.style.transform = 'perspective(2000px)'
      // Reset filter brightness for sticker
      sticker!.style.filter = 'brightness(1)'
      // Reset opacity for hologram
      hologram!.style.opacity = "0"
    }
  }

  // Prevent defaults
  function preventDefault (event: MouseEvent) {
    event.preventDefault()
  }

  onMounted(() => {

    // Get sticker, and hologram elements
    sticker = document.getElementById('sticker')
    hologram = document.getElementById('hologram')

    // 'prefers-reduced-motion' is 'no-preference'
    canMotion = window.matchMedia('(prefers-reduced-motion: no-preference)')

    setCanHolo()

    // When 'prefers-reduced-motion' has changed
    canMotion.addEventListener('change', setCanHolo)

    // Get center on page load
    getCenters()

    // When window is resized
    window.addEventListener('resize', resizeWindow)

    // When left-clicking on sticker
    sticker!.addEventListener('mousedown', preventDefault)

    // When right-clicking on sticker
    sticker!.addEventListener('contextmenu', preventDefault)

    // When mouse moves over sticker
    sticker!.addEventListener('mousemove', rotateHolo)

    // When mouse leaves sticker
    sticker!.addEventListener('mouseleave', resetHolo)
  })

  onUnmounted(() => {
    canMotion!.removeEventListener('change', setCanHolo)

    window.removeEventListener('resize', resizeWindow)

    sticker!.removeEventListener('mousedown', preventDefault)

    sticker!.removeEventListener('contextmenu', preventDefault)

    sticker!.removeEventListener('mousemove', rotateHolo)

    sticker!.removeEventListener('mouseleave', resetHolo)
  })
</script>

<style scoped>
  #sticker {
    --cursor-x-px: 0px;
    --cursor-y-px: 0px;
    transform: perspective(2000px);
  }

  #hologram {
    background-blend-mode: overlay, screen, difference;
    background-image:
      url('/images/stripes.svg'),
      url('/images/holo.svg'),
      conic-gradient(
        from 0deg at var(--cursor-x-px) var(--cursor-y-px),
        #a3e635,
        #f87171,
        #a3e635,
        #f87171,
        #a3e635
      ),
      repeating-linear-gradient( 45deg, 
        #a3e635 5%,
        #5eead4 10%,
        #6366f1 15%,
        #a855f7 20%,
        #f87171 25%,
        #a3e635 30%
      )
    ;
    background-size: 20%, 100%, 100%, 100%;
    mask: url('/images/skull_mask.svg') center / 100% no-repeat;
  }

  #hologram::after {
    background: radial-gradient(circle closest-side, rgba(255, 255, 255, 0.5) 0%, transparent 100%) center / 100% no-repeat;
    content: '';
    height: 200px;
    left: var(--cursor-x-px);
    position: absolute;
    transform: translate(-50%, -50%);
    top: var(--cursor-y-px);
    width: 200px;
  }
</style>