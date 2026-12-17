import {
  useContext,
  useEffect,
  useRef,
} from "react"

import { useFrame } from "@react-three/fiber"

import * as THREE from "three"

import {
  InteractionContext,
} from "../../../Contexts/InteractionContext/InteractionContext"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"


const IodobutaneHydolysisReaction = ({

  modelRef,

  // ==========================================
  // MODEL ROTATION
  // ==========================================

  modelXRotation,
  modelYRotation = -1,
  modelZRotation,

  // ==========================================
  // LIQUID CONTROLS
  // ==========================================

  finalLiquidColor = "#f5e580",
  finalLiquidOpacity = 0.4,

  totalTime = 51,

  liquidColorStartPercentage = 90,

  liquidColorTransitionTime = 5,

  // ==========================================
  // POWDER CONTROLS
  // ==========================================

  powderMeshName = "bubble-iodobutane",

  powderColor,

  powderPercentage = 100,

  powderScale = 1,

  powderMinScale = 0.5,
  powderMaxScale = 1.2,

  // ==========================================
  // POWDER GROWTH
  // ==========================================

  powderGrowthEnabled = true,

  powderGrowthDuration = 0.8,

  // ==========================================
  // POWDER APPEARANCE TIMING
  // ==========================================

  powderAppearanceStartPercentage = 100,

  powderAppearanceDuration = 5,

  // ==========================================
  // POWDER FALLING
  // ==========================================

  powderfallDistance = 0.15,

  powderFallSpeed = 0.025,

  // ==========================================
  // RANDOM POSITION OFFSETS
  // ==========================================

  powderXrange = 0.05,
  powderYrange = 0.4,
  powderZrange = 0.1,

  // ==========================================
  // FLOATING CONTROLS
  // ==========================================

  powderFloatEnabled = true,

  powderFloatSpeed = 1,

  powderFloatX = 0.015,
  powderFloatY = 0.055,
  powderFloatZ = 0.055,

  // ==========================================
  // OPTIONAL POWDER BOUNDARIES
  // ==========================================

  powderBoundaryEnabled = false,

  powderMinX = -Infinity,
  powderMaxX = Infinity,

  powderMinY = -Infinity,
  powderMaxY = Infinity,

  powderMinZ = -Infinity,
  powderMaxZ = Infinity,

}) => {

  // ==========================================
  // GLOBAL REACTION SPEED
  // ==========================================

  const {
    speedUpAmount,
    setSpeedUpAmount,
  } = useContext(InteractionContext)

  // ==========================================
  // LESSON CONTEXT
  // ==========================================

  const {
    setLessonStep,
    selectedLesson,
    lessonStep,
  } = useContext(MainGuidelineContext)

  // ==========================================
  // LIQUID REFS
  // ==========================================

  const liquidRef = useRef(null)

  const initialColorRef = useRef(null)

  const initialOpacityRef = useRef(0)

  const targetColorRef = useRef(null)

  // ==========================================
  // REACTION REFS
  // ==========================================

  const elapsedTimeRef = useRef(0)

  const isFinishedRef = useRef(false)

  const hasReactionCompletedRef = useRef(false)

  // ==========================================
  // POWDER REFS
  // ==========================================

  const powderParticlesRef = useRef([])

  const originalPowderPositionsRef = useRef(
    new WeakMap()
  )

  // ==========================================
  // MATERIAL MANAGEMENT
  // ==========================================

  const ownedLiquidMaterialsRef = useRef(
    new WeakMap()
  )

  const ownedPowderMaterialsRef = useRef(
    new WeakMap()
  )

  const originalPowderColorsRef = useRef(
    new WeakMap()
  )

  // ==========================================
  // RESET REACTION SPEED
  // ==========================================

  useEffect(() => {

    if ([111, 104, 118].includes(lessonStep)) {
      setSpeedUpAmount(1)
    }

  }, [lessonStep])

  // ==========================================
  // APPLY MODEL ROTATION
  // ==========================================

  const applyModelRotation = () => {

    const model = modelRef?.current

    if (!model) return

    if (modelXRotation !== undefined) {
      model.rotation.x = modelXRotation
    }

    if (modelYRotation !== undefined) {
      model.rotation.y = modelYRotation
    }

    if (modelZRotation !== undefined) {
      model.rotation.z = modelZRotation
    }

  }

  // ==========================================
  // APPLY POWDER MATERIAL COLOUR
  // ==========================================

  const applyPowderColor = (particle) => {

    if (!particle.material) return

    // Restore original colour if powderColor
    // is no longer provided

    if (powderColor === undefined || powderColor === null) {

      const originalColors =
        originalPowderColorsRef.current.get(particle)

      if (!originalColors) return

      const materials = Array.isArray(particle.material)
        ? particle.material
        : [particle.material]

      materials.forEach((material, index) => {

        if (material?.color && originalColors[index]) {

          material.color.copy(originalColors[index])

          material.needsUpdate = true

        }

      })

      return

    }

    // ======================================
    // CLONE POWDER MATERIALS INDEPENDENTLY
    // ======================================

    if (
      ownedPowderMaterialsRef.current.get(particle) !==
      particle.material
    ) {

      const previousOwnedMaterial =
        ownedPowderMaterialsRef.current.get(particle)

      const originalMaterials = Array.isArray(particle.material)
        ? particle.material
        : [particle.material]

      // Save original material colours

      originalPowderColorsRef.current.set(
        particle,
        originalMaterials.map((material) =>
          material?.color?.clone() || null
        )
      )

      // Clone single or multiple materials

      const clonedMaterial = Array.isArray(particle.material)

        ? particle.material.map((material) =>
            material.clone()
          )

        : particle.material.clone()

      particle.material = clonedMaterial

      ownedPowderMaterialsRef.current.set(
        particle,
        clonedMaterial
      )

      // Dispose previously owned materials

      if (Array.isArray(previousOwnedMaterial)) {

        previousOwnedMaterial.forEach((material) => {
          material?.dispose()
        })

      } else {

        previousOwnedMaterial?.dispose()

      }

    }

    // ======================================
    // APPLY CUSTOM POWDER COLOUR
    // ======================================

    const materials = Array.isArray(particle.material)
      ? particle.material
      : [particle.material]

    materials.forEach((material) => {

      if (material?.color) {

        material.color.set(powderColor)

        material.needsUpdate = true

      }

    })

  }

  // ==========================================
  // INITIALIZE REACTION
  // ==========================================

  useEffect(() => {

    const model = modelRef?.current

    if (!model) return

    // ========================================
    // RESET REACTION
    // ========================================

    elapsedTimeRef.current = 0

    isFinishedRef.current = false

    hasReactionCompletedRef.current = false

    liquidRef.current = null

    powderParticlesRef.current = []

    // ========================================
    // FIND MAIN LIQUID
    // ========================================

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes("liquid") &&
        !childName.includes("bubble") &&
        !liquidRef.current
      ) {

        liquidRef.current = child

        console.log(
          "Main liquid found:",
          child.name
        )

      }

    })

    // ========================================
    // INITIALIZE LIQUID MATERIAL
    // ========================================

    const liquid = liquidRef.current

    if (liquid) {

      liquid.visible = true

      // Clone only when necessary

      if (
        ownedLiquidMaterialsRef.current.get(liquid) !==
        liquid.material
      ) {

        const previousOwnedMaterial =
          ownedLiquidMaterialsRef.current.get(liquid)

        const clonedMaterial =
          liquid.material.clone()

        liquid.material = clonedMaterial

        ownedLiquidMaterialsRef.current.set(
          liquid,
          clonedMaterial
        )

        previousOwnedMaterial?.dispose()

      }

      liquid.material.transparent = true

      liquid.material.needsUpdate = true

      initialColorRef.current =
        liquid.material.color.clone()

      initialOpacityRef.current =
        liquid.material.opacity

      targetColorRef.current =
        new THREE.Color(finalLiquidColor)

    } else {

      console.warn(
        "Main liquid mesh not found"
      )

    }

    // ========================================
    // FIND POWDER PARTICLES
    // ========================================

    const allPowderParticles = []

    const targetPowderName =
      powderMeshName.toLowerCase()

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes(targetPowderName)
      ) {

        // Hide all powder particles initially

        child.visible = false

        // ====================================
        // APPLY CUSTOM POWDER COLOUR
        // ====================================

        applyPowderColor(child)

        // ====================================
        // SAVE ORIGINAL PARTICLE POSITION
        // ====================================

        if (
          !originalPowderPositionsRef.current.has(child)
        ) {

          originalPowderPositionsRef.current.set(
            child,
            child.position.clone()
          )

        }

        // Restore original particle position

        child.position.copy(
          originalPowderPositionsRef.current.get(child)
        )

        // Reset particle scale

        child.scale.setScalar(powderScale)

        child.updateMatrixWorld(true)

        allPowderParticles.push(child)

      }

    })

    console.log(
      "Powder particles found:",
      allPowderParticles.length
    )

    // ========================================
    // CALCULATE SELECTED POWDER COUNT
    // ========================================

    const percentage = THREE.MathUtils.clamp(
      powderPercentage,
      0,
      100
    )

    const powderCount = Math.round(
      allPowderParticles.length *
      (percentage / 100)
    )

    // ========================================
    // RANDOMLY SHUFFLE PARTICLES
    // ========================================

    const shuffledParticles = [
      ...allPowderParticles
    ]

    for (
      let i = shuffledParticles.length - 1;
      i > 0;
      i--
    ) {

      const j = Math.floor(
        Math.random() * (i + 1)
      )

      ;[
        shuffledParticles[i],
        shuffledParticles[j],
      ] = [
        shuffledParticles[j],
        shuffledParticles[i],
      ]

    }

    const selectedParticles =
      shuffledParticles.slice(
        0,
        powderCount
      )

    // ========================================
    // CALCULATE POWDER APPEARANCE TIMING
    // ========================================

    const appearancePercentage =
      THREE.MathUtils.clamp(
        powderAppearanceStartPercentage,
        0,
        100
      )

    const appearanceStartTime =
      Math.max(0, totalTime) *
      (appearancePercentage / 100)

    const appearanceEndTime =
      appearanceStartTime +
      Math.max(0, powderAppearanceDuration)

    // ========================================
    // INITIALIZE INDIVIDUAL PARTICLES
    // ========================================

    selectedParticles.forEach((particle, index) => {

      // ======================================
      // ORIGINAL POSITION
      // ======================================

      const originalPosition =
        originalPowderPositionsRef.current
          .get(particle)
          .clone()

      // ======================================
      // RANDOM POSITION OFFSETS
      // ======================================

      const randomX =
        THREE.MathUtils.randFloat(
          -powderXrange,
          powderXrange
        )

      const randomY =
        THREE.MathUtils.randFloat(
          -powderYrange,
          powderYrange
        )

      const randomZ =
        THREE.MathUtils.randFloat(
          -powderZrange,
          powderZrange
        )

      const startPosition =
        new THREE.Vector3(
          originalPosition.x + randomX,
          originalPosition.y + randomY,
          originalPosition.z + randomZ
        )

      // ======================================
      // RANDOM INDIVIDUAL PARTICLE SIZE
      // ======================================

      const individualScale =
        powderScale *
        THREE.MathUtils.randFloat(
          powderMinScale,
          powderMaxScale
        )

      // ======================================
      // RANDOM FALLING DISTANCE
      // ======================================

      const fallDistance =
        THREE.MathUtils.randFloat(
          powderfallDistance * 0.5,
          powderfallDistance
        )

      // ======================================
      // RANDOM FALLING SPEED
      // ======================================

      const fallSpeed =
        THREE.MathUtils.randFloat(
          powderFallSpeed * 0.5,
          powderFallSpeed * 1.5
        )

      // ======================================
      // INDIVIDUAL APPEARANCE TIME
      // ======================================

      const startTime = index === 0

        ? appearanceStartTime

        : THREE.MathUtils.randFloat(
            appearanceStartTime,
            appearanceEndTime
          )

      // ======================================
      // RANDOM GROWTH DURATION
      // ======================================

      const growthDuration =
        Math.max(
          0.001,
          powderGrowthDuration *
          THREE.MathUtils.randFloat(
            0.7,
            1.3
          )
        )

      // ======================================
      // RANDOM FLOATING PHASES
      // ======================================

      const floatPhaseX =
        Math.random() * Math.PI * 2

      const floatPhaseY =
        Math.random() * Math.PI * 2

      const floatPhaseZ =
        Math.random() * Math.PI * 2

      // ======================================
      // INDIVIDUAL FLOATING SPEED
      // ======================================

      const floatSpeedMultiplier =
        THREE.MathUtils.randFloat(
          0.6,
          1.4
        )

      // ======================================
      // INDIVIDUAL FLOATING INTENSITY
      // ======================================

      const floatIntensity =
        THREE.MathUtils.randFloat(
          0.5,
          1
        )

      // ======================================
      // INITIAL PARTICLE TRANSFORM
      // ======================================

      particle.position.copy(startPosition)

      particle.scale.setScalar(
        powderGrowthEnabled
          ? 0.001
          : individualScale
      )

      particle.visible = false

      particle.updateMatrixWorld(true)

      // ======================================
      // SAVE PARTICLE DATA
      // ======================================

      powderParticlesRef.current.push({

        particle,

        startPosition,

        startTime,

        individualScale,

        growthDuration,

        fallDistance,

        fallSpeed,

        floatPhaseX,

        floatPhaseY,

        floatPhaseZ,

        floatSpeedMultiplier,

        floatIntensity,

      })

    })

  }, [

    modelRef,

    finalLiquidColor,
    finalLiquidOpacity,

    totalTime,

    liquidColorStartPercentage,
    liquidColorTransitionTime,

    powderMeshName,
    powderColor,
    powderPercentage,

    powderScale,
    powderMinScale,
    powderMaxScale,

    powderGrowthEnabled,
    powderGrowthDuration,

    powderAppearanceStartPercentage,
    powderAppearanceDuration,

    powderfallDistance,
    powderFallSpeed,

    powderXrange,
    powderYrange,
    powderZrange,

  ])

  // ==========================================
  // REACTION ANIMATION
  // ==========================================

  useFrame((_, delta) => {

    if (!modelRef?.current) return

    // ========================================
    // MAINTAIN MODEL ROTATION
    // ========================================

    applyModelRotation()

    // ========================================
    // GLOBAL REACTION SPEED
    // ========================================

    const reactionSpeed =
      Number.isFinite(speedUpAmount) &&
      speedUpAmount > 0

        ? speedUpAmount

        : 1

    // ========================================
    // UPDATE SIMULATED REACTION TIME
    // ========================================

    elapsedTimeRef.current +=
      delta * reactionSpeed

    const elapsedTime =
      elapsedTimeRef.current

    const liquid = liquidRef.current

    // ========================================
    // LIQUID COLOUR AND OPACITY ANIMATION
    // ========================================

    if (liquid && !isFinishedRef.current) {

      // ======================================
      // CALCULATE LIQUID CHANGE START TIME
      // ======================================

      const colorStartPercentage =
        THREE.MathUtils.clamp(
          liquidColorStartPercentage,
          0,
          100
        )

      const colorStartTime =
        Math.max(0, totalTime) *
        (colorStartPercentage / 100)

      // ======================================
      // CALCULATE TRANSITION PROGRESS
      // ======================================

      const colorElapsedTime =
        elapsedTime - colorStartTime

      const progress =

        colorElapsedTime < 0

          ? 0

          : liquidColorTransitionTime <= 0

            ? 1

            : THREE.MathUtils.clamp(
                colorElapsedTime /
                liquidColorTransitionTime,
                0,
                1
              )

      // Smooth colour transition

      const smoothProgress =
        THREE.MathUtils.smoothstep(
          progress,
          0,
          1
        )

      liquid.visible = true

      // ======================================
      // LIQUID COLOUR TRANSITION
      // ======================================

      liquid.material.color.lerpColors(
        initialColorRef.current,
        targetColorRef.current,
        smoothProgress
      )

      // ======================================
      // LIQUID OPACITY TRANSITION
      // ======================================

      liquid.material.opacity =
        THREE.MathUtils.lerp(
          initialOpacityRef.current,
          finalLiquidOpacity,
          smoothProgress
        )

      // ======================================
      // FINAL LIQUID VALUES
      // ======================================

      if (progress >= 1) {

        liquid.material.color.set(
          finalLiquidColor
        )

        liquid.material.opacity =
          finalLiquidOpacity

        isFinishedRef.current = true

        console.log(
          "Final liquid colour applied:",
          finalLiquidColor
        )

      }

    }

    // ========================================
    // POWDER PARTICLE ANIMATION
    // ========================================

    powderParticlesRef.current.forEach((data) => {

      const {

        particle,

        startPosition,

        startTime,

        individualScale,

        growthDuration,

        fallDistance,

        fallSpeed,

        floatPhaseX,

        floatPhaseY,

        floatPhaseZ,

        floatSpeedMultiplier,

        floatIntensity,

      } = data

      // ======================================
      // WAIT FOR PARTICLE APPEARANCE
      // ======================================

      if (elapsedTime < startTime) {

        particle.visible = false

        return

      }

      // ======================================
      // SHOW PARTICLE
      // ======================================

      particle.visible = true

      const particleElapsedTime =
        elapsedTime - startTime

      // ======================================
      // GRADUAL PARTICLE GROWTH
      // ======================================

      if (powderGrowthEnabled) {

        const growthProgress =
          THREE.MathUtils.clamp(
            particleElapsedTime /
            growthDuration,
            0,
            1
          )

        const smoothGrowth =
          THREE.MathUtils.smoothstep(
            growthProgress,
            0,
            1
          )

        particle.scale.setScalar(
          Math.max(
            0.001,
            individualScale * smoothGrowth
          )
        )

      } else {

        particle.scale.setScalar(
          individualScale
        )

      }

      // ======================================
      // DOWNWARD FALLING MOVEMENT
      // ======================================

      const currentFallDistance =
        Math.min(
          particleElapsedTime * fallSpeed,
          fallDistance
        )

      // ======================================
      // SUBTLE FLOATING MOVEMENT
      // ======================================

      let floatX = 0
      let floatY = 0
      let floatZ = 0

      if (powderFloatEnabled) {

        const floatTime =
          particleElapsedTime *
          powderFloatSpeed *
          floatSpeedMultiplier

        // Horizontal movement

        floatX =
          Math.sin(
            floatTime + floatPhaseX
          ) *
          powderFloatX *
          floatIntensity

        // Vertical movement

        floatY =
          Math.sin(
            floatTime + floatPhaseY
          ) *
          powderFloatY *
          floatIntensity

        // Depth movement

        floatZ =
          Math.sin(
            floatTime + floatPhaseZ
          ) *
          powderFloatZ *
          floatIntensity

      }

      // ======================================
      // CALCULATE FINAL PARTICLE POSITION
      // ======================================

      let finalX =
        startPosition.x + floatX

      let finalY =
        startPosition.y -
        currentFallDistance +
        floatY

      let finalZ =
        startPosition.z + floatZ

      // ======================================
      // OPTIONAL PARTICLE BOUNDARIES
      // ======================================

      if (powderBoundaryEnabled) {

        finalX = THREE.MathUtils.clamp(
          finalX,
          powderMinX,
          powderMaxX
        )

        finalY = THREE.MathUtils.clamp(
          finalY,
          powderMinY,
          powderMaxY
        )

        finalZ = THREE.MathUtils.clamp(
          finalZ,
          powderMinZ,
          powderMaxZ
        )

      }

      // ======================================
      // APPLY FINAL PARTICLE POSITION
      // ======================================

      particle.position.set(
        finalX,
        finalY,
        finalZ
      )

    })

    // ========================================
    // REACTION COMPLETION
    // ========================================

    if (
      elapsedTime >= totalTime &&
      !hasReactionCompletedRef.current
    ) {

      // Prevent repeated lesson step updates

      hasReactionCompletedRef.current = true

      if (selectedLesson == 10.5 && lessonStep == 103) {
        setLessonStep(104)
      }

      if (selectedLesson == 10.5 && lessonStep == 110) {
        setLessonStep(111)
      }

      if (selectedLesson == 10.5 && lessonStep == 117) {
        setLessonStep(118)
      }
      if (selectedLesson == 16.2 && lessonStep == 37) {
        setLessonStep(38)
      }
      if (selectedLesson == 16.2 && lessonStep == 43) {
        setLessonStep(44)
      }
      if (selectedLesson == 16.2 && lessonStep == 49) {
        setLessonStep(50)
      }
    }

  })

  return null

}

export default IodobutaneHydolysisReaction