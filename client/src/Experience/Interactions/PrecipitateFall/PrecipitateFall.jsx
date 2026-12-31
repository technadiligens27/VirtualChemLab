import { useEffect, useRef, useContext } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

const PrecipitateFall = ({
  modelRef,

  // Falling settings
  distance = 0.85,
  speed = 0.2,

  // Delay settings (seconds)
  startDelay = 4,
  fallRandomness = 2,

  // Position randomness
  xRandomness = 0.01,
  yRandomness = 0.04,
  zRandomness = 0.001,

  // Bubble scale
  bubbleScale = 0.9,
  scaleRandomness = 0.01,

  // Bubble appearance
  bubbleColor = "#B7410E",
  bubbleOpacity = 0.6,

  // Opacity animation
  opacityFadeDuration = 0.2,

  // Restore original properties on unmount
  resetOnUnmount = true,
}) => {

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  const bubblesRef = useRef([])
  const elapsedTimeRef = useRef(0)
  const hasAdvancedRef = useRef(false)

  // =========================================
  // RANDOM VALUE
  // =========================================

  const randomRange = (amount) => {
    return (Math.random() * 2 - 1) * amount
  }

  // =========================================
  // FIND AND INITIALIZE BUBBLES
  // =========================================

  useEffect(() => {

    const model = modelRef?.current

    if (!model) return

    const bubbles = []

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes("bubble") &&
        !childName.includes("gas-bubbles")
      ) {

        const originalPosition =
          child.position.clone()

        const originalScale =
          child.scale.clone()

        const originalVisibility =
          child.visible

        const originalMaterial =
          child.material

        // ===================================
        // RANDOM FALL DISTANCE
        // ===================================

        const individualDistance = Math.max(
          0,
          distance + randomRange(yRandomness)
        )

        // ===================================
        // RANDOM TARGET POSITION
        // ===================================

        const targetPosition =
          new THREE.Vector3(
            originalPosition.x + randomRange(xRandomness),
            originalPosition.y - individualDistance,
            originalPosition.z + randomRange(zRandomness)
          )

        // ===================================
        // RANDOM START DELAY
        // ===================================

        const individualDelay =
          Math.random() * Math.max(0, fallRandomness)

        // ===================================
        // RANDOM BUBBLE SCALE
        // ===================================

        const individualScale = Math.max(
          0,
          bubbleScale + randomRange(scaleRandomness)
        )

        child.scale.copy(originalScale)

        child.scale.multiplyScalar(
          individualScale
        )

        // ===================================
        // BUBBLE COLOUR AND OPACITY
        // ===================================

        const updateMaterial = (material) => {

          const cloned = material.clone()

          if (cloned.color) {
            cloned.color.set(bubbleColor)
          }

          // Initially invisible
          cloned.opacity = 0
          cloned.transparent = true
          cloned.depthWrite = false

          cloned.needsUpdate = true

          return cloned
        }

        if (Array.isArray(child.material)) {

          child.material =
            child.material.map(updateMaterial)

        } else if (child.material) {

          child.material =
            updateMaterial(child.material)

        }

        const animatedMaterial =
          child.material

        const materials = Array.isArray(animatedMaterial)
          ? animatedMaterial
          : animatedMaterial
            ? [animatedMaterial]
            : []

        // ===================================
        // INITIAL VISIBILITY
        // ===================================

        child.visible = false

        child.updateMatrixWorld(true)

        // ===================================
        // STORE BUBBLE DATA
        // ===================================

        bubbles.push({
          object: child,

          originalPosition,
          originalScale,
          originalVisibility,
          originalMaterial,
          animatedMaterial,
          materials,

          targetPosition,

          individualDelay,
          individualDistance,

          hasStarted: false,
          hasFinished: false,
        })

      }

    })

    bubblesRef.current = bubbles

    elapsedTimeRef.current = 0

    hasAdvancedRef.current = false

    // =========================================
    // CLEANUP
    // =========================================

    return () => {

      if (resetOnUnmount) {

        bubbles.forEach((bubble) => {

          bubble.object.position.copy(
            bubble.originalPosition
          )

          bubble.object.scale.copy(
            bubble.originalScale
          )

          bubble.object.visible =
            bubble.originalVisibility

          bubble.object.material =
            bubble.originalMaterial

          // Dispose cloned materials

          bubble.materials.forEach(
            (material) => material.dispose()
          )

          bubble.object.updateMatrixWorld(true)

        })

      }

      bubblesRef.current = []

    }

  }, [
    modelRef,
    distance,
    speed,
    startDelay,
    fallRandomness,
    xRandomness,
    yRandomness,
    zRandomness,
    bubbleScale,
    scaleRandomness,
    bubbleColor,
    bubbleOpacity,
    opacityFadeDuration,
    resetOnUnmount,
  ])

  // =========================================
  // PRECIPITATE FALL ANIMATION
  // =========================================

  useFrame((_, delta) => {

    const bubbles = bubblesRef.current

    if (!bubbles.length) return

    elapsedTimeRef.current += delta

    // =======================================
    // GLOBAL START DELAY
    // =======================================

    if (elapsedTimeRef.current < startDelay) {
      return
    }

    const animationTime =
      elapsedTimeRef.current - startDelay

    // =======================================
    // FINAL OPACITY
    // =======================================

    const targetOpacity = THREE.MathUtils.clamp(
      bubbleOpacity,
      0,
      1
    )

    // =======================================
    // ANIMATE EACH BUBBLE INDIVIDUALLY
    // =======================================

    bubbles.forEach((bubble) => {

      if (bubble.hasFinished) return

      const {
        object,
        originalPosition,
        targetPosition,
        individualDelay,
        individualDistance,
        materials,
      } = bubble

      // =====================================
      // INDIVIDUAL START DELAY
      // =====================================

      if (animationTime < individualDelay) {
        return
      }

      const bubbleElapsedTime =
        animationTime - individualDelay

      // =====================================
      // MAKE BUBBLE VISIBLE
      // =====================================

      if (!bubble.hasStarted) {

        object.visible = true

        bubble.hasStarted = true

      }

      // =====================================
      // OPACITY FADE-IN
      // =====================================

      const opacityProgress =
        opacityFadeDuration <= 0
          ? 1
          : Math.min(
              bubbleElapsedTime / opacityFadeDuration,
              1
            )

      const currentOpacity = THREE.MathUtils.lerp(
        0,
        targetOpacity,
        opacityProgress
      )

      materials.forEach((material) => {

        material.opacity = currentOpacity

      })

      // =====================================
      // FALL DURATION — SAME SPEED FOR ALL
      // =====================================

      const safeSpeed = Math.max(
        0.01,
        speed
      )

      const fallDuration = Math.max(
        0.001,
        individualDistance / safeSpeed
      )

      // =====================================
      // FALL PROGRESS
      // =====================================

      const progress = Math.min(
        bubbleElapsedTime / fallDuration,
        1
      )

      // =====================================
      // MOVE BUBBLE
      // =====================================

      object.position.lerpVectors(
        originalPosition,
        targetPosition,
        progress
      )

      object.updateMatrixWorld(true)

      // =====================================
      // FINISH FALL AND OPACITY ANIMATION
      // =====================================

      if (
        progress >= 1 &&
        opacityProgress >= 1
      ) {

        object.position.copy(targetPosition)

        materials.forEach((material) => {

          material.opacity = targetOpacity

          material.transparent =
            targetOpacity < 1

          material.depthWrite =
            targetOpacity === 1

          material.needsUpdate = true

        })

        bubble.hasFinished = true

      }

    })

    // =======================================
    // ADVANCE LESSON AFTER ALL BUBBLES FINISH
    // =======================================

    const allBubblesFinished =
      bubbles.every((bubble) => bubble.hasFinished)

    if (allBubblesFinished && !hasAdvancedRef.current && selectedLesson === 19.1 && lessonStep === 18) {
      hasAdvancedRef.current = true
      setLessonStep(19)
    }
    if (allBubblesFinished && !hasAdvancedRef.current && selectedLesson === 20.2 && lessonStep === 44 ) {
      hasAdvancedRef.current = true
      setLessonStep(45)
    }
    if (allBubblesFinished && !hasAdvancedRef.current && selectedLesson === 21.1 && lessonStep === 26 ) {
      hasAdvancedRef.current = true
      setLessonStep(27)
    }
    if (allBubblesFinished && !hasAdvancedRef.current && selectedLesson === 22.1 && lessonStep === 26 ) {
      hasAdvancedRef.current = true
      setLessonStep(27)
    }
  })

  return null
}

export default PrecipitateFall