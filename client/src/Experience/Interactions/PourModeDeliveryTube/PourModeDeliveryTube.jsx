import {
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"

import {
  useFrame,
  useThree,
} from "@react-three/fiber"

import * as THREE from "three"

import PourPowderFromTestube from "../PourPowderFromTestube/PourPowderFromTestube"

import {
  ModelContext,
} from "../../../Contexts/ModelContext/ModelContext"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

import {
  InteractionContext,
} from "../../../Contexts/InteractionContext/InteractionContext"

import PourFromModel from "../Pouring/PourFromModel/PourFromModel"

import PourFromGraduatedCylinder from "../Pouring/PourFromGraduatedCylinder/PourFromGraduatedCylinder"

const PourModeDeliveryTube = ({
  modelRef,
  otherModelRef,

  // ==========================================
  // DESKTOP PARAMETERS
  // ==========================================

  modelXOffset = 0.5,
  modelYOffset = 0,
  modelZOffset = 0,

  modelScale = 0.6,

  rotationSpeed = 0.05,

  maxRotation = Math.PI / 5,

  // ==========================================
  // MOBILE PARAMETERS
  // ==========================================

  mobileModelXOffset = modelXOffset,
  mobileModelYOffset = modelYOffset,
  mobileModelZOffset = modelZOffset,

  mobileModelScale = modelScale,

  mobileRotationSpeed = 0.8,

}) => {

  const {
    camera,
  } = useThree()

  const {
    testube03Ref,
    conicalBeakerRef02,
    seperatingFunnelRef,
    graduatedBeakerRef,
    conicalBungRef,
  } = useContext(ModelContext)

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  const {
    isTouchDevice,
    mobilePour,
    setMobilePour,
    setShowMobilePourButton,
  } = useContext(InteractionContext)

  // ==========================================
  // DEVICE SPECIFIC PARAMETERS
  // ==========================================

  const activeModelXOffset = isTouchDevice
    ? mobileModelXOffset
    : modelXOffset

  const activeModelYOffset = isTouchDevice
    ? mobileModelYOffset
    : modelYOffset

  const activeModelZOffset = isTouchDevice
    ? mobileModelZOffset
    : modelZOffset

  const activeModelScale = isTouchDevice
    ? mobileModelScale
    : modelScale

  // ==========================================
  // LESSON STEP CHANGES
  // ==========================================

  useEffect(() => {

    if (
      selectedLesson === 13 &&
      lessonStep === 26
    ) {
      setLessonStep(27)
    }

  }, [
    selectedLesson,
    lessonStep,
    setLessonStep,
  ])

  useEffect(() => {

    if (
      selectedLesson === 14.1 &&
      lessonStep === 37
    ) {
      setLessonStep(38)
    }

    if (
      selectedLesson === 14.1 &&
      lessonStep === 48
    ) {
      setLessonStep(49)
    }

    if (
      selectedLesson === 14.1 &&
      lessonStep === 65
    ) {
      setLessonStep(66)
    }

    if (
      selectedLesson === 14.2 &&
      lessonStep === 66
    ) {
      setLessonStep(67)
    }

  }, [
    selectedLesson,
    lessonStep,
    setLessonStep,
  ])

  // ==========================================
  // HIDE CONICAL FLASK BUNG
  // ==========================================

  useEffect(() => {

    const model = modelRef?.current

    const conicalBung =
      conicalBungRef?.current

    if (!model || !conicalBung) return

    const modelName =
      model.name?.toLowerCase() || ""

    if (
      modelName.includes(
        "main-conical-flask-02"
      )
    ) {

      conicalBung.visible = false

      conicalBung.updateMatrixWorld(true)

    }

  }, [
    modelRef,
    conicalBungRef,
    selectedLesson,
    lessonStep,
  ])

  // ==========================================
  // ROTATION REFS
  // ==========================================

  const rotationZRef = useRef(0)

  const baseRotationRef = useRef(
    new THREE.Euler()
  )

  const isReadyRef = useRef(false)

  // ==========================================
  // ORIGINAL TRANSFORMS
  // ==========================================

  const originalPositionRef = useRef(null)

  const originalRotationRef = useRef(null)

  const originalScaleRef = useRef(null)

  // ==========================================
  // POURING STATE
  // ==========================================

  const [
    isPouring,
    setIsPouring,
  ] = useState(false)

  // ==========================================
  // POSITION MODEL AT RECEIVING MODEL MOUTH
  // ==========================================

  useEffect(() => {

    const model =
      modelRef?.current

    const otherModel =
      otherModelRef?.current

    if (!model || !otherModel) {
      return
    }

    // ========================================
    // SAVE ORIGINAL TRANSFORMS
    // ========================================

    originalPositionRef.current =
      model.position.clone()

    originalRotationRef.current =
      model.rotation.clone()

    originalScaleRef.current =
      model.scale.clone()

    // ========================================
    // SAVE STARTING ROTATION
    // ========================================

    baseRotationRef.current.copy(
      model.rotation
    )

    rotationZRef.current = 0

    isReadyRef.current = false

    setIsPouring(false)

    setMobilePour(false)

    setShowMobilePourButton(false)

    // ========================================
    // UPDATE WORLD MATRICES
    // ========================================

    otherModel.updateMatrixWorld(true)

    camera.updateMatrixWorld(true)

    // ========================================
    // FIND MOUTH
    // ========================================

    let mouthObject = null

    otherModel.traverse((child) => {

      if (mouthObject) return

      const childName =
        child.name?.toLowerCase() || ""

      if (
        childName.includes("mouth")
      ) {

        mouthObject = child

      }

    })

    // ========================================
    // MOUTH NOT FOUND
    // ========================================

    if (!mouthObject) {

      console.warn(
        "PourModeDeliveryTube: Mouth child not found."
      )

      return

    }

    // ========================================
    // GET MOUTH WORLD POSITION
    // ========================================

    const mouthWorldPosition =
      new THREE.Vector3()

    mouthObject.getWorldPosition(
      mouthWorldPosition
    )

    // ========================================
    // CONVERT TO CAMERA LOCAL POSITION
    // ========================================

    const localPosition =
      camera.worldToLocal(
        mouthWorldPosition.clone()
      )

    // ========================================
    // APPLY DEVICE SPECIFIC OFFSETS
    // ========================================

    localPosition.x +=
      activeModelXOffset

    localPosition.y +=
      activeModelYOffset

    localPosition.z +=
      activeModelZOffset

    // ========================================
    // APPLY POSITION
    // ========================================

    model.position.copy(
      localPosition
    )

    // ========================================
    // APPLY SCALE
    // ========================================

    model.scale.setScalar(
      activeModelScale
    )

    model.updateMatrixWorld(true)

    // ========================================
    // MODEL IS READY TO POUR
    // ========================================

    isReadyRef.current = true

    if (isTouchDevice) {

      setShowMobilePourButton(true)

    }

    // ========================================
    // CLEANUP
    // ========================================

    return () => {

      isReadyRef.current = false

      rotationZRef.current = 0

      setIsPouring(false)

      setMobilePour(false)

      setShowMobilePourButton(false)

      // ======================================
      // RESTORE ORIGINAL POSITION
      // ======================================

      if (
        originalPositionRef.current
      ) {

        model.position.copy(
          originalPositionRef.current
        )

      }

      // ======================================
      // RESTORE ORIGINAL ROTATION
      // ======================================

      if (
        originalRotationRef.current
      ) {

        model.rotation.copy(
          originalRotationRef.current
        )

      }

      // ======================================
      // RESTORE ORIGINAL SCALE
      // ======================================

      if (
        originalScaleRef.current
      ) {

        model.scale.copy(
          originalScaleRef.current
        )

      }

      model.updateMatrixWorld(true)

    }

  }, [
    modelRef,
    otherModelRef,
    camera,

    activeModelXOffset,
    activeModelYOffset,
    activeModelZOffset,

    activeModelScale,

    isTouchDevice,
    setMobilePour,
    setShowMobilePourButton,
  ])

  // ==========================================
  // DESKTOP MOUSE WHEEL
  // ==========================================

  useEffect(() => {

    // Disable mouse wheel pouring on mobile
    if (isTouchDevice) return

    const handleWheel = (event) => {

      const model =
        modelRef?.current

      if (
        !model ||
        !isReadyRef.current
      ) {
        return
      }

      event.preventDefault()

      // ======================================
      // SCROLL DOWN
      // ======================================

      if (event.deltaY > 0) {

        rotationZRef.current =
          Math.min(
            rotationZRef.current +
              rotationSpeed,

            maxRotation
          )

      }

      // ======================================
      // SCROLL UP
      // ======================================

      if (event.deltaY < 0) {

        rotationZRef.current =
          Math.max(
            rotationZRef.current -
              rotationSpeed,

            0
          )

      }

    }

    window.addEventListener(
      "wheel",
      handleWheel,
      {
        passive: false,
      }
    )

    return () => {

      window.removeEventListener(
        "wheel",
        handleWheel
      )

    }

  }, [
    modelRef,
    rotationSpeed,
    maxRotation,
    isTouchDevice,
  ])

  // ==========================================
  // APPLY DESKTOP / MOBILE ROTATION
  // ==========================================

  useFrame((_, delta) => {

    const model =
      modelRef?.current

    if (
      !model ||
      !isReadyRef.current
    ) {
      return
    }

    // ========================================
    // MOBILE AUTOMATIC POURING
    // ========================================

    if (
      isTouchDevice &&
      mobilePour &&
      !isPouring
    ) {

      rotationZRef.current =
        Math.min(
          rotationZRef.current +
            mobileRotationSpeed * delta,

          maxRotation
        )

      // ======================================
      // MAXIMUM POURING ANGLE REACHED
      // ======================================

      if (
        rotationZRef.current >=
        maxRotation - 0.001
      ) {

        rotationZRef.current =
          maxRotation

        setMobilePour(false)

        setShowMobilePourButton(false)

      }

    }

    // ========================================
    // APPLY ROTATION
    // ========================================

    model.rotation.set(
      baseRotationRef.current.x,

      baseRotationRef.current.y,

      baseRotationRef.current.z +
        rotationZRef.current
    )

    model.updateMatrixWorld(true)

    // ========================================
    // CHECK POURING STATE
    // ========================================

    const pouringNow =
      rotationZRef.current >=
      maxRotation - 0.001

    // ========================================
    // UPDATE ONLY WHEN STATE CHANGES
    // ========================================

    if (pouringNow !== isPouring) {

      setIsPouring(
        pouringNow
      )

      console.log(
        "Delivery tube pouring:",
        pouringNow
      )

    }

  })

  // ==========================================
  // RENDER POURING ANIMATIONS
  // ==========================================

  return (
    <>

      {/* =====================================
          LESSON 13 - CALCIUM CARBONATE
          ===================================== */}

      {selectedLesson === 13 && (

        <PourPowderFromTestube

          isPouring={isPouring}

          model={
            testube03Ref?.current
          }

        />

      )}

      {/* =====================================
          LESSON 14.1 - STEP 38
          ===================================== */}

      {selectedLesson === 14.1 &&
        lessonStep === 38 && (

          <PourFromModel

            modelRef={
              conicalBeakerRef02
            }

            otherModelRef={
              seperatingFunnelRef
            }

            isPouring={isPouring}

          />

      )}

      {/* =====================================
          LESSON 14.1 - STEP 49
          ===================================== */}

      {selectedLesson === 14.1 &&
        lessonStep === 49 && (

          <PourFromModel

            modelRef={
              graduatedBeakerRef
            }

            otherModelRef={
              seperatingFunnelRef
            }

            isPouring={isPouring}

          />

      )}

      {/* =====================================
          LESSON 14.2 - STEP 67
          ===================================== */}

      {selectedLesson === 14.2 &&
        lessonStep === 67 && (

          <PourFromModel

            modelRef={
              graduatedBeakerRef
            }

            otherModelRef={
              seperatingFunnelRef
            }

            isPouring={isPouring}

            pourScale={1}

          />

      )}

    </>
  )
}

export default PourModeDeliveryTube