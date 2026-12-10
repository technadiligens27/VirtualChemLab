import {
  useContext,
  useEffect,
  useRef,
} from "react"

import * as THREE from "three"

import {
  ModelContext,
} from "../../../Contexts/ModelContext/ModelContext"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

import {
  InteractionContext,
} from "../../../Contexts/InteractionContext/InteractionContext"

const PlaceClampInCenter = ({

  // =============================================
  // DESKTOP POSITION
  // =============================================

  clampXOffset = -2.5,
  clampYOffset = 7,
  clampZOffset = 2,

  // =============================================
  // MOBILE POSITION — NEW
  // =============================================

  mobileClampXOffset = clampXOffset,
  mobileClampYOffset = clampYOffset,
  mobileClampZOffset = clampZOffset,

  // =============================================
  // SCALE
  // =============================================

  clampXScale = 1,
  clampYScale = 1,
  clampZScale = 1,

}) => {
  const {
    buretteClampRef,
    balancePositionRef,
  } = useContext(ModelContext)

  const {
    isTouchDevice,
  } = useContext(InteractionContext)

  const {
    lessonStep,
    selectedLesson,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  // =============================================
  // ACTIVE POSITION — NEW
  // =============================================

  const activeClampXOffset =
    isTouchDevice
      ? mobileClampXOffset
      : clampXOffset

  const activeClampYOffset =
    isTouchDevice
      ? mobileClampYOffset
      : clampYOffset

  const activeClampZOffset =
    isTouchDevice
      ? mobileClampZOffset
      : clampZOffset

  // =============================================
  // ORIGINAL TRANSFORM REF
  // =============================================

  const originalTransformRef =
    useRef(null)

  // =============================================
  // EXISTING LESSON STEP LOGIC
  // =============================================

  useEffect(() => {
    if (
      selectedLesson === 13 &&
      lessonStep == 13
    ) {
      setLessonStep(14)
    }
  })

  useEffect(() => {
    if (
      selectedLesson === 8 &&
      lessonStep === 25
    ) {
      setLessonStep(26)
    }
  }, [
    lessonStep,
    selectedLesson,
  ])

  useEffect(() => {
    if (
      selectedLesson === 9 &&
      lessonStep === 22
    ) {
      setLessonStep(23)
    }
  }, [
    lessonStep,
    selectedLesson,
  ])

  useEffect(() => {
    if (
      selectedLesson === 11.1 &&
      lessonStep === 50
    ) {
      setLessonStep(51)
    }
  }, [
    lessonStep,
    selectedLesson,
  ])

  useEffect(() => {
    if (
      selectedLesson === 11.1 &&
      lessonStep === 67
    ) {
      setLessonStep(68)
    }
  }, [
    lessonStep,
    selectedLesson,
  ])

  useEffect(() => {
    if (
      selectedLesson === 12.2 &&
      lessonStep === 82
    ) {
      setLessonStep(83)
    }
  }, [
    lessonStep,
    selectedLesson,
  ])

  useEffect(() => {
    if (
      selectedLesson === 12.2 &&
      lessonStep === 101
    ) {
      setLessonStep(102)
    }
  }, [
    lessonStep,
    selectedLesson,
  ])

  // =============================================
  // PLACE CLAMP IN CENTRE
  // =============================================

  useEffect(() => {
    const clamp =
      buretteClampRef?.current

    const centerPosition =
      balancePositionRef?.current

    if (
      !clamp ||
      !centerPosition
    ) {
      console.log(
        "Clamp or centre position was not found"
      )

      return
    }

    // ===========================================
    // SAVE ORIGINAL TRANSFORM
    // ===========================================

    if (
      !originalTransformRef.current
    ) {
      originalTransformRef.current = {
        parent:
          clamp.parent,

        position:
          clamp.position.clone(),

        rotation:
          clamp.rotation.clone(),

        scale:
          clamp.scale.clone(),
      }
    }

    // ===========================================
    // GET CENTRE POSITION
    // ===========================================

    const worldPosition =
      new THREE.Vector3()

    centerPosition.getWorldPosition(
      worldPosition
    )

    if (
      clamp.parent
    ) {
      clamp.parent.worldToLocal(
        worldPosition
      )
    }

    // ===========================================
    // POSITION CLAMP
    // Uses desktop or mobile offsets
    // ===========================================

    clamp.position.copy(
      worldPosition
    )

    clamp.position.x +=
      activeClampXOffset

    clamp.position.y +=
      activeClampYOffset

    clamp.position.z +=
      activeClampZOffset

    // ===========================================
    // SCALE CLAMP X / Y / Z
    // ===========================================

    clamp.scale.set(
      clampXScale,
      clampYScale,
      clampZScale
    )

    clamp.updateMatrixWorld(
      true
    )

    console.log(
      "Clamp moved to centre"
    )

    // ===========================================
    // CLEANUP / UNMOUNT
    // ===========================================

    return () => {
      const original =
        originalTransformRef.current

      if (
        !original ||
        !clamp
      ) {
        return
      }

      if (
        original.parent
      ) {
        original.parent.add(
          clamp
        )
      }

      clamp.position.copy(
        original.position
      )

      clamp.rotation.copy(
        original.rotation
      )

      clamp.scale.copy(
        original.scale
      )

      clamp.updateMatrixWorld(
        true
      )

      console.log(
        "Clamp returned to original position"
      )
    }
  }, [
    buretteClampRef,
    balancePositionRef,

    activeClampXOffset,
    activeClampYOffset,
    activeClampZOffset,

    clampXScale,
    clampYScale,
    clampZScale,
  ])

  return null
}

export default PlaceClampInCenter