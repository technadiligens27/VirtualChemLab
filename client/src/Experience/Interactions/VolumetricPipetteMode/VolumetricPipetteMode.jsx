import {
  useContext,
  useEffect,
  useRef,
} from "react"

import * as THREE from "three"

import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext"

const VolumetricPipetteMode = ({
  modelRef,

  // Desktop parameters
  xOffset = 0,
  yOffset = 2.5,
  modelYOffset = -0.6,
  modelScale = 0.8,
  pipetteScale = 0.5,

  // Mobile parameters
  mobileXOffset = xOffset,
  mobileYOffset = 2,
  mobileModelYOffset = -0.9,
  mobileModelScale = 0.5,
  mobilePipetteScale = 0.35,
}) => {
  const {
    volumetricPipetteRef,
    volumetricBung,
  } = useContext(
    ModelContext
  )

  const {isTouchDevice} = useContext(InteractionContext)

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(
    MainGuidelineContext
  )

  // =========================================================
  // DEVICE SPECIFIC PARAMETERS
  // =========================================================

  const activeXOffset =
    isTouchDevice ? mobileXOffset : xOffset

  const activeYOffset =
    isTouchDevice ? mobileYOffset : yOffset

  const activeModelYOffset =
    isTouchDevice ? mobileModelYOffset : modelYOffset

  const activeModelScale =
    isTouchDevice ? mobileModelScale : modelScale

  const activePipetteScale =
    isTouchDevice ? mobilePipetteScale : pipetteScale

  const originalPipettePositionRef =
    useRef(null)

  const originalPipetteRotationRef =
    useRef(null)

  const originalPipetteScaleRef =
    useRef(null)

  const originalModelPositionRef =
    useRef(null)

  const originalModelRotationRef =
    useRef(null)

  const originalModelScaleRef =
    useRef(null)

  const originalBungVisibilityRef =
    useRef(false)

  // =========================================================
  // CAP CHILDREN
  // =========================================================

  const capRefs =
    useRef([])

  // =========================================================
  // BUNG VISIBILITY
  // =========================================================

  useEffect(() => {
    if (
      !volumetricBung?.current
    ) {
      return
    }

    // Store whatever visibility it had
    // BEFORE entering mode

    originalBungVisibilityRef.current =
      volumetricBung.current.visible

    // While in Volumetric Pipette Mode,
    // bung is always hidden

    volumetricBung.current.visible =
      false

    return () => {
      if (
        !volumetricBung?.current
      ) {
        return
      }

      // Restore exactly what it was before

      volumetricBung.current.visible =
        originalBungVisibilityRef.current
    }
  }, [
    volumetricBung,
  ])

  // =========================================================
  // MODEL CAP VISIBILITY
  // =========================================================

  useEffect(() => {
    if (
      !modelRef?.current
    ) {
      return
    }

    capRefs.current = []

    modelRef.current.traverse(
      (child) => {
        const childName =
          child.name
            ?.toLowerCase() ||
          ""

        if (
          childName.includes(
            "cap"
          )
        ) {
          capRefs.current.push(
            child
          )

          child.visible =
            false
        }
      }
    )

    return () => {
      capRefs.current.forEach(
        (cap) => {
          if (
            cap
          ) {
            cap.visible =
              true

            cap.updateMatrixWorld(
              true
            )
          }
        }
      )

      capRefs.current = []
    }
  }, [
    modelRef,
  ])

  // =========================================================
  // LESSON STEP CHANGES
  // =========================================================

  useEffect(() => {
    if (
      selectedLesson === 11 &&
      lessonStep === 8
    ) {
      setLessonStep(
        9
      )
    }

    if (
      selectedLesson === 11 &&
      lessonStep === 13
    ) {
      setLessonStep(
        14
      )
    }

    if (
      selectedLesson === 11 &&
      lessonStep === 36
    ) {
      setLessonStep(
        37
      )
    }

    if (
      selectedLesson === 11 &&
      lessonStep === 41
    ) {
      setLessonStep(
        42
      )
    }

    if (
      selectedLesson === 12.2 &&
      lessonStep === 68
    ) {
      setLessonStep(
        69
      )
    }

    if (
      selectedLesson === 12.2 &&
      lessonStep === 73
    ) {
      setLessonStep(
        74
      )
    }

    if (
      selectedLesson === 12.2 &&
      lessonStep === 92
    ) {
      setLessonStep(
        93
      )
    }

    if (
      selectedLesson === 12.2 &&
      lessonStep === 97
    ) {
      setLessonStep(
        98
      )
    }
  }, [
    selectedLesson,
    lessonStep,
    setLessonStep,
  ])

  // =========================================================
  // POSITION MODELS
  // =========================================================

  useEffect(() => {
    if (
      !modelRef?.current ||
      !volumetricPipetteRef?.current
    ) {
      return
    }

    const pipette =
      volumetricPipetteRef.current

    const model =
      modelRef.current

    originalPipettePositionRef.current =
      pipette.position.clone()

    originalPipetteRotationRef.current =
      pipette.rotation.clone()

    originalPipetteScaleRef.current =
      pipette.scale.clone()

    originalModelPositionRef.current =
      model.position.clone()

    originalModelRotationRef.current =
      model.rotation.clone()

    originalModelScaleRef.current =
      model.scale.clone()

    // =======================================================
    // MODEL POSITION
    // =======================================================

    model.position.x =
      0

    model.position.y +=
      activeModelYOffset

    model.scale.set(
      activeModelScale,
      activeModelScale,
      activeModelScale
    )

    // =======================================================
    // PIPETTE SCALE
    // =======================================================

    pipette.scale.set(
      activePipetteScale,
      activePipetteScale,
      activePipetteScale
    )

    // =======================================================
    // FIND STIR POINT
    // =======================================================

    let stir =
      null

    model.traverse(
      (child) => {
        if (
          child.name
            ?.toLowerCase()
            .includes(
              "stir"
            )
        ) {
          stir =
            child
        }
      }
    )

    if (
      !stir
    ) {
      return
    }

    // =======================================================
    // GET STIR WORLD POSITION
    // =======================================================

    const position =
      new THREE.Vector3()

    stir.getWorldPosition(
      position
    )

    pipette.parent.worldToLocal(
      position
    )

    position.x +=
      activeXOffset

    position.y +=
      activeYOffset

    pipette.position.copy(
      position
    )

    // =======================================================
    // CLEANUP
    // =======================================================

    return () => {
      if (
        volumetricPipetteRef.current
      ) {
        volumetricPipetteRef.current.position.copy(
          originalPipettePositionRef.current
        )

        volumetricPipetteRef.current.rotation.copy(
          originalPipetteRotationRef.current
        )

        volumetricPipetteRef.current.scale.copy(
          originalPipetteScaleRef.current
        )

        volumetricPipetteRef.current.updateMatrixWorld(
          true
        )
      }

      if (
        modelRef.current
      ) {
        modelRef.current.position.copy(
          originalModelPositionRef.current
        )

        modelRef.current.rotation.copy(
          originalModelRotationRef.current
        )

        modelRef.current.scale.copy(
          originalModelScaleRef.current
        )

        modelRef.current.updateMatrixWorld(
          true
        )
      }
    }
  }, [
    modelRef,
    volumetricPipetteRef,
    activeXOffset,
    activeYOffset,
    activeModelYOffset,
    activeModelScale,
    activePipetteScale,
  ])

  return null
}

export default VolumetricPipetteMode