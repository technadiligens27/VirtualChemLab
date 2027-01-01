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
  autoSqueezeSpeed = 0.02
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
    setMobileSqueezePipette,
    fillPipette,
  } = useContext(InteractionContext)

  const {
    graduatedPipetteRef,
    pipetteRef,
    testube02Ref,
    testube01Ref,
    testube03Ref,
    testube07Ref
  } = useContext(ModelContext)

  const [
    isFullySqueezed,
    setIsFullySqueezed,
  ] = useState(false)

  const rubberRef = useRef(null)

  const originalRubberScaleXRef =
    useRef(null)


const shouldAutoSqueeze = (
  (selectedLesson === 20.2 && lessonStep === 34) ||
  (selectedLesson==21.1 && lessonStep==17) ||
  (selectedLesson==21.1 && lessonStep==29) ||
  (selectedLesson === 21.1 && lessonStep === 34) ||
(selectedLesson==22.1 && lessonStep==17)  ||
(selectedLesson==24.1 && lessonStep==17)
)


  // =========================================
  // AUTOMATIC RELEASE LESSON STEPS
  // =========================================

  const shouldAutoRelease = (
    (selectedLesson === 14.4 && lessonStep === 139) ||
    (selectedLesson === 17 && lessonStep === 11) ||
    (selectedLesson === 17 && lessonStep === 12.5) ||
    (selectedLesson === 17 && lessonStep === 14) ||
    (selectedLesson==18 && lessonStep==10) ||
    (selectedLesson==18 && lessonStep==12) ||
    (selectedLesson==18 && lessonStep==14) ||
    (selectedLesson === 19 && lessonStep === 11) ||
    (selectedLesson === 19 && lessonStep === 12.5) ||
    (selectedLesson === 19 && lessonStep === 14) ||
    (selectedLesson === 19 && lessonStep === 15) ||
    (selectedLesson === 20 && lessonStep === 11) ||
    (selectedLesson === 20 && lessonStep === 12.5) ||
    (selectedLesson === 20 && lessonStep === 14) ||
    (selectedLesson === 20.1 && lessonStep === 29) ||
     (selectedLesson === 20.1 && lessonStep === 31) ||
     (selectedLesson === 20.1 && lessonStep === 33) ||
     (selectedLesson === 20.2 && lessonStep === 40) ||
     (selectedLesson === 20.2 && lessonStep === 42) ||
    (selectedLesson === 21 && lessonStep === 11) ||
    (selectedLesson === 21 && lessonStep === 12.5) ||
    (selectedLesson === 21 && lessonStep === 14) ||
    (selectedLesson === 21.1 && lessonStep === 22) ||
    (selectedLesson === 21.1 && lessonStep === 24) || 
     (selectedLesson === 21.1 && lessonStep === 40) ||
     (selectedLesson === 22 && lessonStep === 11) ||
    (selectedLesson === 22 && lessonStep === 12.5) ||
    (selectedLesson === 22 && lessonStep === 14) ||
    (selectedLesson === 22.1 && lessonStep === 22) ||
    (selectedLesson === 22.1 && lessonStep === 24) || 
     (selectedLesson === 22.1 && lessonStep === 40) ||
       (selectedLesson === 24 && lessonStep === 11) ||
    (selectedLesson === 24 && lessonStep === 12.5) ||
    (selectedLesson === 24 && lessonStep === 14) ||
    (selectedLesson === 24.1 && lessonStep === 22) ||
    (selectedLesson === 24.1 && lessonStep === 24)              
  )

  // =========================================
  // LOCK SCROLL DIRECTIONS AT SPECIFIC STEPS
  // =========================================

  const shouldDisableScrollUp = (
    (selectedLesson === 11 && lessonStep === 8) ||
    (selectedLesson === 10.2 && [43,44,48,50,60,70].includes(lessonStep)) ||
    (selectedLesson === 14.4 && [134,135,136,137].includes(lessonStep)) ||
    (selectedLesson === 16 && ![6,13,20].includes(lessonStep)) ||
    (selectedLesson === 17 && [6,7,10,12,13].includes(lessonStep))||
    (selectedLesson==18 && ![7,10,12,14].includes(lessonStep)) ||
    (selectedLesson === 19 && [6,7,10,12,13,14.5].includes(lessonStep)) ||
    (selectedLesson === 20 && [6,7,10,12,13].includes(lessonStep)) ||
    (selectedLesson==20.1 && ![25,29,31,33].includes(lessonStep)) ||
    (selectedLesson==20.2 && ![36,40,42].includes(lessonStep)) ||
    (selectedLesson === 21 && [6,7,10,12,13].includes(lessonStep)) ||
    (selectedLesson === 21.1 && ![18,22,24,30,34,36].includes(lessonStep)) ||
    (selectedLesson === 22 && [6,7,10,12,13].includes(lessonStep)) ||
    (selectedLesson === 22.1 && ![18,22,24,30,34,36].includes(lessonStep)) ||
    (selectedLesson==23 && [6,7].includes(lessonStep)) ||
    (selectedLesson === 24 && [6,7,10,12,13].includes(lessonStep)) ||
    (selectedLesson === 24.1 && ![18,22,24].includes(lessonStep))  

  )

  const shouldDisableScrollDown = (
    (selectedLesson === 14.4 && [134,135,136,139].includes(lessonStep)) ||
    (selectedLesson === 10.2 && ![43,50,60,65,70].includes(lessonStep)) ||
    (selectedLesson === 16 && ![4.5,9,16,23].includes(lessonStep)) ||
    (selectedLesson === 17 && ![6,10,11,12,13].includes(lessonStep)) ||
    (selectedLesson==18 && ![5,9,11,13].includes(lessonStep)) ||
    (selectedLesson==19 && ![6,10,11,12,13,14.5].includes(lessonStep)) ||
    (selectedLesson === 20 && ![6,10,11,12,13].includes(lessonStep))  ||
    (selectedLesson==20.1 && ![23,28,30,32].includes(lessonStep)) ||
    (selectedLesson==20.2 && ![34,39,41,43].includes(lessonStep)) ||
    (selectedLesson === 21 && ![6,10,11,12,13].includes(lessonStep)) ||
     (selectedLesson === 21.1 && ![17,21,23,25,33,39].includes(lessonStep)) ||
    (selectedLesson === 22 && ![6,10,11,12,13].includes(lessonStep)) ||
     (selectedLesson === 22.1 && ![17,21,23,25,33,39].includes(lessonStep)) ||
     (selectedLesson==23 && ![6,10].includes(lessonStep)) ||
    (selectedLesson === 24 && ![6,10,11,12,13].includes(lessonStep)) ||
       (selectedLesson === 24.1 && ![17,21,23,25].includes(lessonStep)) 
  


   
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
  // HANDLE AUTOMATIC RELEASE COMPLETION
  // =========================================

// =========================================
// HANDLE AUTOMATIC SQUEEZE COMPLETION
// =========================================

const handleAutoSqueezeComplete = () => {

  console.log("Automatic rubber squeeze completed")

  setIsFullySqueezed(true)

  if (isPipetteFilled) {
    setPipetteDroplet(true)
  }

  if (isTouchDevice) {
    setMobileSqueezePipette(true)
  }

}


  const handleAutoReleaseComplete = () => {

    if (selectedLesson === 14.4 && lessonStep === 139) {

      console.log(
        "Pipette fully released - Moving to step 140"
      )

      if (isTouchDevice) {
        setMobileSqueezePipette(false)
      }

      setLessonStep(140)

    }

    // =======================================
    // LESSON 17 — NEW
    // =======================================

    if ([17,19,20,21,22,24].includes(selectedLesson) && lessonStep === 11) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(12)
    }
    if ([17,19,20,21,22,24].includes(selectedLesson) && lessonStep === 12.5) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(13)
    }


    if (selectedLesson === 19 && lessonStep === 14) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(14.5)
    }

    if (selectedLesson === 18 && lessonStep === 10) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(11)
    }
    if (selectedLesson === 18 && lessonStep === 12) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(13)
    }
    if (selectedLesson === 20.1 && [29].includes(lessonStep)) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(30)
    }
    if (selectedLesson === 20.1 && [31].includes(lessonStep)) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(32)
    }
    if (selectedLesson === 20.2 && [40].includes(lessonStep)) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(41)
    }
    if (selectedLesson === 20.2 && [42].includes(lessonStep)) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(43)
    }
    if ([21.1,22.1,24.1].includes(selectedLesson) && [22].includes(lessonStep)) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(23)
    }
    if ([21.1,22.1,24.1].includes(selectedLesson) && [24].includes(lessonStep)) {
      setIsFullySqueezed(false)
      setPipetteDroplet(false)
      setMobileSqueezePipette(false)
      setLessonStep(25)
    }

  }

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

      const previousScaleX =
        rubber.scale.x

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

        if (selectedLesson === 17 && lessonStep === 6) {
          setLessonStep(7)
        }

        if (selectedLesson === 18 && lessonStep === 5) {
          setLessonStep(6)
        }
        if (selectedLesson === 19 && lessonStep === 6) {
          setLessonStep(7)
        }

        if (selectedLesson === 20 && lessonStep === 6) {
          setLessonStep(7)
        }
        if (selectedLesson === 20.1 && lessonStep === 23) {
          setLessonStep(24)
        }

        if (selectedLesson === 21 && lessonStep === 6) {
          setLessonStep(7)
        }
        if (selectedLesson === 22 && lessonStep === 6) {
          setLessonStep(7)
        }
        if (selectedLesson === 23 && lessonStep === 6) {
          setLessonStep(7)
        }
       if (selectedLesson === 24 && lessonStep === 6) {
          setLessonStep(7)
        }

        if (shouldAutoSqueeze) {
          handleAutoSqueezeComplete()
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

      const previousScaleX =
        rubber.scale.x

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

        console.log("fillPipette:", fillPipette)

        if (selectedLesson === 10 && lessonStep === 65) {
          setLessonStep(66)
        }

        // ===================================
        // LESSON 14.4
        // ===================================

        if (selectedLesson === 14.4 && [138,139].includes(lessonStep)) {

          if (isTouchDevice) {

            setMobileSqueezePipette(false)

          }

          console.log(
            "Pipette fully released - Moving to step 140"
          )

          setLessonStep(140)

        }

        // ===================================
        // LESSON 17 — NEW
        // ===================================

        if ([17,19,20,21,22,24].includes(selectedLesson) && [11,12.5].includes(lessonStep)) {
          handleAutoReleaseComplete()
        }
        if (selectedLesson === 18 && [10].includes(lessonStep)) {
          handleAutoReleaseComplete()
        }
        if (selectedLesson === 18 && [12].includes(lessonStep)) {
          handleAutoReleaseComplete()
        }
       if (selectedLesson === 19 && [14].includes(lessonStep)) {
          handleAutoReleaseComplete()
        }  
       if (selectedLesson === 20.1 && [29,31].includes(lessonStep)) {
          handleAutoReleaseComplete()
        }         
       if (selectedLesson === 20.2 && [40,42].includes(lessonStep)) {
          handleAutoReleaseComplete()
        }  
       if ([21.1,22.1,24.1].includes(selectedLesson) && [22,24].includes(lessonStep)) {
          handleAutoReleaseComplete()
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

    console.log(
      "Automatic rubber release started",
      {
        selectedLesson,
        lessonStep,
      }
    )

    // =======================================
    // RESET MOBILE SQUEEZE STATE
    // =======================================

    if (isTouchDevice) {

      setMobileSqueezePipette(false)

    }

    // =======================================
    // ALREADY FULLY RELEASED
    // =======================================

    if (rubber.scale.x >= originalScaleX) {

      handleAutoReleaseComplete()

      return

    }

    // =======================================
    // AUTOMATIC RELEASE ANIMATION
    // =======================================

    const interval = setInterval(() => {

      if (rubber.scale.x >= originalScaleX) {

        clearInterval(interval)

        handleAutoReleaseComplete()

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
// AUTOMATIC RUBBER SQUEEZE
// =========================================

useEffect(() => {

  if (!shouldAutoSqueeze) return

  if (shouldAutoRelease) return

  if (shouldDisableScrollDown) return

  const rubber = rubberRef.current

  if (!rubber) return

  if (originalRubberScaleXRef.current === null) return

  if (autoSqueezeSpeed <= 0) return

  console.log(
    "Automatic rubber squeeze started",
    {
      selectedLesson,
      lessonStep,
    }
  )

  // =======================================
  // ALREADY FULLY SQUEEZED
  // =======================================

  if (rubber.scale.x <= rubberMinScaleX) {

    handleAutoSqueezeComplete()

    return

  }

  // =======================================
  // AUTOMATIC SQUEEZE ANIMATION
  // =======================================

  const interval = setInterval(() => {

    controlRubberScale(
      "down",
      autoSqueezeSpeed
    )

    if (rubber.scale.x <= rubberMinScaleX) {

      clearInterval(interval)

    }

  }, 16)

  return () => {

    clearInterval(interval)

  }

}, [
  selectedLesson,
  lessonStep,
  shouldAutoSqueeze,
  shouldAutoRelease,
  shouldDisableScrollDown,
  isPipetteFilled,
  isTouchDevice,
  autoSqueezeSpeed,
  rubberMinScaleX,
  modelRef,
  setMobileSqueezePipette,
  setPipetteDroplet,
  setLessonStep,
])


  // =========================================
  // DESKTOP MOUSE WHEEL
  // =========================================

  useEffect(() => {

    if (isTouchDevice) return

    const handleWheel = (event) => {

      if (shouldAutoRelease || shouldAutoSqueeze) return
      // =====================================
      // SCROLL DOWN — SQUEEZE
      // =====================================

      if (event.deltaY > 0) {

        if (shouldDisableScrollDown) {
          return
        }

        controlRubberScale("down")

      }

      // =====================================
      // SCROLL UP — RELEASE
      // =====================================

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
    shouldAutoSqueeze,
  ])

  // =========================================
  // MOBILE SQUEEZE / RELEASE ANIMATION
  // =========================================

  useFrame((state, delta) => {

    if (!isTouchDevice) return

    if (shouldAutoRelease || shouldAutoSqueeze) return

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

      {[24.1].includes(selectedLesson) && lessonStep === 21 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={20}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={23.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#D9822B"
        />
      )}

      {[24.1].includes(selectedLesson) && lessonStep === 23 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={10}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={23.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#D4E56A"
        />
      )}

      {[24.1].includes(selectedLesson) && lessonStep === 25 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={90.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#D4E56A"
        />
      )}


      {selectedLesson === 24 && lessonStep === 12 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={10}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}


      {selectedLesson === 24 && lessonStep === 13 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube03Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}


      {selectedLesson === 24 && lessonStep === 10 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={15}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}
      {selectedLesson === 23 && lessonStep === 10 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={15}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}

      {selectedLesson === 21.1 && lessonStep === 39 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={15}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}

      {selectedLesson === 21.1 && lessonStep === 33 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}
      {[21.1,22.1].includes(selectedLesson) && lessonStep === 21 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={20}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}

      {[21.1,22.1].includes(selectedLesson) && lessonStep === 23 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={10}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}

      {[21.1,22.1].includes(selectedLesson) && lessonStep === 25 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}


      {[21,22].includes(selectedLesson) && lessonStep === 13 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube03Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}

      {[21,22].includes(selectedLesson) && lessonStep === 12 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={7}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}


      {[21,22].includes(selectedLesson) && lessonStep === 10 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={15}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}


      {selectedLesson === 20.2 && lessonStep === 43 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube03Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}
      {selectedLesson === 20.2 && lessonStep === 41 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={10}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}


      {selectedLesson === 20.2 && lessonStep === 39 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={15}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}



      {selectedLesson === 20.1 && lessonStep === 28 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={15}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}

      {selectedLesson === 20.1 && lessonStep === 30 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={10}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}


      {selectedLesson === 20.1 && lessonStep === 32 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube03Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}


      {selectedLesson === 20 && lessonStep === 10 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={15}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}
      {selectedLesson === 20 && lessonStep === 12 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={10}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}


      {selectedLesson === 20 && lessonStep === 13 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube03Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}



      {selectedLesson === 20 && lessonStep === 10 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={15}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#ffffff"
        />
      )}
      {selectedLesson === 19 && lessonStep === 10 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={15}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#2878C8"
        />
      )}
      {selectedLesson === 19 && lessonStep === 12 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={10}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#2878C8"
        />
      )}

      {selectedLesson === 19 && lessonStep === 13 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={5}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube03Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#2878C8"
        />
      )}
      {selectedLesson === 19 && lessonStep === 14.5 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube07Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#2878C8"
        />
      )}

      {/* ====================================
          LESSON 17 — TEST TUBE 01
          ==================================== */}
       {selectedLesson === 18 && lessonStep === 13 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube03Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#D9822B"
        />
      )} 


       {selectedLesson === 18 && lessonStep === 11 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={10}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#D9822B"
        />
      )} 
       {selectedLesson === 18 && lessonStep === 9 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={20}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#D9822B"
        />
      )}         

      {selectedLesson === 17 && lessonStep === 10 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={20}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={20.5239}
          otherModelRef={testube01Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#D9822B"
        />
      )}
      {selectedLesson === 17 && lessonStep === 12 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={10}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube02Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#D9822B"
        />
      )}


      {selectedLesson === 17 && lessonStep === 13 && isFullySqueezed && pipetteDroplet && (
        <PourDropletsFromModel
          modelRef={pipetteRef}
          fallAxis="y"
          startDelay={0}
          fallDistance={1.8}
          reduceModelLiquid={true}
          reduceModelLiquidAmount={0}
          loopTimes={4}
          otherModelIncrease={true}
          otherModelRefEndAmount={86.123}
          otherModelRef={testube03Ref}
          otherModelLiquidOpacity={0.35}
          otherModelLiquidColour="#D9822B"
        />
      )}

      {/* ====================================
          LESSON 17 — TEST TUBE 02
          ==================================== */}

     {/* ====================================
          OTHER LESSONS
          ==================================== */}

      {![10.2,16,17,18,19,20,20.1,20.2,21,21.1,22,22.1,23,23.1,24,24.1].includes(selectedLesson) && isFullySqueezed && (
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

      {/* ====================================
          LESSONS 10.2 AND 16
          ==================================== */}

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