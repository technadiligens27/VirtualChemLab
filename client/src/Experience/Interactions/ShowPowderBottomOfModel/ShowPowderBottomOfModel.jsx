import {
  useEffect,
  useRef,
} from "react"

import {
  useFrame,
} from "@react-three/fiber"

import * as THREE from "three"

const ShowPowderBottomOfModel = ({
  modelRef,

  // Seconds before powder appears.
  startDelay = 0,

  // Fade duration in seconds.
  opacityDuration = 2,

  // Final opacity.
  endOpacity = 1,

  // Powder colour.
  powderColor = "#FFFFFF",

  // Number: 0.8
  // Or array: [1, 0.5, 1]
  powderScale = 1,

  // Powder Y position offset.
  powderYOffset = 0,

}) => {

  const powderMeshesRef = useRef([])
  const elapsedTimeRef = useRef(0)
  const initializedRef = useRef(false)

  // =========================================
  // NORMALIZE MODEL NAME
  // =========================================

  const normalizeName = (name) => {
    return (name || "")
      .toLowerCase()
      .replace(/[-_\s]/g, "")
  }

  // =========================================
  // CHECK POUR POWDER HIERARCHY
  // =========================================

  const isPourPowder = (object) => {

    let current = object

    while (current) {

      if (
        normalizeName(current.name)
          .includes("pourpowder")
      ) {
        return true
      }

      current = current.parent
    }

    return false
  }

  useEffect(() => {

    const model = modelRef?.current

    if (!model) {

      console.warn(
        "[ShowPowderBottomOfModel] Model was not found."
      )

      return
    }

    const liquidMeshes = []

    // =========================================
    // FIX LIQUID MATERIAL RENDERING
    // =========================================

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      // Always hide pouring powder
      if (isPourPowder(child)) {

        child.visible = false

        return
      }

      if (
        child.isMesh &&
        childName.includes("liquid") &&
        !childName.includes("bubble") &&
        !childName.includes("powder") &&
        child.material
      ) {

        const originalMaterial =
          child.material

        const originalVisible =
          child.visible

        const originalRenderOrder =
          child.renderOrder

        const updateLiquidMaterial = (material) => {

          const clonedMaterial =
            material.clone()

          clonedMaterial.transparent =
            true

          clonedMaterial.depthWrite =
            false

          clonedMaterial.depthTest =
            true

          clonedMaterial.needsUpdate =
            true

          return clonedMaterial
        }

        child.material =
          Array.isArray(originalMaterial)
            ? originalMaterial.map(updateLiquidMaterial)
            : updateLiquidMaterial(originalMaterial)

        const clonedMaterials =
          Array.isArray(child.material)
            ? child.material
            : [child.material]

        // Keep liquid visible
        child.visible = true

        // Render liquid after powder
        child.renderOrder = 2

        liquidMeshes.push({
          object: child,
          originalMaterial,
          originalVisible,
          originalRenderOrder,
          clonedMaterials,
        })
      }
    })

    const powderMeshes = []

    const targetScale =
      Array.isArray(powderScale)
        ? new THREE.Vector3(
            powderScale[0] ?? 1,
            powderScale[1] ?? 1,
            powderScale[2] ?? 1
          )
        : new THREE.Vector3(
            powderScale,
            powderScale,
            powderScale
          )

    // =========================================
    // FIND BOTTOM POWDER MESHES
    // =========================================

    model.traverse((child) => {

      const normalizedName =
        normalizeName(child.name)

      // =======================================
      // HIDE POURING POWDER
      // =======================================

      if (isPourPowder(child)) {

        child.visible = false

        return
      }

      if (!child.isMesh) {
        return
      }

      // =======================================
      // ONLY SELECT NORMAL POWDER MESHES
      // =======================================

      if (!normalizedName.includes("powder")) {
        return
      }

      const originalMaterial =
        child.material

      const originalVisible =
        child.visible

      const originalScale =
        child.scale.clone()

      const originalPosition =
        child.position.clone()

      const originalRenderOrder =
        child.renderOrder

      const originalFrustumCulled =
        child.frustumCulled

      const originalMaterials =
        Array.isArray(originalMaterial)
          ? originalMaterial
          : [originalMaterial]

      const clonedMaterials =
        originalMaterials.map(
          (material) => {

            if (!material) {
              return null
            }

            const clonedMaterial =
              material.clone()

            clonedMaterial.color?.set(
              powderColor
            )

            clonedMaterial.transparent =
              true

            clonedMaterial.opacity = 0

            clonedMaterial.depthWrite =
              false

            clonedMaterial.depthTest =
              true

            clonedMaterial.needsUpdate =
              true

            return clonedMaterial
          }
        )

      child.material =
        Array.isArray(originalMaterial)
          ? clonedMaterials
          : clonedMaterials[0]

      // Initially invisible
      child.visible = false

      console.log(
        "Selected bottom powder:",
        child.name
      )

      console.log(
        "Original powder scale:",
        originalScale.toArray()
      )

      console.log(
        "Target powder scale:",
        targetScale.toArray()
      )

      console.log(
        "Powder position:",
        child.position.toArray()
      )

      // =========================================
      // APPLY POWDER SCALE
      // =========================================

      child.scale
        .copy(originalScale)
        .multiply(targetScale)

      // =========================================
      // APPLY POWDER Y POSITION OFFSET
      // =========================================

      child.position.y =
        originalPosition.y + powderYOffset

      // Render powder before liquid
      child.renderOrder = 1

      child.frustumCulled = false

      child.updateMatrixWorld(true)

      powderMeshes.push({
        object: child,
        materials: clonedMaterials,
        originalMaterial,
        originalVisible,
        originalScale,
        originalPosition,
        originalRenderOrder,
        originalFrustumCulled,
      })
    })

    powderMeshesRef.current =
      powderMeshes

    elapsedTimeRef.current = 0

    initializedRef.current = true

    if (powderMeshes.length === 0) {

      console.warn(
        '[ShowPowderBottomOfModel] No valid bottom powder mesh was found.'
      )
    }

    // =========================================
    // CLEANUP
    // =========================================

    return () => {

      powderMeshes.forEach(
        ({
          object,
          materials,
          originalMaterial,
          originalVisible,
          originalScale,
          originalPosition,
          originalRenderOrder,
          originalFrustumCulled,
        }) => {

          object.material =
            originalMaterial

          materials.forEach(
            (material) => {
              material?.dispose()
            }
          )

          object.visible =
            originalVisible

          object.scale.copy(
            originalScale
          )

          object.position.copy(
            originalPosition
          )

          object.renderOrder =
            originalRenderOrder

          object.frustumCulled =
            originalFrustumCulled

          object.updateMatrixWorld(true)
        }
      )

      // =====================================
      // RESTORE ORIGINAL LIQUID PROPERTIES
      // =====================================

      liquidMeshes.forEach(
        ({
          object,
          originalMaterial,
          originalVisible,
          originalRenderOrder,
          clonedMaterials,
        }) => {

          object.material =
            originalMaterial

          object.visible =
            originalVisible

          object.renderOrder =
            originalRenderOrder

          clonedMaterials.forEach(
            (material) => {
              material?.dispose()
            }
          )

          object.updateMatrixWorld(true)
        }
      )

      powderMeshesRef.current = []

      elapsedTimeRef.current = 0

      initializedRef.current = false
    }

  }, [
    modelRef,
    powderColor,
    powderScale,
    powderYOffset,
  ])

  // =========================================
  // POWDER OPACITY ANIMATION
  // =========================================

  useFrame((_, delta) => {

    if (!initializedRef.current) {
      return
    }

    elapsedTimeRef.current += delta

    if (
      elapsedTimeRef.current <
      startDelay
    ) {
      return
    }

    const safeDuration =
      Math.max(
        opacityDuration,
        0.001
      )

    const progress =
      THREE.MathUtils.clamp(
        (
          elapsedTimeRef.current -
          startDelay
        ) / safeDuration,
        0,
        1
      )

    const currentOpacity =
      THREE.MathUtils.lerp(
        0,
        THREE.MathUtils.clamp(
          endOpacity,
          0,
          1
        ),
        progress
      )

    powderMeshesRef.current.forEach(
      ({
        object,
        materials,
      }) => {

        // =====================================
        // NEVER SHOW POURING POWDER
        // =====================================

        if (isPourPowder(object)) {

          object.visible = false

          return
        }

        // Show normal bottom powder
        object.visible = true

        materials.forEach(
          (material) => {

            if (!material) {
              return
            }

            material.transparent =
              currentOpacity < 1

            material.opacity =
              currentOpacity

            material.depthWrite =
              currentOpacity >= 1

            material.depthTest =
              true

            material.color?.set(
              powderColor
            )

            material.needsUpdate = true
          }
        )
      }
    )
  })

  return null
}

export default ShowPowderBottomOfModel