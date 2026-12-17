import {
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./EffectOfMolecularStructureResult.css"


const EffectOfMolecularStructureResult = ({

  // ==========================================
  // REACTION TIMES
  // ==========================================

  primaryBromobutaneTime = 45,
  secondaryBromobutaneTime = 30,
  tertiaryBromobutaneTime = 10,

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

  mainTitleText = "Effect of Molecular Structure",

  subtitleText = "Comparing the hydrolysis rates of primary, secondary and tertiary bromoalkanes",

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
      name: "1-Bromobutane",
      structure: "Primary",
      formula: "AgBr",
      precipitate: "Cream",
      color: "#F5ECD2",
      time: Number(primaryBromobutaneTime),
      rate: calculateRate(primaryBromobutaneTime),
    },

    {
      name: "2-Bromobutane",
      structure: "Secondary",
      formula: "AgBr",
      precipitate: "Cream",
      color: "#F5ECD2",
      time: Number(secondaryBromobutaneTime),
      rate: calculateRate(secondaryBromobutaneTime),
    },

    {
      name: "2-Bromo-2-methylpropane",
      structure: "Tertiary",
      formula: "AgBr",
      precipitate: "Cream",
      color: "#F5ECD2",
      time: Number(tertiaryBromobutaneTime),
      rate: calculateRate(tertiaryBromobutaneTime),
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
    .map((reaction) => reaction.structure)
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

      x: shouldOpen ? 0 : getClosedPosition(),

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
        molecular-result-overlay

        ${
          isResultOpen
            ? "molecular-result-overlay-open"
            : "molecular-result-overlay-closed"
        }
      `}

    >

      <div
        ref={resultRef}
        className="molecular-result-wrapper"
      >

        {/* ====================================
            TOP LABEL
        ==================================== */}

        <div className="molecular-result-label">

          <h1>{topLabelText}</h1>

        </div>

        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button

          type="button"

          className="molecular-result-side-container"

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

          className="molecular-result-inner"

          inert={isResultOpen ? undefined : true}

        >

          {/* ==================================
              HEADING
          ================================== */}

          <div className="molecular-result-heading">

            <h1>{mainTitleText}</h1>

            <p>{subtitleText}</p>

          </div>

          {/* ==================================
              REACTION RESULTS
          ================================== */}

          <div className="molecular-result-card">

            <div className="molecular-result-card-title">

              <div className="molecular-result-icon">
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
                className="molecular-result-reaction-row"
              >

                {/* ============================
                    PRECIPITATE COLOUR
                ============================ */}

                <div

                  className="molecular-result-color"

                  style={{
                    backgroundColor: reaction.color,
                  }}

                />

                {/* ============================
                    CHEMICAL INFORMATION
                ============================ */}

                <div className="molecular-result-chemical">

                  <h3>{reaction.name}</h3>

                  <span className="molecular-result-structure">

                    {reaction.structure} halogenoalkane

                  </span>

                  <p>

                    {reaction.precipitate} precipitate
                    {" "}({reaction.formula})

                  </p>

                </div>

                {/* ============================
                    REACTION TIME
                ============================ */}

                <div className="molecular-result-time">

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

            <div className="molecular-result-rate-card">

              <div className="molecular-result-card-title">

                <div className="molecular-result-icon">
                  1/t
                </div>

                <h2>Relative Reaction Rates</h2>

              </div>

              <p className="molecular-result-formula">

                Relative rate = 1 / reaction time

              </p>

              {reactions.map((reaction) => (

                <div
                  key={reaction.name}
                  className="molecular-result-rate-row"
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

              <div className="molecular-result-order-card">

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

            <div className="molecular-result-data-card">

              <div className="molecular-result-card-title">

                <div className="molecular-result-info-icon">
                  i
                </div>

                <h2>Experimental Data</h2>

              </div>

              <div className="molecular-result-data-grid">

                <div className="molecular-result-data-item">

                  <p>Water bath temperature</p>

                  <strong>
                    {waterBathTemperature} °C
                  </strong>

                </div>

                <div className="molecular-result-data-item">

                  <p>Ethanol volume</p>

                  <strong>
                    {ethanolVolume} cm³
                  </strong>

                </div>

                <div className="molecular-result-data-item">

                  <p>Silver nitrate volume</p>

                  <strong>
                    {silverNitrateVolume} cm³
                  </strong>

                </div>

                <div className="molecular-result-data-item">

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

            className="molecular-result-button"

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

export default EffectOfMolecularStructureResult