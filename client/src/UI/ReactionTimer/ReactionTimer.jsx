import {
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"

import "./ReactionTimer.css"

import {
  MainGuidelineContext,
} from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

import {
  InteractionContext,
} from "../../Contexts/InteractionContext/InteractionContext"


const ReactionTimer = ({

  isRunning,

  // ==========================================
  // CALLBACKS
  // ==========================================

  onStop,
  onSkip,
  onClose,
  onFinishReverse,

  // ==========================================
  // NORMAL COUNT-UP SETTINGS
  // ==========================================

  stopTime = 7,

  // ==========================================
  // COUNTDOWN SETTINGS
  // ==========================================

  reverseBoolean = true,
  reverseTime = 5,

  // ==========================================
  // BUTTON SETTINGS
  // ==========================================

  speedUpBoolean = false,

  // ==========================================
  // POSITION
  // ==========================================

  top,
  right,
  bottom,
  left,

}) => {


  // ==========================================
  // TIMER STATES
  // ==========================================

  const [elapsedTime, setElapsedTime] = useState(
    reverseBoolean
      ? reverseTime * 60
      : 0
  )

  const [isFinished, setIsFinished] = useState(false)

  const [isClosed, setIsClosed] = useState(false)


  // ==========================================
  // TIMER SPEED
  // ==========================================

  const [timerSpeed, setTimerSpeed] = useState(1)

  const timerSpeedRef = useRef(1)


  // ==========================================
  // CONTEXTS
  // ==========================================

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  const {
    setSpeedUpAmount,
  } = useContext(InteractionContext)


  // ==========================================
  // TIMER REFS
  // ==========================================

  const startTimeRef = useRef(null)

  const intervalRef = useRef(null)

  const hasStoppedRef = useRef(false)

  const lastUpdateTimeRef = useRef(null)

  const accumulatedTimeRef = useRef(0)


  // ==========================================
  // SPEED UP HANDLER
  // ==========================================

  const handleSpeedUp = () => {

    const now = Date.now()


    // ========================================
    // UPDATE ELAPSED TIME WHILE RUNNING
    // ========================================

    if (
      isRunning &&
      !hasStoppedRef.current &&
      lastUpdateTimeRef.current !== null
    ) {

      const deltaTime =
        (now - lastUpdateTimeRef.current) / 1000

      accumulatedTimeRef.current +=
        deltaTime * timerSpeedRef.current

      lastUpdateTimeRef.current = now

    }


    // ========================================
    // SPEED CYCLE
    // 1x → 2x → 4x → 8x → 1x
    // ========================================

    const newSpeed =
      timerSpeedRef.current >= 32
        ? 1
        : timerSpeedRef.current * 2


    // Update local speed

    timerSpeedRef.current = newSpeed

    setTimerSpeed(newSpeed)


    // Update global reaction speed

    setSpeedUpAmount(newSpeed)

  }


  // ==========================================
  // CLOSE HANDLER
  // ==========================================

  const handleClose = () => {

    setIsClosed(true)

    if (typeof onClose === "function") {

      onClose()

    }

  }


  // ==========================================
  // REACTION TIMER
  // ==========================================

  useEffect(() => {

    const isReverseTimer =
      reverseBoolean === true

    const reverseTimeInSeconds =
      Math.max(0, reverseTime * 60)


    // ========================================
    // STOP / PAUSE TIMER
    // ========================================

    if (!isRunning) {

      if (intervalRef.current !== null) {

        clearInterval(intervalRef.current)

        intervalRef.current = null

      }

      lastUpdateTimeRef.current = null

      return

    }


    // Prevent completed timer from restarting

    if (hasStoppedRef.current) return


    // ========================================
    // INITIALIZE TIMER
    // ========================================

    if (startTimeRef.current === null) {

      startTimeRef.current = Date.now()

      hasStoppedRef.current = false

      setIsFinished(false)

      setIsClosed(false)

      accumulatedTimeRef.current = 0


      // Reset local speed

      timerSpeedRef.current = 1

      setTimerSpeed(1)


      // Reset global reaction speed

      setSpeedUpAmount(1)


      // Initialize displayed time

      setElapsedTime(
        isReverseTimer
          ? reverseTimeInSeconds
          : 0
      )

      console.log("Reaction timer started")

    }


    lastUpdateTimeRef.current = Date.now()


    // ========================================
    // TIMER INTERVAL
    // ========================================

    intervalRef.current = setInterval(() => {

      if (
        lastUpdateTimeRef.current === null ||
        hasStoppedRef.current
      ) {

        return

      }


      // ======================================
      // CALCULATE REAL ELAPSED TIME
      // ======================================

      const currentTime = Date.now()

      const deltaTime =
        (currentTime - lastUpdateTimeRef.current) /
        1000

      lastUpdateTimeRef.current = currentTime


      // ======================================
      // APPLY SPEED MULTIPLIER
      // ======================================

      accumulatedTimeRef.current +=
        deltaTime * timerSpeedRef.current

      const timePassed =
        accumulatedTimeRef.current


      // ======================================
      // COUNTDOWN MODE
      // ======================================

      if (isReverseTimer) {

        const remainingTime = Math.max(
          0,
          reverseTimeInSeconds - timePassed
        )

        setElapsedTime(remainingTime)


        // ====================================
        // COUNTDOWN COMPLETED
        // ====================================

        if (
          remainingTime <= 0 &&
          !hasStoppedRef.current
        ) {

          hasStoppedRef.current = true

          setIsFinished(true)

          setElapsedTime(0)


          // Stop timer interval

          clearInterval(intervalRef.current)

          intervalRef.current = null

          lastUpdateTimeRef.current = null


          // ==================================
          // RESET SPEED TO 1X
          // ==================================

          timerSpeedRef.current = 1

          setTimerSpeed(1)

          setSpeedUpAmount(1)


          // ==================================
          // STOP CALLBACK
          // ==================================

          onStop?.()


          // ==================================
          // EXISTING LESSON TRANSITIONS
          //
          // Only advance automatically when
          // onClose is NOT provided.
          // ==================================

          if (typeof onClose !== "function") {

            // LESSON 14.4

            if (
              selectedLesson === 14.4 &&
              lessonStep === 144
            ) {

              setLessonStep(145)

            }


            // LESSON 10.5

            if (
              selectedLesson === 10.5 &&
              lessonStep === 98
            ) {

              setLessonStep(99)

            }

          }


          // ==================================
          // REVERSE FINISH CALLBACK
          // ==================================

          onFinishReverse?.()


          console.log(
            "Countdown finished. Speed reset to 1x"
          )

        }

        return

      }


      // ======================================
      // COUNT-UP MODE
      // ======================================

      if (
        stopTime !== null &&
        timePassed >= stopTime
      ) {


        // Maintain exact final reaction time

        setElapsedTime(stopTime)


        // Stop timer interval

        clearInterval(intervalRef.current)

        intervalRef.current = null

        lastUpdateTimeRef.current = null


        if (!hasStoppedRef.current) {

          hasStoppedRef.current = true

          setIsFinished(true)


          // ==================================
          // RESET SPEED TO 1X
          // ==================================

          timerSpeedRef.current = 1

          setTimerSpeed(1)

          setSpeedUpAmount(1)


          // ==================================
          // STOP CALLBACK
          // ==================================

          onStop?.()


          console.log(
            "Reaction timer finished. Speed reset to 1x"
          )

        }

        return

      }


      // ======================================
      // UPDATE DISPLAYED TIME
      // ======================================

      setElapsedTime(timePassed)

    }, 100)


    // ========================================
    // CLEANUP
    // ========================================

    return () => {

      if (intervalRef.current !== null) {

        clearInterval(intervalRef.current)

        intervalRef.current = null

      }

    }

  }, [

    isRunning,

    stopTime,

    onStop,
    onClose,
    onFinishReverse,

    reverseBoolean,

    reverseTime,

    selectedLesson,

    lessonStep,

    setLessonStep,

    setSpeedUpAmount,

  ])


  // ==========================================
  // FORMAT TIMER
  // ==========================================

  const minutes =
    Math.floor(elapsedTime / 60)

  const seconds =
    Math.floor(elapsedTime % 60)

  const decimal =
    Math.floor((elapsedTime % 1) * 10)


  const formattedTime =
    `${String(minutes).padStart(2, "0")}:${String(
      seconds
    ).padStart(2, "0")}.${decimal}`


  // ==========================================
  // TIMER STATUS
  // ==========================================

  const timerIsActive =
    isRunning && !isFinished


  // ==========================================
  // CLOSE BUTTON CONDITION
  //
  // Show Close only when:
  // 1. Timer has finished
  // 2. onClose function is provided
  // ==========================================

  const showCloseButton =
    isFinished &&
    typeof onClose === "function"


  // ==========================================
  // HIDE TIMER AFTER CLOSE
  // ==========================================

  if (isClosed) return null


  // ==========================================
  // TIMER UI
  // ==========================================

  return (

    <div
      className="reaction-timer"
      style={{
        top,
        right,
        bottom,
        left,
      }}
    >


      {/* =====================================
          TIMER HEADER
      ===================================== */}

      <div className="reaction-timer-header">

        <div className="reaction-timer-icon">

          <span className="reaction-timer-clock-hand" />

        </div>

        <p>Reaction Time</p>

      </div>


      {/* =====================================
          TIMER BODY
      ===================================== */}

      <div className="reaction-timer-body">

        <p className="reaction-timer-status">

          {isFinished

            ? "Reaction completed"

            : timerIsActive

              ? reverseBoolean

                ? "Countdown in progress..."

                : "Reaction in progress..."

              : "Reaction stopped"}

        </p>


        <h2>
          {formattedTime}
        </h2>


        <div className="reaction-timer-divider">

          <span />

        </div>


        {/* =====================================
            CLOSE / SPEED / SKIP BUTTON
        ===================================== */}

        {showCloseButton ? (

          // ===================================
          // CLOSE BUTTON AFTER COMPLETION
          // ===================================

          <button
            type="button"
            className="reaction-timer-skip-button"
            onClick={handleClose}
          >

            Close

          </button>

        ) : speedUpBoolean ? (

          // ===================================
          // SPEED BUTTON
          // ===================================

          <button
            type="button"
            className="reaction-timer-skip-button"
            onClick={handleSpeedUp}
          >

            Speed {timerSpeed}x

          </button>

        ) : (

          // ===================================
          // SKIP BUTTON
          // ===================================

          <button
            type="button"
            className="reaction-timer-skip-button"
            onClick={() => {

              onSkip?.()

            }}
          >

            Skip

          </button>

        )}

      </div>


      {/* =====================================
          SMALL TIMER STATUS
      ===================================== */}

      {timerIsActive && (

        <div className="reaction-timer-small-status">

          <span />

          <p>

            {reverseBoolean

              ? "Countdown in progress..."

              : "Reaction in progress..."}

          </p>

        </div>

      )}

    </div>

  )
}

export default ReactionTimer