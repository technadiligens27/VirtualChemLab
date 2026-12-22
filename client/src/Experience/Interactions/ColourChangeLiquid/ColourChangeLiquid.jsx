import { useEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

const ColourChangeLiquid = ({
  modelRef,
  colorTo = "#FFFFFF",
  opacity = 0.35,
  colorChangeSpeed = 1,
}) => {

  const liquidMaterialsRef = useRef([])

  const targetColorRef = useRef(
    new THREE.Color(colorTo)
  )

  const progressRef = useRef(0)

  // =========================================
  // FIND LIQUID CHILDREN
  // =========================================

  useEffect(() => {

    const model = modelRef?.current

    if (!model) return

    liquidMaterialsRef.current = []

    progressRef.current = 0

    targetColorRef.current.set(colorTo)

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes("liquid") &&
        !childName.includes("bubble") &&
        child.material
      ) {

        // Clone materials independently
        child.material = Array.isArray(child.material)
          ? child.material.map((material) => material.clone())
          : child.material.clone()

        const materials = Array.isArray(child.material)
          ? child.material
          : [child.material]

        materials.forEach((material) => {

          if (!material.color) return

          material.transparent = true

          material.needsUpdate = true

          liquidMaterialsRef.current.push({

            material,

            originalColor: material.color.clone(),

            originalOpacity: material.opacity,

          })

        })

      }

    })

  }, [modelRef, colorTo, opacity])

  // =========================================
  // ANIMATE COLOUR AND OPACITY
  // =========================================

  useFrame((_, delta) => {

    if (!liquidMaterialsRef.current.length) return

    if (progressRef.current >= 1) return

    progressRef.current = Math.min(
      progressRef.current + delta * colorChangeSpeed,
      1
    )

    const progress = progressRef.current

    liquidMaterialsRef.current.forEach(({
      material,
      originalColor,
      originalOpacity,
    }) => {

      // Change colour gradually
      material.color.lerpColors(
        originalColor,
        targetColorRef.current,
        progress
      )

      // Change opacity gradually
      material.opacity = THREE.MathUtils.lerp(
        originalOpacity,
        opacity,
        progress
      )

    })

  })

  return null
}

export default ColourChangeLiquid