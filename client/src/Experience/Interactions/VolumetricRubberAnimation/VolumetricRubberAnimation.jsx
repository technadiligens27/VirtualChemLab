import {
  useContext,
  useEffect,
  useRef,
} from "react"

import { useFrame } from "@react-three/fiber"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

import {
  InteractionContext,
} from "../../../Contexts/InteractionContext/InteractionContext"

import FillVolumetricPipette from "../FillVolumetricPipette/FillVolumetricPipette"

import {
  ModelContext,
} from "../../../Contexts/ModelContext/ModelContext"

import PourVolumetricPipette from "../PourVolumetricPipette/PourVolumetricPipette"

const VolumetricRubberAnimation = ({
  modelRef,
  fillerScaleSpeed = 0.1,
  fillerMinScaleX = 0.45,
  mobileFillerScaleSpeed = 0.8,
}) => {

  const fillerRef = useRef(null)

  const originalFillerScaleXRef =
    useRef(null)

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  const {
    isVolumetricPipetteMode,
    isVolumetricPipetteFilled,
    fillVolumetricPipette,
    setFillVolumetricPipette,
    pourFromVolumetricPipette,
    setPourFromVolumetricPipette,
    selectedRightHand,
    mobileSqueezePipette,
    setMobileSqueezePipette,
    isTouchDevice,
  } = useContext(InteractionContext)

  const {
    normalBeakerRef,
    volumetricRef,
    conicalBeakerRef,
    naohBottleRef,
  } = useContext(ModelContext)

  // =========================================
  // ALLOWED STEPS
  // =========================================

  const canScrollDown =
    (selectedLesson === 11 &&
      [7, 14, 35, 42].includes(lessonStep)) ||
    (selectedLesson === 12.2 &&
      [67, 91, 74, 98].includes(lessonStep))

  const canScrollUp =
    (selectedLesson === 11 &&
      [9, 37].includes(lessonStep)) ||
    (selectedLesson === 12.2 &&
      [69, 93].includes(lessonStep))

  // =========================================
  // FIND FILLER CHILD
  // =========================================

  useEffect(() => {

    const model = modelRef?.current

    if (!model) return

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (childName.includes("filler")) {

        fillerRef.current = child

        originalFillerScaleXRef.current =
          child.scale.x

        console.log(
          "Filler found:",
          child
        )

      }

    })

    if (!fillerRef.current) {
      console.log("Filler child not found")
    }

    return () => {

      if (
        !fillerRef.current ||
        originalFillerScaleXRef.current === null
      ) {
        return
      }

      fillerRef.current.scale.x =
        originalFillerScaleXRef.current

      fillerRef.current.updateMatrixWorld(true)

    }

  }, [modelRef])

  // =========================================
  // RESET FILLER
  // =========================================

  useEffect(() => {

    const shouldResetFiller =
      selectedLesson === 11 &&
      [15].includes(lessonStep)

    if (
      !shouldResetFiller ||
      !fillerRef.current ||
      originalFillerScaleXRef.current === null
    ) {
      return
    }

    fillerRef.current.scale.x =
      originalFillerScaleXRef.current

    fillerRef.current.updateMatrixWorld(true)

    console.log(
      "Filler reset to normal scale"
    )

  }, [
    selectedLesson,
    lessonStep,
  ])

  // =========================================
  // CONTROL FILLER SCALE
  // =========================================

  const controlFillerScale = (
    direction,
    scaleAmount = fillerScaleSpeed
  ) => {

    if (!fillerRef.current) return

    if (
      originalFillerScaleXRef.current === null
    ) {
      return
    }

    const filler = fillerRef.current

    const originalScaleX =
      originalFillerScaleXRef.current

    // =======================================
    // SQUEEZE FILLER
    // =======================================

    if (direction === "down") {

      // Already fully squeezed
      if (filler.scale.x <= fillerMinScaleX) {
        return
      }

      const previousScaleX = filler.scale.x

      filler.scale.x = Math.max(
        filler.scale.x - scaleAmount,
        fillerMinScaleX
      )

      const fullyPressed =
        previousScaleX > fillerMinScaleX &&
        filler.scale.x === fillerMinScaleX

      if (fullyPressed) {

        console.log(
          "Filler fully pressed down"
        )

        if (
          selectedLesson === 11 &&
          lessonStep === 7
        ) {
          setLessonStep(8)
        }

        if (
          selectedLesson === 11 &&
          lessonStep === 35
        ) {
          setLessonStep(36)
        }

        // if (
        //   selectedLesson === 11 &&
        //   lessonStep === 42
        // ) {
        //   setLessonStep(43)
        // }

        if (
          selectedLesson === 12.2 &&
          lessonStep === 67
        ) {
          setLessonStep(68)
        }

        if (
          selectedLesson === 12.2 &&
          lessonStep === 91
        ) {
          setLessonStep(92)
        }

        if (isVolumetricPipetteFilled) {

          setPourFromVolumetricPipette(true)

        }

      }

    }

    // =======================================
    // RELEASE FILLER
    // =======================================

    if (direction === "up") {

      // Already fully released
      if (filler.scale.x >= originalScaleX) {
        return
      }

      const previousScaleX = filler.scale.x

      filler.scale.x = Math.min(
        filler.scale.x + scaleAmount,
        originalScaleX
      )

      const fullyReleased =
        previousScaleX < originalScaleX &&
        filler.scale.x === originalScaleX

      if (fullyReleased) {

        console.log(
          "Filler fully released"
        )

        // if (
        //   selectedLesson === 11 &&
        //   lessonStep === 37
        // ) {
        //   setLessonStep(38)
        // }

        // if (
        //   selectedLesson === 12.2 &&
        //   lessonStep === 69
        // ) {
        //   setLessonStep(70)
        // }

        if (
          isVolumetricPipetteMode &&
          !fillVolumetricPipette
        ) {

          setFillVolumetricPipette(true)

        }

      }

    }

    filler.updateMatrixWorld(true)

  }

  // =========================================
  // MOBILE SQUEEZE AND RELEASE
  // =========================================

  useFrame((_, delta) => {

    if (!isTouchDevice) return

    if (!fillerRef.current) return

    const scaleAmount =
      mobileFillerScaleSpeed * delta

    // TRUE = continuously squeeze

    if (
      mobileSqueezePipette === true &&
      canScrollDown
    ) {

      controlFillerScale(
        "down",
        scaleAmount
      )

    }

    // FALSE = continuously release

    if (
      mobileSqueezePipette === false &&
      canScrollUp
    ) {

      controlFillerScale(
        "up",
        scaleAmount
      )

    }

  })

  // =========================================
  // DESKTOP MOUSE WHEEL
  // =========================================

  useEffect(() => {

    // Disable mouse wheel controls on mobile
    if (isTouchDevice) return

    const handleWheel = (event) => {

      // Scroll down — squeeze

      if (event.deltaY > 0) {

        if (!canScrollDown) return

        controlFillerScale("down")

      }

      // Scroll up — release

      if (event.deltaY < 0) {

        if (!canScrollUp) return

        controlFillerScale("up")

      }

    }

    window.addEventListener(
      "wheel",
      handleWheel
    )

    return () => {

      window.removeEventListener(
        "wheel",
        handleWheel
      )

    }

  }, [
    fillerScaleSpeed,
    fillerMinScaleX,
    lessonStep,
    selectedLesson,
    isVolumetricPipetteMode,
    isVolumetricPipetteFilled,
    fillVolumetricPipette,
    pourFromVolumetricPipette,
    canScrollDown,
    canScrollUp,
    isTouchDevice,
  ])

  // =========================================
  // RENDER
  // =========================================

  return (
    <>

      {/* FILL FROM NORMAL BEAKER */}

      {fillVolumetricPipette &&
        isVolumetricPipetteMode &&
        selectedRightHand?.name ===
          "main-normal-beaker" && (

          <FillVolumetricPipette
            modelRef={modelRef}
            otherModelRef={normalBeakerRef}
          />

        )}

      {/* FILL FROM VOLUMETRIC FLASK — HCL */}

      {[11.1, 11].includes(selectedLesson) &&
        selectedRightHand?.name ===
          "volumetric-flask" &&
        fillVolumetricPipette &&
        isVolumetricPipetteMode && (

          <FillVolumetricPipette
            modelRef={modelRef}
            otherModelRef={volumetricRef}
            decreaseAmount={0.7}
          />

        )}

      {/* FILL FROM VOLUMETRIC FLASK — SULFAMIC */}

      {[12, 12.1, 12.2].includes(selectedLesson) &&
        selectedRightHand?.name ===
          "volumetric-flask" &&
        fillVolumetricPipette &&
        isVolumetricPipetteMode && (

          <FillVolumetricPipette
            modelRef={modelRef}
            otherModelRef={volumetricRef}
          />

        )}

      {/* FILL FROM CONICAL FLASK */}

      {selectedRightHand?.name ===
        "main-Conical-Flask" &&
        fillVolumetricPipette &&
        isVolumetricPipetteMode && (

          <FillVolumetricPipette
            modelRef={modelRef}
            otherModelRef={conicalBeakerRef}
          />

        )}

      {/* FILL FROM NAOH BOTTLE */}

      {selectedRightHand?.name ===
        "NaOH-bottle" &&
        fillVolumetricPipette &&
        isVolumetricPipetteMode && (

          <FillVolumetricPipette
            decreaseAmount={0.7}
            modelRef={modelRef}
            otherModelRef={naohBottleRef}
          />

        )}

      {/* POUR INTO VOLUMETRIC FLASK */}

      {selectedRightHand?.name ===
        "volumetric-flask" &&
        pourFromVolumetricPipette &&
        isVolumetricPipetteMode && (

          <PourVolumetricPipette
            modelRef={modelRef}
            otherModelRef={volumetricRef}
            pourScaleAmount={2}
          />

        )}

      {/* POUR INTO CONICAL FLASK — HCL */}

      {[11.1, 11].includes(selectedLesson) &&
        selectedRightHand?.name ===
          "main-Conical-Flask" &&
        pourFromVolumetricPipette &&
        isVolumetricPipetteMode && (

          <PourVolumetricPipette
            modelRef={modelRef}
            otherModelRef={conicalBeakerRef}
            otherLiquidAmount={0.2}
          />

        )}

      {/* POUR INTO CONICAL FLASK — SULFAMIC */}

      {selectedLesson === 12.2 &&
        selectedRightHand?.name ===
          "main-Conical-Flask" &&
        pourFromVolumetricPipette &&
        isVolumetricPipetteMode && (

          <PourVolumetricPipette
            modelRef={modelRef}
            otherModelRef={conicalBeakerRef}
            otherLiquidAmount={0.2}
          />

        )}

    </>
  )
}

export default VolumetricRubberAnimation