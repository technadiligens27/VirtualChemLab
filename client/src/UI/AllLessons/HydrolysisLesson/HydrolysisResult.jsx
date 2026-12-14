
import {
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./HydrolysisResult.css"


const HydrolysisResult = ({

  // ==========================================
  // REACTION TIMES
  // ==========================================

  iodobutaneTime = 51,

  bromobutaneTime = 85,

  chlorobutaneTime = 594,


  // ==========================================
  // EXPERIMENTAL DATA
  // ==========================================

  waterBathTemperature = 50,

  ethanolVolume = 5,

  silverNitrateVolume = 5,

  halogenoalkaneDrops = 4,

  showExperimentalData = false,

  showRelativeRate = true,

  showReactivityOrder = true,


  // ==========================================
  // TEXT PROPS
  // ==========================================

  topLabelText = "Hydrolysis Results",

  mainTitleText = "Hydrolysis of Halogenoalkanes",

  subtitleText = "Final experimental results",

  continueButtonText = "Continue",

  arrowImageSrc = "./side-arrow.webp",

  onButtonContinue,

}) => {

  const resultRef = useRef(null)

  const overlayRef = useRef(null)

  const arrowRef = useRef(null)

  const isResultOpenRef = useRef(true)

  const isContinuingRef = useRef(false)

  const [isResultOpen, setIsResultOpen] =
    useState(true)

  const [isContinuing, setIsContinuing] =
    useState(false)


  // ==========================================
  // CALCULATE RELATIVE REACTION RATE
  // ==========================================

  const calculateRate = (time) => {

    const numericTime = Number(time)

    if (
      !Number.isFinite(numericTime) ||
      numericTime <= 0
    ) {
      return null
    }

    return (1 / numericTime).toFixed(5)

  }


  // ==========================================
  // REACTION DATA
  // ==========================================

  const reactions = [

    {
      name: "Iodobutane",
      formula: "AgI",
      precipitate: "Yellow",
      color: "#F5E580",
      time: Number(iodobutaneTime),
      rate: calculateRate(iodobutaneTime),
    },

    {
      name: "Bromobutane",
      formula: "AgBr",
      precipitate: "Cream",
      color: "#F5ECD2",
      time: Number(bromobutaneTime),
      rate: calculateRate(bromobutaneTime),
    },

    {
      name: "Chlorobutane",
      formula: "AgCl",
      precipitate: "White",
      color: "#FFFFFF",
      time: Number(chlorobutaneTime),
      rate: calculateRate(chlorobutaneTime),
    },

  ]


  // ==========================================
  // FORMAT REACTION TIME
  // ==========================================

  const formatTime = (time) => {

    if (!Number.isFinite(time) || time <= 0) {
      return "—"
    }

    return `${time} s`

  }


  // ==========================================
  // CALCULATE REACTIVITY ORDER
  // ==========================================

  const sortedReactions = reactions
    .filter((reaction) =>
      Number.isFinite(reaction.time) &&
      reaction.time > 0
    )
    .sort((a, b) => a.time - b.time)

  const reactivityOrder = sortedReactions
    .map((reaction) => reaction.name)
    .join(" > ")


  // ==========================================
  // CLOSED POSITION
  // ==========================================

  const getClosedPosition = () => {

    const result = resultRef.current

    const overlay = overlayRef.current

    if (!result || !overlay) return 0

    const styles = window.getComputedStyle(overlay)

    const paddingLeft =
      parseFloat(styles.paddingLeft) || 0

    const paddingRight =
      parseFloat(styles.paddingRight) || 0

    const availableWidth =
      overlay.clientWidth -
      paddingLeft -
      paddingRight

    const wrapperLeft =
      paddingLeft +
      (availableWidth - result.offsetWidth) / 2

    return -(wrapperLeft + result.offsetWidth)

  }


  // ==========================================
  // INITIAL OPEN ANIMATION
  // ==========================================

  useLayoutEffect(() => {

    const result = resultRef.current

    const arrow = arrowRef.current

    if (!result || !arrow) return


    gsap.set(result, {
      x: getClosedPosition(),
    })


    gsap.set(arrow, {
      rotation: 0,
    })


    gsap.to(result, {

      x: 0,

      duration: 0.8,

      delay: 0.2,

      ease: "power3.inOut",

    })


    gsap.to(arrow, {

      rotation: 180,

      duration: 0.8,

      delay: 0.2,

      ease: "power3.inOut",

    })


    // ========================================
    // RESIZE
    // ========================================

    const handleResize = () => {

      if (isResultOpenRef.current) return

      gsap.set(result, {
        x: getClosedPosition(),
      })

    }


    window.addEventListener(
      "resize",
      handleResize
    )

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null

    if (overlayRef.current) {
      resizeObserver?.observe(overlayRef.current)
    }

    resizeObserver?.observe(result)


    return () => {

      window.removeEventListener(
        "resize",
        handleResize
      )

      resizeObserver?.disconnect()

      gsap.killTweensOf(result)

      gsap.killTweensOf(arrow)

    }

  }, [])


  // ==========================================
  // ANIMATE RESULT
  // ==========================================

  const animateResult = (
    shouldOpen,
    onAnimationComplete
  ) => {

    const result = resultRef.current

    const arrow = arrowRef.current

    if (!result || !arrow) return


    isResultOpenRef.current = shouldOpen

    setIsResultOpen(shouldOpen)


    gsap.killTweensOf(result)

    gsap.killTweensOf(arrow)


    gsap.to(result, {

      x: shouldOpen
        ? 0
        : getClosedPosition(),

      duration: 0.8,

      ease: "power3.inOut",

      onComplete: onAnimationComplete,

    })


    gsap.to(arrow, {

      rotation: shouldOpen ? 180 : 0,

      duration: 0.8,

      ease: "power3.inOut",

    })

  }


  // ==========================================
  // TOGGLE RESULT
  // ==========================================

  const handleResultToggle = () => {

    if (isContinuingRef.current) return

    animateResult(!isResultOpenRef.current)

  }


  // ==========================================
  // CONTINUE
  // ==========================================

  const handleContinue = () => {

    if (isContinuingRef.current) return

    isContinuingRef.current = true

    setIsContinuing(true)

    animateResult(false, () => {

      isContinuingRef.current = false

      setIsContinuing(false)

      onButtonContinue?.()

    })

  }


  // ==========================================
  // JSX
  // ==========================================

  return (

    <div

      ref={overlayRef}

      className={`
        hydrolysis-result-overlay

        ${
          isResultOpen
            ? "hydrolysis-result-overlay-open"
            : "hydrolysis-result-overlay-closed"
        }
      `}

    >

      <div

        ref={resultRef}

        className="hydrolysis-result-wrapper"

      >


        {/* ====================================
            TOP LABEL
        ==================================== */}

        <div className="hydrolysis-result-label">

          <h1>{topLabelText}</h1>

        </div>


        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button

          type="button"

          className="hydrolysis-result-side-container"

          onClick={handleResultToggle}

          disabled={isContinuing}

          aria-expanded={isResultOpen}

          aria-label={
            isResultOpen
              ? "Close hydrolysis results"
              : "Open hydrolysis results"
          }

        >

          <img
            ref={arrowRef}
            src={arrowImageSrc}
            alt=""
          />

        </button>


        {/* ====================================
            INNER CONTENT
        ==================================== */}

        <div

          className="hydrolysis-result-inner"

          inert={isResultOpen ? undefined : true}

        >


          {/* ==================================
              HEADING
          ================================== */}

          <div className="hydrolysis-result-heading">

            <h1>{mainTitleText}</h1>

            <p>{subtitleText}</p>

          </div>


          {/* ==================================
              REACTION RESULTS
          ================================== */}

          <div className="hydrolysis-result-card">


            <div className="hydrolysis-result-card-title">

              <div className="hydrolysis-result-icon">
                ⚗
              </div>

              <h2>Reaction Times</h2>

            </div>


            {/* ================================
                REACTION ROWS
            ================================ */}

            {reactions.map((reaction) => (

              <div
                key={reaction.name}
                className="hydrolysis-result-reaction-row"
              >


                {/* ============================
                    PRECIPITATE COLOUR
                ============================ */}

                <div

                  className="hydrolysis-result-color"

                  style={{
                    backgroundColor: reaction.color,
                  }}

                />


                {/* ============================
                    CHEMICAL INFORMATION
                ============================ */}

                <div className="hydrolysis-result-chemical">

                  <h3>{reaction.name}</h3>

                  <p>
                    {reaction.precipitate} precipitate
                    {" "}({reaction.formula})
                  </p>

                </div>


                {/* ============================
                    REACTION TIME
                ============================ */}

                <div className="hydrolysis-result-time">

                  <strong>
                    {formatTime(reaction.time)}
                  </strong>

                </div>

              </div>

            ))}

          </div>


          {/* ==================================
              RELATIVE RATE
          ================================== */}

          {showRelativeRate && (

            <div className="hydrolysis-result-rate-card">

              <div className="hydrolysis-result-card-title">

                <div className="hydrolysis-result-icon">
                  1/t
                </div>

                <h2>Relative Reaction Rates</h2>

              </div>


              <p className="hydrolysis-result-formula">

                Relative rate = 1 / reaction time

              </p>


              {reactions.map((reaction) => (

                <div

                  key={reaction.name}

                  className="hydrolysis-result-rate-row"

                >

                  <span>{reaction.name}</span>

                  <strong>

                    {reaction.rate !== null
                      ? `${reaction.rate} s⁻¹`
                      : "—"}

                  </strong>

                </div>

              ))}

            </div>

          )}


          {/* ==================================
              REACTIVITY ORDER
          ================================== */}

          {showReactivityOrder &&
            sortedReactions.length === 3 && (

              <div className="hydrolysis-result-order-card">

                <p>Order of Reactivity</p>

                <h3>{reactivityOrder}</h3>

                <span>

                  Fastest to slowest hydrolysis

                </span>

              </div>

          )}


          {/* ==================================
              EXPERIMENTAL DATA
          ================================== */}

          {showExperimentalData && (

            <div className="hydrolysis-result-data-card">

              <div className="hydrolysis-result-card-title">

                <div className="hydrolysis-result-info-icon">
                  i
                </div>

                <h2>Experimental Data</h2>

              </div>


              <div className="hydrolysis-result-data-grid">


                <div className="hydrolysis-result-data-item">

                  <p>Water bath temperature</p>

                  <strong>
                    {waterBathTemperature} °C
                  </strong>

                </div>


                <div className="hydrolysis-result-data-item">

                  <p>Ethanol volume</p>

                  <strong>
                    {ethanolVolume} cm³
                  </strong>

                </div>


                <div className="hydrolysis-result-data-item">

                  <p>Silver nitrate volume</p>

                  <strong>
                    {silverNitrateVolume} cm³
                  </strong>

                </div>


                <div className="hydrolysis-result-data-item">

                  <p>Halogenoalkane</p>

                  <strong>
                    {halogenoalkaneDrops} drops
                  </strong>

                </div>

              </div>

            </div>

          )}


          {/* ==================================
              CONTINUE BUTTON
          ================================== */}

          <button

            type="button"

            className="hydrolysis-result-button"

            onClick={handleContinue}

            disabled={isContinuing}

          >

            {continueButtonText}

          </button>

        </div>

      </div>

    </div>

  )

}

export default HydrolysisResult
