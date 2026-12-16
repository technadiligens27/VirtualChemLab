import {
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"

import { useFrame } from "@react-three/fiber"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

import {
  InteractionContext,
} from "../../../Contexts/InteractionContext/InteractionContext"

import {
  ModelContext,
} from "../../../Contexts/ModelContext/ModelContext.jsx"

import PourDropletsFromModel from "../PourDropletsFromModel/PourDropletsFromModel.jsx"

const PipetteRubberAnimation = ({
  modelRef,

  rubberScaleSpeed = 0.1,
  rubberMinScaleX = 0.45,

  mobileRubberScaleSpeed = 0.8,

  autoReleaseSpeed = 0.02,
}) => {

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  const {
    setFillPipette,
    isPipetteFilled,
    setPipetteDroplet,
pipetteDroplet,
    isTouchDevice,
    mobileSqueezePipette,
    setMobileSqueezePipette,fillPipette

  } = useContext(InteractionContext)

  const {
    graduatedPipetteRef,pipetteRef,
    testube02Ref,testube01Ref
  } = useContext(ModelContext)

  const [
    isFullySqueezed,
    setIsFullySqueezed,
  ] = useState(false)

  const rubberRef = useRef(null)

  const originalRubberScaleXRef =
    useRef(null)

  console.log("UUUU")

  // =========================================
  // AUTOMATIC RELEASE LESSON STEPS
  // =========================================

  const shouldAutoRelease = (
    selectedLesson === 14.4 &&
    lessonStep === 139
  )

  // =========================================
  // LOCK SCROLL DIRECTIONS AT SPECIFIC STEPS
  // =========================================

  const shouldDisableScrollUp = (
    (selectedLesson === 11 && lessonStep === 8) ||
    (selectedLesson === 10.2 && [43,44,48,50,60,70].includes(lessonStep)) ||
    (selectedLesson === 14.4 && [134, 135, 136, 137].includes(lessonStep)) ||
    (selectedLesson=== 16 && ![6,13,20].includes(lessonStep))
  )

  const shouldDisableScrollDown = (
   ( selectedLesson === 14.4 && [134, 135, 136, 139].includes(lessonStep)) ||
   (selectedLesson==10.2 && ![43,50,60,65,70].includes(lessonStep)) ||
    (selectedLesson=== 16 && ![4.5,9,16,23].includes(lessonStep)) 

  )

  // =========================================
  // FIND RUBBER CHILD
  // =========================================

  useEffect(() => {

    const model = modelRef?.current

    if (!model) return

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (childName.includes("rubber")) {

        rubberRef.current = child

        originalRubberScaleXRef.current =
          child.scale.x

      }
    })

    if (!rubberRef.current) {
      console.log("Rubber child not found")
    }

    return () => {

      if (
        !rubberRef.current ||
        originalRubberScaleXRef.current === null
      ) {
        return
      }

      rubberRef.current.scale.x =
        originalRubberScaleXRef.current

      rubberRef.current.updateMatrixWorld(true)

    }

  }, [modelRef])

  // =========================================
  // CONTROL RUBBER
  // =========================================

  const controlRubberScale = (
    direction,
    scaleAmount = rubberScaleSpeed
  ) => {

    if (!rubberRef.current) return

    if (
      originalRubberScaleXRef.current === null
    ) {
      return
    }

    const rubber = rubberRef.current

    const originalScaleX =
      originalRubberScaleXRef.current

    // =======================================
    // SQUEEZE RUBBER
    // =======================================

    if (direction === "down") {

      if (shouldDisableScrollDown) return

      if (rubber.scale.x <= rubberMinScaleX) {
        return
      }

      const previousScaleX = rubber.scale.x

      rubber.scale.x = Math.max(
        rubber.scale.x - scaleAmount,
        rubberMinScaleX
      )

      const reachedMinimum =
        previousScaleX > rubberMinScaleX &&
        rubber.scale.x === rubberMinScaleX

      if (reachedMinimum) {

        console.log("Rubber fully squeezed")

        setIsFullySqueezed(true)

        if (isPipetteFilled) {

          setPipetteDroplet(true)

        }
        if (selectedLesson === 10.2 && lessonStep === 43) {
          setLessonStep(44)
        }
        if (selectedLesson === 16 && lessonStep === 4.5) {
          setLessonStep(5)
        }

      }
    }

    // =======================================
    // RELEASE RUBBER
    // =======================================

    if (direction === "up") {

      if (shouldDisableScrollUp) return

      if (rubber.scale.x >= originalScaleX) {
        return
      }

      const previousScaleX = rubber.scale.x

      rubber.scale.x = Math.min(
        rubber.scale.x + scaleAmount,
        originalScaleX
      )

      if (!isPipetteFilled) {

        setFillPipette(true)

      }

      const fullyReleased =
        previousScaleX < originalScaleX &&
        rubber.scale.x === originalScaleX

      if (fullyReleased) {

        console.log("Rubber fully released")
        console.log("fillPipette:",fillPipette)

        // if (
        //   selectedLesson === 10.2 &&
        //   lessonStep === 45
        // ) {

        //   setLessonStep(46)

        // }

        // if (
        //   selectedLesson === 10.2 &&
        //   lessonStep === 55
        // ) {

        //   setLessonStep(56)

        // }

        if (
          selectedLesson === 10 &&
          lessonStep === 65
        ) {

          setLessonStep(66)

        }

        // ===================================
        // LESSON 14.4 — UPDATED
        // ===================================

        if (
          selectedLesson === 14.4 &&
          [138, 139].includes(lessonStep)
        ) {

          if (isTouchDevice) {
            setMobileSqueezePipette(false)
          }

          console.log(
            "Pipette fully released - Moving to step 140"
          )

          setLessonStep(140)

        }
      }
    }

    rubber.updateMatrixWorld(true)
  }

  // =========================================
  // AUTOMATIC RUBBER RELEASE
  // =========================================

  useEffect(() => {

    if (!shouldAutoRelease) return

    if (shouldDisableScrollUp) return

    const rubber = rubberRef.current

    if (!rubber) return

    const originalScaleX =
      originalRubberScaleXRef.current

    if (originalScaleX === null) return

    if (autoReleaseSpeed <= 0) return

    // =======================================
    // RESET MOBILE SQUEEZE STATE — UPDATED
    // =======================================

    if (isTouchDevice) {

      setMobileSqueezePipette(false)
c
    }

    // =======================================
    // ALREADY FULLY RELEASED — UPDATED
    // =======================================

    if (rubber.scale.x >= originalScaleX) {

      if (
        selectedLesson === 14.4 &&
        lessonStep === 139
      ) {

        console.log(
          "Pipette already released - Moving to step 140"
        )

        setLessonStep(140)

      }

      return
    }

    // =======================================
    // AUTOMATIC RELEASE ANIMATION
    // =======================================

    const interval = setInterval(() => {

      if (rubber.scale.x >= originalScaleX) {

        clearInterval(interval)

        return
      }

      controlRubberScale(
        "up",
        autoReleaseSpeed
      )

      if (rubber.scale.x >= originalScaleX) {

        clearInterval(interval)

      }

    }, 16)

    return () => {

      clearInterval(interval)

    }

  }, [
    selectedLesson,
    lessonStep,
    shouldAutoRelease,
    shouldDisableScrollUp,
    isPipetteFilled,
    isTouchDevice,
    autoReleaseSpeed,
    modelRef,
    setMobileSqueezePipette,
    setFillPipette,
    setLessonStep,
  ])

  // =========================================
  // DESKTOP MOUSE WHEEL
  // =========================================

  useEffect(() => {

    if (isTouchDevice) return

    const handleWheel = (event) => {

      // Disable manual control during
      // automatic release.

      if (shouldAutoRelease) return

      // Scroll down = squeeze rubber.

      if (event.deltaY > 0) {

        if (shouldDisableScrollDown) {
          return
        }

        controlRubberScale("down")

      }

      // Scroll up = release rubber.

      if (event.deltaY < 0) {

        if (shouldDisableScrollUp) {
          return
        }

        controlRubberScale("up")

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
    isTouchDevice,
    rubberScaleSpeed,
    rubberMinScaleX,
    selectedLesson,
    lessonStep,
    setLessonStep,
    isPipetteFilled,
    shouldDisableScrollUp,
    shouldDisableScrollDown,
    shouldAutoRelease,
  ])

  // =========================================
  // MOBILE SQUEEZE / RELEASE ANIMATION
  // =========================================

  useFrame((state, delta) => {

    if (!isTouchDevice) return

    // Disable manual mobile control during
    // automatic release.

    if (shouldAutoRelease) return

    const rubber = rubberRef.current

    if (!rubber) return

    const originalScaleX =
      originalRubberScaleXRef.current

    if (originalScaleX === null) return

    const scaleAmount =
      mobileRubberScaleSpeed * delta

    // =======================================
    // TRUE = SQUEEZE RUBBER
    // =======================================

    if (mobileSqueezePipette === true) {

      if (shouldDisableScrollDown) return

      if (rubber.scale.x > rubberMinScaleX) {

        controlRubberScale(
          "down",
          scaleAmount
        )

      }
    }

    // =======================================
    // FALSE = RELEASE RUBBER
    // =======================================

    else if (mobileSqueezePipette === false) {

      if (shouldDisableScrollUp) return

      if (rubber.scale.x < originalScaleX) {

        controlRubberScale(
          "up",
          scaleAmount
        )

      }
    }

  })

  // =========================================
  // RENDER DROPLETS
  // =========================================

  return (
    <>
      {![10.2,16].includes(selectedLesson) && isFullySqueezed && (
        <PourDropletsFromModel
          modelRef={graduatedPipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={45}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
        />
      )}
      {[10.2,16].includes(selectedLesson) && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={0.4}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={16}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          fallTime={0.3}
        />
      )}

    </>
  )
}

export default PipetteRubberAnimation