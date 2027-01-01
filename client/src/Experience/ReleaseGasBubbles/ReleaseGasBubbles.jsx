import {
  useContext,
  useEffect,
  useRef,
} from "react"

import {
  useFrame,
} from "@react-three/fiber"

import {
  MainGuidelineContext,
} from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const ReleaseGasBubbles = ({

  modelRef,

  riseDistance = 3,

  minimumSpeed = 0.15,
  maximumSpeed = 0.3,

  releaseDelay = 1.5,

  sidewaysMovement = 0.04,

  // ==========================================
  // BUBBLE X SPREAD
  // 0 = All bubbles grouped together
  // 1 = Original horizontal spacing
  // ==========================================

  bubbleXSpread = 0,

  // ==========================================
  // BUBBLE Z SPREAD
  // 0 = All bubbles grouped together
  // 1 = Original depth spacing
  // ==========================================

  bubbleZSpread = 1,

  // 100 = all bubbles, 50 = half.
  bubblePercentage = 100,

  // Leave undefined for infinite looping.
  loopTimes,

}) => {

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
    isExplanationOpen,
  } = useContext(MainGuidelineContext)

  const bubblesRef = useRef([])
  const elapsedTimeRef = useRef(0)
  const lessonAdvancedRef = useRef(false)

  // ==========================================
  // INITIALIZE GAS BUBBLES
  // ==========================================

  useEffect(() => {

    const model = modelRef?.current

    if (!model) {

      console.log(
        "Gas bubble model was not found"
      )

      return
    }

    const availableBubbles = []

    model.traverse((child) => {

      if (!child.isMesh) {
        return
      }

      const name =
        child.name?.toLowerCase() || ""

      if (
        name.includes("gas-bubbles") &&
        child.parent === model
      ) {

        child.visible = false

        availableBubbles.push({

          object: child,

          originalPosition:
            child.position.clone(),

        })

      }

    })

    // ==========================================
    // CALCULATE BUBBLE CENTRE X POSITION
    // ==========================================

    const centreX =
      availableBubbles.length > 0
        ? availableBubbles.reduce(
            (total, bubble) =>
              total + bubble.originalPosition.x,
            0
          ) / availableBubbles.length
        : 0

    // ==========================================
    // CALCULATE BUBBLE CENTRE Z POSITION
    // ==========================================

    const centreZ =
      availableBubbles.length > 0
        ? availableBubbles.reduce(
            (total, bubble) =>
              total + bubble.originalPosition.z,
            0
          ) / availableBubbles.length
        : 0

    // ==========================================
    // CALCULATE BUBBLE PERCENTAGE
    // ==========================================

    const safePercentage =
      Math.max(
        0,
        Math.min(
          100,
          bubblePercentage
        )
      )

    const bubbleCount =
      Math.round(
        availableBubbles.length *
        (safePercentage / 100)
      )

    const shuffledBubbles = [
      ...availableBubbles,
    ].sort(
      () => Math.random() - 0.5
    )

    const selectedBubbles =
      shuffledBubbles.slice(
        0,
        bubbleCount
      )

    // ==========================================
    // INITIALIZE SELECTED BUBBLES
    // ==========================================

    bubblesRef.current =
      selectedBubbles.map(
        ({
          object,
          originalPosition,
        }) => {

          const startPosition =
            originalPosition.clone()

          // ====================================
          // APPLY X SPREAD
          // ====================================

          startPosition.x =
            centreX +
            (
              originalPosition.x -
              centreX
            ) * bubbleXSpread

          // ====================================
          // APPLY Z SPREAD
          // ====================================

          startPosition.z =
            centreZ +
            (
              originalPosition.z -
              centreZ
            ) * bubbleZSpread

          object.position.copy(
            startPosition
          )

          return {

            object,

            originalPosition,

            startPosition,

            delay:
              Math.random() *
              releaseDelay,

            speed:
              minimumSpeed +
              Math.random() *
                (
                  maximumSpeed -
                  minimumSpeed
                ),

            movementOffset:
              Math.random() *
              Math.PI *
              2,

            movementSpeed:
              1 +
              Math.random() *
                2,

            completedLoops: 0,

            finished: false,

          }

        }
      )

    elapsedTimeRef.current = 0
    lessonAdvancedRef.current = false

    // ==========================================
    // CLEANUP ON UNMOUNT
    // ==========================================

    return () => {

      availableBubbles.forEach(
        ({
          object,
          originalPosition,
        }) => {

          object.visible = false

          object.position.copy(
            originalPosition
          )

        }
      )

      bubblesRef.current = []

      elapsedTimeRef.current = 0

      lessonAdvancedRef.current = false

    }

  }, [

    modelRef,

    minimumSpeed,
    maximumSpeed,

    releaseDelay,

    bubblePercentage,
    bubbleXSpread,
    bubbleZSpread,

    loopTimes,

  ])

  // ==========================================
  // ANIMATE GAS BUBBLES
  // ==========================================

  useFrame((_, delta) => {

    elapsedTimeRef.current += delta

    bubblesRef.current.forEach(
      (bubble) => {

        if (bubble.finished) {
          return
        }

        if (
          elapsedTimeRef.current <
          bubble.delay
        ) {
          return
        }

        const bubbleObject =
          bubble.object

        bubbleObject.visible = true

        // ====================================
        // RISE UPWARDS
        // ====================================

        bubbleObject.position.y +=
          bubble.speed * delta

        // ====================================
        // SIDEWAYS MOVEMENT
        // ====================================

        bubbleObject.position.x +=
          Math.sin(
            elapsedTimeRef.current *
              bubble.movementSpeed +
              bubble.movementOffset
          ) *
          sidewaysMovement *
          delta

        bubbleObject.position.z +=
          Math.cos(
            elapsedTimeRef.current *
              bubble.movementSpeed +
              bubble.movementOffset
          ) *
          sidewaysMovement *
          delta

        // ====================================
        // CALCULATE RISE DISTANCE
        // ====================================

        const distanceRisen =
          bubbleObject.position.y -
          bubble.startPosition.y

        if (
          distanceRisen >=
          riseDistance
        ) {

          bubbleObject.visible = false

          // Reset to the grouped X and Z position.

          bubbleObject.position.copy(
            bubble.startPosition
          )

          bubble.completedLoops += 1

          // ==================================
          // CHECK LOOP COMPLETION
          // ==================================

          if (
            loopTimes !== undefined &&
            bubble.completedLoops >=
              loopTimes
          ) {

            bubble.finished = true

            return

          }

          bubble.delay =
            elapsedTimeRef.current +
            Math.random() *
              releaseDelay

          bubble.speed =
            minimumSpeed +
            Math.random() *
              (
                maximumSpeed -
                minimumSpeed
              )

        }

      }
    )

    // ==========================================
    // CHECK ALL BUBBLES FINISHED
    // ==========================================

    const hasBubbles =
      bubblesRef.current.length > 0

    const allBubblesFinished =
      hasBubbles &&
      loopTimes !== undefined &&
      bubblesRef.current.every(
        (bubble) => bubble.finished
      )

    // ==========================================
    // LESSON ADVANCEMENT
    // ==========================================

    if (
      allBubblesFinished &&
      !lessonAdvancedRef.current &&
      selectedLesson === 14.1 &&
      lessonStep === 53.1
    ) {

      lessonAdvancedRef.current = true

      setLessonStep(54)

    }

    if (
      allBubblesFinished &&
      !lessonAdvancedRef.current &&
      selectedLesson === 14.1 &&
      lessonStep === 56.1
    ) {

      lessonAdvancedRef.current = true

      setLessonStep(57)

    }

    if (
      allBubblesFinished &&
      !lessonAdvancedRef.current &&
      selectedLesson === 14.2 &&
      lessonStep === 73
    ) {

      lessonAdvancedRef.current = true

      setLessonStep(74)

    }

    if (
      allBubblesFinished &&
      !lessonAdvancedRef.current &&
      selectedLesson === 14.2 &&
      lessonStep === 77
    ) {

      lessonAdvancedRef.current = true

      setLessonStep(78)

    }

    if ( allBubblesFinished && !lessonAdvancedRef.current && selectedLesson === 21 && lessonStep === 14) {
      lessonAdvancedRef.current = true
      setLessonStep(15)
    }

    if ( allBubblesFinished && !lessonAdvancedRef.current && selectedLesson === 22 && lessonStep === 14) {
      lessonAdvancedRef.current = true
      setLessonStep(15)
    }
    if ( allBubblesFinished && !lessonAdvancedRef.current && selectedLesson === 24 && lessonStep === 14) {
      lessonAdvancedRef.current = true
      setLessonStep(15)
    }

  })

  return null
}

export default ReleaseGasBubbles