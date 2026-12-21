import {
  useContext,
  useEffect,
  useLayoutEffect,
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

const PlaceModelCentre = ({
  modelRef,

  // =============================================
  // DESKTOP POSITION
  // =============================================

  modelXOffset = 2,
  modelYOffset = 2.5,
  modelZOffset = 2,

  // =============================================
  // MOBILE POSITION — NEW
  // =============================================

  mobileModelXOffset = modelXOffset,
  mobileModelYOffset = modelYOffset,
  mobileModelZOffset = modelZOffset,

  // =============================================
  // SCALE
  // =============================================

  modelXScale = 1.3,
  modelYScale = 1,
  modelZScale = 1.3,

  // =============================================
  // ROTATION
  // =============================================

  modelXRotation = 0,
  modelYRotation = 0,
  modelZRotation = 0,

  hand,
}) => {
  const {
    balancePositionRef,
  } = useContext(ModelContext)

  const {
    setSelectedRightHand,
    setSelectedLeftHand,
    isTouchDevice,
  } = useContext(InteractionContext)

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  // =============================================
  // ACTIVE POSITION — NEW
  // =============================================

  const activeModelXOffset =
    isTouchDevice
      ? mobileModelXOffset
      : modelXOffset

  const activeModelYOffset =
    isTouchDevice
      ? mobileModelYOffset
      : modelYOffset

  const activeModelZOffset =
    isTouchDevice
      ? mobileModelZOffset
      : modelZOffset

  // =============================================
  // REFS
  // =============================================

  const originalTransformRef =
    useRef(null)

  const latestLessonRef =
    useRef(selectedLesson)

  const latestLessonStepRef =
    useRef(lessonStep)

  latestLessonRef.current =
    selectedLesson

  latestLessonStepRef.current =
    lessonStep

  // =============================================
  // LESSON STEPS
  // =============================================

  useEffect(() => {
    if (
      selectedLesson === 15 &&
      lessonStep === 3
    ) {
      setLessonStep(4)
    }
  }, [
    selectedLesson,
    lessonStep,
    setLessonStep,
  ])

console.log("Place Model In Center")

  useEffect(() => {
    if (
      selectedLesson === 14.1 &&
      lessonStep === 42
    ) {
      setLessonStep(43)
    }

    if (
      selectedLesson === 14.1 &&
      lessonStep === 60
    ) {
      setLessonStep(61)
    }

    if (
      selectedLesson === 14.2 &&
      lessonStep === 83
    ) {
      setLessonStep(84)

      setSelectedLeftHand(null)
    }

    if (
      selectedLesson === 14.3 &&
      lessonStep === 98
    ) {
      setLessonStep(99)

      setSelectedLeftHand(null)
    }
  }, [
    selectedLesson,
    lessonStep,
    setLessonStep,
    setSelectedLeftHand,
  ])

  // =============================================
  // LESSON 13
  // =============================================

  useEffect(() => {
    if (
      selectedLesson === 13 &&
      lessonStep === 12
    ) {
      setLessonStep(13)

      setSelectedRightHand(null)
      setSelectedLeftHand(null)
    }
  }, [
    selectedLesson,
    lessonStep,
    setLessonStep,
    setSelectedRightHand,
    setSelectedLeftHand,
  ])

  // =============================================
  // PLACE MODEL AT CENTRE
  // =============================================

  useLayoutEffect(() => {
    const model =
      modelRef?.current

    const balancePosition =
      balancePositionRef?.current

    if (!model || !balancePosition) {
      return
    }

    const shouldSkipOriginalSave =
      selectedLesson === 14.3 &&
      (
        model.name === "main-Conical-Flask-02" ||
        model.name === "separating-funnel"
      )

    // ===========================================
    // SAVE ORIGINAL MODEL TRANSFORM
    // ===========================================

    if (!shouldSkipOriginalSave) {
      originalTransformRef.current = {
        parent: model.parent,

        position: model.position.clone(),

        quaternion: model.quaternion.clone(),

        scale: model.scale.clone(),
      }
    } else {
      originalTransformRef.current = null
    }

    // ===========================================
    // GET TARGET WORLD POSITION
    // ===========================================

    const targetWorldPosition =
      balancePosition.getWorldPosition(
        new THREE.Vector3()
      )

    const targetParent =
      balancePosition.parent

    // Move model under the centre marker's parent.

    if (targetParent) {
      targetParent.attach(model)
    }

    let targetLocalPosition =
      targetWorldPosition.clone()

    if (targetParent) {
      targetLocalPosition =
        targetParent.worldToLocal(
          targetWorldPosition.clone()
        )
    }

    // ===========================================
    // POSITION
    // Uses desktop or mobile offsets
    // ===========================================

    model.position.set(
      targetLocalPosition.x +
        activeModelXOffset,

      targetLocalPosition.y +
        activeModelYOffset,

      targetLocalPosition.z +
        activeModelZOffset
    )

    // ===========================================
    // ROTATION — EXISTING LOGIC
    // ===========================================

    model.rotation.set(
      modelXRotation,
      modelYRotation,
      modelZRotation
    )

    // ===========================================
    // SCALE — EXISTING LOGIC
    // ===========================================

    model.scale.set(
      modelXScale,
      modelYScale,
      modelZScale
    )

    model.updateMatrixWorld(true)

    // ===========================================
    // CLEANUP — EXISTING LOGIC
    // ===========================================

    return () => {
      // Keep the current transform for this special case.

      if (
        latestLessonRef.current === 14.3 &&
        latestLessonStepRef.current === 98
      ) {
        return
      }

      const original =
        originalTransformRef.current

      if (!original) {
        return
      }

      // =========================================
      // RESTORE ORIGINAL PARENT
      // =========================================

      if (original.parent) {
        original.parent.add(model)
      }

      // =========================================
      // RESTORE ORIGINAL POSITION
      // =========================================

      model.position.copy(
        original.position
      )

      // =========================================
      // RESTORE ORIGINAL ROTATION
      // =========================================

      model.quaternion.copy(
        original.quaternion
      )

      // =========================================
      // RESTORE ORIGINAL SCALE
      // =========================================

      model.scale.copy(
        original.scale
      )

      model.updateMatrixWorld(true)

      originalTransformRef.current = null
    }
  }, [
    modelRef,
    balancePositionRef,

    activeModelXOffset,
    activeModelYOffset,
    activeModelZOffset,

    modelXScale,
    modelYScale,
    modelZScale,

    modelXRotation,
    modelYRotation,
    modelZRotation,

    selectedLesson,
  ])

  return null
}

export default PlaceModelCentre