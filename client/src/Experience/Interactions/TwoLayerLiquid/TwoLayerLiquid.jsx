import {
  useContext,
  useEffect,
  useRef,
} from "react"

import {
  useFrame,
} from "@react-three/fiber"

import * as THREE from "three"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

const TwoLayerLiquid = ({

  modelRef,

  // ==========================================
  // LAYER COLOURS
  // ==========================================

  bottomColor = "#B8DEF3",
  topColor = "#E8C65A",

  // ==========================================
  // LAYER OPACITY
  // ==========================================

  bottomOpacity = 0.45,
  topOpacity = 0.45,

  // ==========================================
  // LAYER BOUNDARY
  // ==========================================

  layerSplit = 0.5,

  // ==========================================
  // ANIMATION SETTINGS
  // ==========================================

  startDelay = 0,
  transitionDuration = 3,

  // ==========================================
  // BOUNDARY SOFTNESS
  // ==========================================

  initialBoundarySoftness = 0.5,
  finalBoundarySoftness = 0.001,

}) => {

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  const hasAdvancedRef = useRef(false)

  const liquidMaterialsRef = useRef([])

  const elapsedTimeRef = useRef(0)

  // ==========================================
  // INITIALIZE LIQUID SHADER
  // ==========================================

  useEffect(() => {

    const model = modelRef?.current

    if (!model) return

    const liquidMeshes = []

    liquidMaterialsRef.current = []

    model.traverse((child) => {

      const name =
        child.name?.toLowerCase() || ""

      if (
        !child.isMesh ||
        !name.includes("liquid") ||
        name.includes("bubble") ||
        name.includes("powder") ||
        !child.material ||
        !child.geometry
      ) {
        return
      }

      // ======================================
      // SAVE ORIGINAL MATERIAL
      // ======================================

      const originalMaterial =
        child.material

      const originalMaterials =
        Array.isArray(originalMaterial)
          ? originalMaterial
          : [originalMaterial]

      // ======================================
      // CALCULATE LIQUID GEOMETRY HEIGHT
      // ======================================

      child.geometry.computeBoundingBox()

      const boundingBox =
        child.geometry.boundingBox

      const minimumY =
        boundingBox.min.y

      const maximumY =
        boundingBox.max.y

      const liquidHeight =
        Math.max(
          maximumY - minimumY,
          0.0001
        )

      // ======================================
      // CREATE CUSTOM LIQUID MATERIAL
      // ======================================

      const clonedMaterials =
        originalMaterials.map((material) => {

          if (!material?.isMeshStandardMaterial) {
            return material
          }

          const clonedMaterial =
            material.clone()

          // Preserve original depthWrite settings.
          // Transparency is required for layer opacity.

          clonedMaterial.transparent = true

          // ==================================
          // SHADER UNIFORMS
          // ==================================

          const uniforms = {

            uBottomColor: {
              value: material.color.clone(),
            },

            uTopColor: {
              value: material.color.clone(),
            },

            uBottomOpacity: {
              value: material.opacity,
            },

            uTopOpacity: {
              value: material.opacity,
            },

            uLayerSplit: {
              value: 0.5,
            },

            uMinimumY: {
              value: minimumY,
            },

            uLiquidHeight: {
              value: liquidHeight,
            },

            // Initially the liquid is not separated.

            uSeparationProgress: {
              value: 0,
            },

            // Initially the boundary is very soft.

            uBoundarySoftness: {
              value: 0.5,
            },

            // Preserve original material appearance
            // until the animation begins.

            uTransitionProgress: {
              value: 0,
            },

          }

          // ==================================
          // MODIFY EXISTING SHADER
          // ==================================

          clonedMaterial.onBeforeCompile =
            (shader) => {

              Object.assign(
                shader.uniforms,
                uniforms
              )

              // ==============================
              // VERTEX SHADER
              // ==============================

              shader.vertexShader =
                shader.vertexShader.replace(

                  "#include <common>",

                  `
                  #include <common>

                  varying float vLiquidY;
                  `
                )

              shader.vertexShader =
                shader.vertexShader.replace(

                  "#include <begin_vertex>",

                  `
                  #include <begin_vertex>

                  vLiquidY = position.y;
                  `
                )

              // ==============================
              // FRAGMENT SHADER
              // ==============================

              shader.fragmentShader =
                shader.fragmentShader.replace(

                  "#include <common>",

                  `
                  #include <common>

                  varying float vLiquidY;

                  uniform vec3 uBottomColor;
                  uniform vec3 uTopColor;

                  uniform float uBottomOpacity;
                  uniform float uTopOpacity;

                  uniform float uLayerSplit;
                  uniform float uMinimumY;
                  uniform float uLiquidHeight;

                  uniform float uSeparationProgress;
                  uniform float uBoundarySoftness;

                  uniform float uTransitionProgress;
                  `
                )

              shader.fragmentShader =
                shader.fragmentShader.replace(

                  "#include <color_fragment>",

                  `
                  #include <color_fragment>

                  // ==========================
                  // NORMALIZED LIQUID HEIGHT
                  // ==========================

                  float normalizedHeight = clamp(
                    (vLiquidY - uMinimumY)
                    / uLiquidHeight,
                    0.0,
                    1.0
                  );

                  // ==========================
                  // GRADUAL LAYER BOUNDARY
                  // ==========================

                  float softness = max(
                    uBoundarySoftness,
                    0.0001
                  );

                  float separatedMask = smoothstep(
                    uLayerSplit - softness,
                    uLayerSplit + softness,
                    normalizedHeight
                  );

                  // ==========================
                  // GRADUAL SEPARATION
                  // ==========================

                  float layerMask = mix(
                    1.0 - uLayerSplit,
                    separatedMask,
                    uSeparationProgress
                  );

                  // ==========================
                  // LAYER COLOUR
                  // ==========================

                  vec3 layerColor = mix(
                    uBottomColor,
                    uTopColor,
                    layerMask
                  );

                  // ==========================
                  // LAYER OPACITY
                  // ==========================

                  float layerOpacity = mix(
                    uBottomOpacity,
                    uTopOpacity,
                    layerMask
                  );

                  // ==========================
                  // SMOOTH MATERIAL TRANSITION
                  // ==========================

                  diffuseColor.rgb = mix(
                    diffuseColor.rgb,
                    layerColor,
                    uTransitionProgress
                  );

                  diffuseColor.a = mix(
                    diffuseColor.a,
                    layerOpacity,
                    uTransitionProgress
                  );
                  `
                )

            }

          clonedMaterial.customProgramCacheKey =
            () => "two-layer-liquid-v3"

          clonedMaterial.needsUpdate = true

          // ==================================
          // STORE ANIMATION DATA
          // ==================================

          liquidMaterialsRef.current.push({

            uniforms,

            originalBottomColor:
              material.color.clone(),

            originalTopColor:
              material.color.clone(),

            originalBottomOpacity:
              material.opacity,

            originalTopOpacity:
              material.opacity,

            originalSeparationProgress: 0,

            originalBoundarySoftness: 0.5,

            originalTransitionProgress: 0,

          })

          return clonedMaterial

        })

      // ======================================
      // ASSIGN CLONED MATERIAL
      // ======================================

      child.material =
        Array.isArray(originalMaterial)
          ? clonedMaterials
          : clonedMaterials[0]

      liquidMeshes.push({

        object: child,

        originalMaterial,

        assignedMaterial: child.material,

        clonedMaterials,

        originalMaterials,

      })

      console.log(
        "[TwoLayerLiquid] Liquid mesh:",
        child.name
      )

    })

    elapsedTimeRef.current = 0

    // ==========================================
    // CLEANUP ON UNMOUNT
    // ==========================================

    return () => {

      liquidMeshes.forEach(
        ({
          object,
          originalMaterial,
          assignedMaterial,
          clonedMaterials,
          originalMaterials,
        }) => {

          if (
            object.material === assignedMaterial
          ) {

            object.material =
              originalMaterial

          }

          clonedMaterials.forEach(
            (material, index) => {

              if (
                material !== originalMaterials[index]
              ) {

                material?.dispose()

              }

            }
          )

        }
      )

      liquidMaterialsRef.current = []

      elapsedTimeRef.current = 0

    }

  }, [modelRef])

  // ==========================================
  // UPDATE ANIMATION TARGETS
  // ==========================================

  useEffect(() => {

    elapsedTimeRef.current = 0
    hasAdvancedRef.current = false

    liquidMaterialsRef.current.forEach(
      (liquid) => {

        const { uniforms } = liquid

        // ======================================
        // SAVE CURRENT COLOURS
        // ======================================

        liquid.originalBottomColor.copy(
          uniforms.uBottomColor.value
        )

        liquid.originalTopColor.copy(
          uniforms.uTopColor.value
        )

        // ======================================
        // SAVE CURRENT OPACITY
        // ======================================

        liquid.originalBottomOpacity =
          uniforms.uBottomOpacity.value

        liquid.originalTopOpacity =
          uniforms.uTopOpacity.value

        // ======================================
        // SAVE CURRENT SEPARATION
        // ======================================

        liquid.originalSeparationProgress =
          uniforms.uSeparationProgress.value

        liquid.originalTransitionProgress =
          uniforms.uTransitionProgress.value

        if (
          liquid.originalSeparationProgress === 0
        ) {

          uniforms.uBoundarySoftness.value =
            initialBoundarySoftness

        }

        liquid.originalBoundarySoftness =
          uniforms.uBoundarySoftness.value

        // ======================================
        // SET NEW TARGET COLOURS
        // ======================================

        liquid.targetBottomColor =
          new THREE.Color(bottomColor)

        liquid.targetTopColor =
          new THREE.Color(topColor)

        // ======================================
        // LAYER SPLIT
        // ======================================

        liquid.originalLayerSplit =
          uniforms.uLayerSplit.value

        liquid.targetLayerSplit =
          THREE.MathUtils.clamp(
            layerSplit,
            0,
            1
          )

        // Set the initial split immediately while
        // the liquid is still visually uniform.

        if (
          liquid.originalSeparationProgress === 0
        ) {

          uniforms.uLayerSplit.value =
            liquid.targetLayerSplit

          liquid.originalLayerSplit =
            liquid.targetLayerSplit

        }

      }
    )

  }, [

    modelRef,

    bottomColor,
    topColor,

    bottomOpacity,
    topOpacity,

    layerSplit,

    startDelay,
    transitionDuration,

    initialBoundarySoftness,
    finalBoundarySoftness,

  ])

  // ==========================================
  // GRADUAL COLOUR AND LAYER SEPARATION
  // ==========================================

  useFrame((_, delta) => {

    if (!liquidMaterialsRef.current.length) {
      return
    }

    // Stop updating after completion.

    if (
      elapsedTimeRef.current >=
      startDelay + Math.max(
        transitionDuration,
        0.0001
      )
    ) {
      return
    }

    elapsedTimeRef.current += delta

    // ========================================
    // START DELAY
    // ========================================

    if (
      elapsedTimeRef.current < startDelay
    ) {
      return
    }

    // ========================================
    // ANIMATION PROGRESS
    // ========================================

    const progress =
      THREE.MathUtils.clamp(

        (
          elapsedTimeRef.current -
          startDelay
        ) /

        Math.max(
          transitionDuration,
          0.0001
        ),

        0,
        1
      )

    // Smooth acceleration and deceleration.

    const smoothProgress =
      THREE.MathUtils.smoothstep(
        progress,
        0,
        1
      )

    liquidMaterialsRef.current.forEach(
      ({

        uniforms,

        originalBottomColor,
        originalTopColor,

        originalBottomOpacity,
        originalTopOpacity,

        originalSeparationProgress,
        originalBoundarySoftness,
        originalTransitionProgress,

        originalLayerSplit,
        targetLayerSplit,

        targetBottomColor,
        targetTopColor,

      }) => {

        if (
          !targetBottomColor ||
          !targetTopColor
        ) {
          return
        }

        // ======================================
        // BOTTOM LAYER COLOUR
        // ======================================

        uniforms.uBottomColor.value.lerpColors(

          originalBottomColor,

          targetBottomColor,

          smoothProgress

        )

        // ======================================
        // TOP LAYER COLOUR
        // ======================================

        uniforms.uTopColor.value.lerpColors(

          originalTopColor,

          targetTopColor,

          smoothProgress

        )

        // ======================================
        // BOTTOM LAYER OPACITY
        // ======================================

        uniforms.uBottomOpacity.value =
          THREE.MathUtils.lerp(

            originalBottomOpacity,

            bottomOpacity,

            smoothProgress

          )

        // ======================================
        // TOP LAYER OPACITY
        // ======================================

        uniforms.uTopOpacity.value =
          THREE.MathUtils.lerp(

            originalTopOpacity,

            topOpacity,

            smoothProgress

          )

        // ======================================
        // GRADUAL LAYER SEPARATION
        // ======================================

        uniforms.uSeparationProgress.value =
          THREE.MathUtils.lerp(

            originalSeparationProgress,

            1,

            smoothProgress

          )

        // ======================================
        // GRADUALLY SHARPEN BOUNDARY
        // ======================================

        uniforms.uBoundarySoftness.value =
          THREE.MathUtils.lerp(

            originalBoundarySoftness,

            finalBoundarySoftness,

            smoothProgress

          )

        // ======================================
        // SMOOTH MATERIAL TRANSITION
        // ======================================

        uniforms.uTransitionProgress.value =
          THREE.MathUtils.lerp(

            originalTransitionProgress,

            1,

            smoothProgress

          )

        // ======================================
        // SMOOTH LAYER SPLIT TRANSITION
        // ======================================

        uniforms.uLayerSplit.value =
          THREE.MathUtils.lerp(

            originalLayerSplit,

            targetLayerSplit,

            smoothProgress

          )

      }
    )

    // ==========================================
    // ADVANCE LESSON AFTER REACTION COMPLETES
    // ==========================================

    if ( progress >= 1 && !hasAdvancedRef.current && selectedLesson === 24.1 && lessonStep === 27) {
      hasAdvancedRef.current = true
      setLessonStep(28)
    }

  })

  return null
}

export default TwoLayerLiquid
