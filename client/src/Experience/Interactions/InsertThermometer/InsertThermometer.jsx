import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react"

import {
  useThree,
} from "@react-three/fiber"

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

const InsertThermometer = ({
  modelRef,

  thermometerScale = 0.7,

  // =============================================
  // DESKTOP POSITION
  // =============================================

  thermometerXOffset = -0.2,
  thermometerYOffset = 1,
  thermometerZOffset = 0,

  // =============================================
  // MOBILE POSITION — NEW
  // =============================================

  mobileThermometerXOffset = thermometerXOffset,
  mobileThermometerYOffset = thermometerYOffset,
  mobileThermometerZOffset = thermometerZOffset,

  // =============================================
  // ROTATION
  // =============================================

  thermometerXRotation = 0,
  thermometerYRotation = 0,
  thermometerZRotation = 0,
}) => {
  const {
    mainThermometerRef,
  } = useContext(ModelContext)

  const {
    isTouchDevice,
  } = useContext(InteractionContext)

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  const {
    scene,
  } = useThree()

  // =============================================
  // ACTIVE POSITION — NEW
  // =============================================

  const activeThermometerXOffset =
    isTouchDevice
      ? mobileThermometerXOffset
      : thermometerXOffset

  const activeThermometerYOffset =
    isTouchDevice
      ? mobileThermometerYOffset
      : thermometerYOffset

  const activeThermometerZOffset =
    isTouchDevice
      ? mobileThermometerZOffset
      : thermometerZOffset

  const originalStateRef =
    useRef(null)

  // =============================================
  // EXISTING LESSON PROGRESSION
  // =============================================

  useEffect(() => {
    if (
      selectedLesson === 14.3 &&
      lessonStep === 102
    ) {
      setLessonStep(103)
    }
  }, [
    selectedLesson,
    lessonStep,
    setLessonStep,
  ])

  // =============================================
  // INSERT THERMOMETER
  // =============================================

  useLayoutEffect(() => {
    const model =
      modelRef?.current

    const thermometer =
      mainThermometerRef?.current

    if (!model || !thermometer) return

    // =============================================
    // STORE ORIGINAL THERMOMETER STATE
    // =============================================

    if (!originalStateRef.current) {
      originalStateRef.current = {
        parent: thermometer.parent,

        position:
          thermometer.position.clone(),

        rotation:
          thermometer.rotation.clone(),

        scale:
          thermometer.scale.clone(),
      }
    }

    // =============================================
    // FIND MOUTH
    // =============================================

    let mouth = null

    model.traverse((child) => {
      if (mouth) return

      if (
        child.name
          ?.toLowerCase()
          .includes("mouth")
      ) {
        mouth = child
      }
    })

    if (!mouth) return

    // =============================================
    // GET MOUTH WORLD POSITION
    // =============================================

    const mouthWorldPosition =
      new THREE.Vector3()

    mouth.getWorldPosition(
      mouthWorldPosition
    )

    // =============================================
    // MOVE THERMOMETER TO SCENE
    // =============================================

    scene.attach(thermometer)

    const thermometerPosition =
      scene.worldToLocal(
        mouthWorldPosition.clone()
      )

    // =============================================
    // POSITION
    // Uses desktop or mobile offsets
    // =============================================

    thermometer.position.set(
      thermometerPosition.x +
        activeThermometerXOffset,

      thermometerPosition.y +
        activeThermometerYOffset,

      thermometerPosition.z +
        activeThermometerZOffset
    )

    // =============================================
    // SCALE — EXISTING LOGIC
    // =============================================

    thermometer.scale.setScalar(
      thermometerScale
    )

    // =============================================
    // ROTATION — EXISTING LOGIC
    // =============================================

    thermometer.rotation.set(
      thermometerXRotation,
      thermometerYRotation,
      thermometerZRotation
    )

    // =============================================
    // CLEANUP
    // Restore everything when component unmounts
    // =============================================

    return () => {
      const thermometer =
        mainThermometerRef?.current

      const original =
        originalStateRef.current

      if (
        !thermometer ||
        !original
      ) {
        return
      }

      // Restore original parent

      if (original.parent) {
        original.parent.attach(
          thermometer
        )
      }

      // Restore original position

      thermometer.position.copy(
        original.position
      )

      // Restore original rotation

      thermometer.rotation.copy(
        original.rotation
      )

      // Restore original scale

      thermometer.scale.copy(
        original.scale
      )

      thermometer.updateMatrix()
      thermometer.updateMatrixWorld(true)

      originalStateRef.current = null
    }
  }, [
    modelRef,
    mainThermometerRef,
    scene,

    thermometerScale,

    activeThermometerXOffset,
    activeThermometerYOffset,
    activeThermometerZOffset,

    thermometerXRotation,
    thermometerYRotation,
    thermometerZRotation,
  ])

  return null
}

export default InsertThermometer