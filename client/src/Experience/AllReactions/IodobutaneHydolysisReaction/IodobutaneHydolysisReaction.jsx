import { useEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

const IodobutaneHydolysisReaction = ({
  modelRef,

  // MODEL ROTATION CONTROLS
  modelXRotation,
  modelYRotation = -1,
  modelZRotation,

  // LIQUID CONTROLS
  finalLiquidColor = "#f5e580",
  totalTime = 5,
  finalLiquidOpacity = 0.4,

  // POWDER CONTROLS
  powderPercentage = 100,
  powderScale = 1,

  powderfallDistance = 0.5,
  powderFallSpeed = 0.4,

  powderXrange = 0.04,
  powderYrange = 0.6,
  powderZrange = 0.2,

  // FLOATING CONTROLS
  powderFloatEnabled = true,
  powderFloatSpeed = 1,

  powderFloatX = 0.055,
  powderFloatY = 0.055,
  powderFloatZ = 0.055,

}) => {

  const liquidRef = useRef(null)

  const initialColorRef = useRef(null)
  const initialOpacityRef = useRef(0)
  const targetColorRef = useRef(null)

  const elapsedTimeRef = useRef(0)
  const isFinishedRef = useRef(false)

  const powderParticlesRef = useRef([])

  const originalPowderPositionsRef = useRef(
    new WeakMap()
  )


  // =========================================
  // APPLY MODEL ROTATION
  // =========================================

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


  // =========================================
  // INITIALIZE LIQUID AND POWDER
  // =========================================

  useEffect(() => {

    const model = modelRef?.current

    if (!model) return

    elapsedTimeRef.current = 0
    isFinishedRef.current = false

    liquidRef.current = null
    powderParticlesRef.current = []


    // =========================================
    // FIND MAIN LIQUID
    // =========================================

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


    // =========================================
    // INITIALIZE MAIN LIQUID MATERIAL
    // =========================================

    const liquid = liquidRef.current

    if (liquid) {

      liquid.visible = true

      liquid.material = liquid.material.clone()

      liquid.material.transparent = true
      liquid.material.needsUpdate = true

      initialColorRef.current =
        liquid.material.color.clone()

      initialOpacityRef.current =
        liquid.material.opacity

      targetColorRef.current =
        new THREE.Color(finalLiquidColor)

    } else {

      console.warn("Main liquid mesh not found")

    }


    // =========================================
    // FIND ALL BUBBLE-IODOBUTANE POWDER MESHES
    // =========================================

    const allPowderParticles = []

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes("bubble-iodobutane")
      ) {

        // Initially hidden
        child.visible = false


        // Save original powder position
        if (
          !originalPowderPositionsRef.current.has(child)
        ) {

          originalPowderPositionsRef.current.set(
            child,
            child.position.clone()
          )

        }


        // Restore original position
        child.position.copy(
          originalPowderPositionsRef.current.get(child)
        )


        // Apply uniform powder scale
        child.scale.setScalar(powderScale)

        child.updateMatrixWorld(true)

        allPowderParticles.push(child)

      }

    })

    console.log(
      "Iodobutane powder count:",
      allPowderParticles.length
    )


    // =========================================
    // CALCULATE POWDER COUNT
    // =========================================

    const percentage = THREE.MathUtils.clamp(
      powderPercentage,
      0,
      100
    )

    const powderCount = Math.round(
      allPowderParticles.length *
      (percentage / 100)
    )


    // =========================================
    // RANDOMLY SHUFFLE POWDER PARTICLES
    // =========================================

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


    // =========================================
    // SELECT POWDER PERCENTAGE
    // =========================================

    const selectedParticles =
      shuffledParticles.slice(0, powderCount)


    // =========================================
    // INITIALIZE INDIVIDUAL POWDER PARTICLES
    // =========================================

    selectedParticles.forEach((particle) => {

      const originalPosition =
        originalPowderPositionsRef.current
          .get(particle)
          .clone()


      // =========================================
      // RANDOM POSITION OFFSETS
      // =========================================

      const randomX = THREE.MathUtils.randFloat(
        -powderXrange,
        powderXrange
      )

      const randomY = THREE.MathUtils.randFloat(
        -powderYrange,
        powderYrange
      )

      const randomZ = THREE.MathUtils.randFloat(
        -powderZrange,
        powderZrange
      )


      const startPosition = new THREE.Vector3(

        originalPosition.x + randomX,

        originalPosition.y + randomY,

        originalPosition.z + randomZ

      )


      // =========================================
      // RANDOM FALLING DISTANCE
      // =========================================

      const fallDistance =
        THREE.MathUtils.randFloat(
          powderfallDistance * 0.5,
          powderfallDistance
        )


      // =========================================
      // RANDOM FALLING SPEED
      // =========================================

      const fallSpeed =
        THREE.MathUtils.randFloat(
          powderFallSpeed * 0.5,
          powderFallSpeed * 1.5
        )


      // =========================================
      // RANDOM APPEARANCE TIME
      // =========================================

      const startTime = THREE.MathUtils.randFloat(
        0,
        Math.max(0, totalTime * 0.8)
      )


      // =========================================
      // RANDOM FLOATING PHASES
      // =========================================

      const floatPhaseX =
        Math.random() * Math.PI * 2

      const floatPhaseY =
        Math.random() * Math.PI * 2

      const floatPhaseZ =
        Math.random() * Math.PI * 2


      // =========================================
      // INDIVIDUAL FLOATING SPEED
      // =========================================

      const floatSpeedMultiplier =
        THREE.MathUtils.randFloat(
          0.6,
          1.4
        )


      // =========================================
      // INDIVIDUAL FLOATING INTENSITY
      // =========================================

      const floatIntensity =
        THREE.MathUtils.randFloat(
          0.5,
          1
        )


      // =========================================
      // INITIAL POWDER TRANSFORM
      // =========================================

      particle.position.copy(startPosition)

      particle.scale.setScalar(powderScale)

      particle.visible = false

      particle.updateMatrixWorld(true)


      // =========================================
      // SAVE PARTICLE ANIMATION DATA
      // =========================================

      powderParticlesRef.current.push({

        particle,

        startPosition,
        startTime,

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

    powderPercentage,
    powderScale,

    powderfallDistance,
    powderFallSpeed,

    powderXrange,
    powderYrange,
    powderZrange,
  ])


  // =========================================
  // REACTION ANIMATION
  // =========================================

  useFrame((_, delta) => {

    // =========================================
    // MAINTAIN MODEL ROTATION
    // =========================================

    applyModelRotation()


    // =========================================
    // UPDATE REACTION TIME
    // =========================================

    elapsedTimeRef.current += delta

    const elapsedTime =
      elapsedTimeRef.current

    const liquid = liquidRef.current


    // =========================================
    // MAIN LIQUID COLOUR AND OPACITY
    // =========================================

    if (liquid && !isFinishedRef.current) {

      const progress = totalTime <= 0
        ? 1
        : Math.min(
            elapsedTime / totalTime,
            1
          )


      // Ensure liquid is visible
      liquid.visible = true


      // Gradually change main liquid colour
      liquid.material.color.lerpColors(

        initialColorRef.current,

        targetColorRef.current,

        progress

      )


      // Gradually change main liquid opacity
      liquid.material.opacity =
        THREE.MathUtils.lerp(

          initialOpacityRef.current,

          finalLiquidOpacity,

          progress

        )


      // =========================================
      // FINAL LIQUID VALUES
      // =========================================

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


    // =========================================
    // POWDER PARTICLE ANIMATION
    // =========================================

    powderParticlesRef.current.forEach((data) => {

      const {
        particle,

        startPosition,
        startTime,

        fallDistance,
        fallSpeed,

        floatPhaseX,
        floatPhaseY,
        floatPhaseZ,

        floatSpeedMultiplier,
        floatIntensity,

      } = data


      // Maintain uniform powder scale
      particle.scale.setScalar(powderScale)


      // =========================================
      // WAIT UNTIL PARTICLE APPEARANCE TIME
      // =========================================

      if (elapsedTime < startTime) {

        particle.visible = false

        return

      }


      // =========================================
      // FORCE POWDER PARTICLE VISIBILITY
      // =========================================

      particle.visible = true


      const particleElapsedTime =
        elapsedTime - startTime


      // =========================================
      // DOWNWARD FALLING MOVEMENT
      // =========================================

      const currentFallDistance = Math.min(

        particleElapsedTime * fallSpeed,

        fallDistance

      )


      // =========================================
      // SUBTLE FLOATING MOVEMENT
      // =========================================

      let floatX = 0
      let floatY = 0
      let floatZ = 0


      if (powderFloatEnabled) {

        const floatTime =
          particleElapsedTime *
          powderFloatSpeed *
          floatSpeedMultiplier


        // Horizontal floating
        floatX =
          Math.sin(
            floatTime + floatPhaseX
          ) *
          powderFloatX *
          floatIntensity


        // Vertical floating
        floatY =
          Math.sin(
            floatTime + floatPhaseY
          ) *
          powderFloatY *
          floatIntensity


        // Depth floating
        floatZ =
          Math.sin(
            floatTime + floatPhaseZ
          ) *
          powderFloatZ *
          floatIntensity

      }


      // =========================================
      // COMBINE FALLING AND FLOATING MOVEMENT
      // =========================================

      particle.position.set(

        startPosition.x + floatX,

        startPosition.y -
        currentFallDistance +
        floatY,

        startPosition.z + floatZ

      )

    })

  })


  return null
}

export default IodobutaneHydolysisReaction