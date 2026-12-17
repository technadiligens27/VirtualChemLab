import {
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./EffectOfMolecularSummary.css"

import {
  MainGuidelineContext,
} from "../../../../Contexts/MainGuidelineContext/MainGuidelineContext"


const EffectOfMolecularSummary = ({

  // ==========================================
  // REACTION DATA
  // ==========================================

  primaryBromobutaneTime = 40,
  secondaryBromobutaneTime = 30,
  tertiaryBromobutaneTime = 10,

  waterBathTemperature = 50,

  hydrolysisImage = null,

  // ==========================================
  // BUTTON CALLBACKS
  // ==========================================

  onQuestions,
  onEndLesson,
  onResult,

  autoSlide = true,

}) => {

  const summaryRef = useRef(null)
  const arrowRef = useRef(null)

  const isSummaryOpenRef = useRef(true)
  const isAnimatingRef = useRef(false)

  const [isSummaryOpen, setIsSummaryOpen] =
    useState(true)

  const [isNavigating, setIsNavigating] =
    useState(false)

  const {
    setShowSummary,
  } = useContext(MainGuidelineContext)

  // ==========================================
  // REACTION RESULTS
  // ==========================================

  const reactions = [

    {
      name: "1-Bromobutane",
      structure: "Primary",
      shortName: "1°",
      formula: "AgBr",
      color: "#F5ECD2",
      precipitate: "Cream",
      time: Number(primaryBromobutaneTime),
      observation: "The cream precipitate is expected to appear last.",
    },

    {
      name: "2-Bromobutane",
      structure: "Secondary",
      shortName: "2°",
      formula: "AgBr",
      color: "#F5ECD2",
      precipitate: "Cream",
      time: Number(secondaryBromobutaneTime),
      observation: "The cream precipitate is expected to appear faster than in the primary bromoalkane.",
    },

    {
      name: "2-Bromo-2-methylpropane",
      structure: "Tertiary",
      shortName: "3°",
      formula: "AgBr",
      color: "#F5ECD2",
      precipitate: "Cream",
      time: Number(tertiaryBromobutaneTime),
      observation: "The cream precipitate is expected to appear first.",
    },

  ]

  // ==========================================
  // MOLECULAR STRUCTURES
  // ==========================================

  const molecularStructures = [

    {
      title: "Primary (1°)",
      formula: "CH₃CH₂CH₂CH₂Br",
      description: "One attached carbon group",
    },

    {
      title: "Secondary (2°)",
      formula: "CH₃CH(Br)CH₂CH₃",
      description: "Two attached carbon groups",
    },

    {
      title: "Tertiary (3°)",
      formula: "(CH₃)₃CBr",
      description: "Three attached carbon groups",
    },

  ]

  // ==========================================
  // LEARNING POINTS
  // ==========================================

  const learningPoints = [

    "Water acts as a nucleophile, replacing the bromine atom with an OH group.",

    "Ethanol acts as a solvent, helping the bromoalkanes mix with the aqueous solution.",

    "All three bromoalkanes release bromide ions, which react with silver ions to form cream-coloured silver bromide.",

    "Tertiary bromoalkanes hydrolyse rapidly under these conditions because tertiary carbocations are relatively stable.",

    "A shorter time for cloudiness to appear indicates a faster reaction under comparable conditions.",

  ]

  // ==========================================
  // EXPERIMENTAL ACCURACY
  // ==========================================

  const accuracyPoints = [

    "Maintain the same water bath temperature for all reactions.",

    "Use equal quantities and comparable concentrations of the reactants.",

    "Start timing immediately when the solutions are mixed.",

    "Use the same visual criterion for detecting the first appearance of cloudiness.",

    "Repeat the experiment and calculate a mean reaction time to improve reliability.",

  ]

  // ==========================================
  // CALCULATE RELATIVE RATE
  // ==========================================

  const calculateRate = (time) => {

    if (!Number.isFinite(time) || time <= 0) {
      return "—"
    }

    return `${(1 / time).toFixed(5)} s⁻¹`

  }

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
  // CLOSED POSITION
  // ==========================================

  const getClosedPosition = () => {

    const summary = summaryRef.current

    if (!summary) return 0

    const overlay = summary.parentElement

    if (!overlay) return 0

    return -(
      overlay.clientWidth / 2 +
      summary.offsetWidth / 2
    )

  }

  // ==========================================
  // INITIAL SLIDE IN
  // ==========================================

  useLayoutEffect(() => {

    const summary = summaryRef.current
    const arrow = arrowRef.current

    if (!summary || !arrow) return

    isSummaryOpenRef.current = true

    setIsSummaryOpen(true)

    if (autoSlide) {

      gsap.set(summary, {
        x: getClosedPosition(),
      })

      gsap.set(arrow, {
        rotation: 0,
      })

      gsap.to(summary, {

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

    } else {

      gsap.set(summary, {
        x: 0,
      })

      gsap.set(arrow, {
        rotation: 180,
      })

    }

    // ========================================
    // RESPONSIVE RESIZE
    // ========================================

    const handleResize = () => {

      if (isSummaryOpenRef.current) return

      if (isAnimatingRef.current) return

      gsap.set(summary, {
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

    if (summary.parentElement) {

      resizeObserver?.observe(
        summary.parentElement
      )

    }

    resizeObserver?.observe(summary)

    return () => {

      window.removeEventListener(
        "resize",
        handleResize
      )

      resizeObserver?.disconnect()

      gsap.killTweensOf(summary)
      gsap.killTweensOf(arrow)

    }

  }, [autoSlide])

  // ==========================================
  // OPEN / CLOSE ANIMATION
  // ==========================================

  const animateSummary = (
    shouldOpen,
    onAnimationComplete
  ) => {

    const summary = summaryRef.current
    const arrow = arrowRef.current

    if (!summary || !arrow) return

    isSummaryOpenRef.current = shouldOpen

    isAnimatingRef.current = true

    setIsSummaryOpen(shouldOpen)

    gsap.killTweensOf(summary)
    gsap.killTweensOf(arrow)

    gsap.to(summary, {

      x: shouldOpen ? 0 : getClosedPosition(),

      duration: 0.8,

      ease: "power3.inOut",

      onComplete: () => {

        isAnimatingRef.current = false

        if (!shouldOpen) {

          gsap.set(summary, {
            x: getClosedPosition(),
          })

        }

        onAnimationComplete?.()

      },

    })

    gsap.to(arrow, {

      rotation: shouldOpen ? 180 : 0,

      duration: 0.8,

      ease: "power3.inOut",

    })

  }

  // ==========================================
  // SIDE TOGGLE
  // ==========================================

  const handleSummaryToggle = () => {

    if (isNavigating) return

    animateSummary(
      !isSummaryOpenRef.current
    )

  }

  // ==========================================
  // BUTTON NAVIGATION
  // ==========================================

  const handleNavigation = (callback) => {

    if (
      isNavigating ||
      typeof callback !== "function"
    ) return

    setIsNavigating(true)

    animateSummary(false, () => {

      setIsNavigating(false)

      callback()

    })

  }

  const handleQuestions = () => {

    handleNavigation(onQuestions)

  }

  const handleResult = () => {

    handleNavigation(onResult)

  }

  const handleEndLesson = () => {

    handleNavigation(onEndLesson)

  }

  // ==========================================
  // JSX
  // ==========================================

  return (

    <div
      className={`
        molecular-summary-overlay

        ${
          isSummaryOpen
            ? "molecular-summary-overlay-open"
            : "molecular-summary-overlay-closed"
        }
      `}
    >

      <section
        ref={summaryRef}
        className="molecular-summary-container"
      >

        {/* ====================================
            TOP TAB
        ==================================== */}

        <div className="molecular-summary-tab">

          Summary

        </div>

        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button

          type="button"

          className="molecular-summary-side-toggle"

          onClick={handleSummaryToggle}

          disabled={isNavigating}

          aria-expanded={isSummaryOpen}

          aria-label={
            isSummaryOpen
              ? "Close summary"
              : "Open summary"
          }

        >

          <img
            ref={arrowRef}
            src="./side-arrow.webp"
            alt=""
          />

        </button>

        {/* ====================================
            MAIN LAYOUT
        ==================================== */}

        <div

          className="molecular-summary-layout"

          inert={!isSummaryOpen}

        >

          {/* ==================================
              LEFT RESULT CARD
          ================================== */}

          <aside className="molecular-summary-result-card">

            <div className="molecular-summary-result-header">

              <span className="molecular-summary-result-icon">

                ◉

              </span>

              <h2>Hydrolysis Results</h2>

            </div>

            {/* ================================
                EXPERIMENT IMAGE / TEST TUBES
            ================================ */}

            <div className="molecular-summary-image-area">

              {hydrolysisImage ? (

                <img

                  className="molecular-summary-image"

                  src={hydrolysisImage}

                  alt="Cream silver bromide precipitates formed during hydrolysis of the three bromoalkanes"

                />

              ) : (

                <div className="molecular-summary-tubes">

                  {reactions.map((reaction) => (

                    <div

                      className="molecular-summary-tube-item"

                      key={reaction.name}

                    >

                      <div className="molecular-summary-test-tube">

                        <div

                          className="molecular-summary-tube-liquid"

                          style={{
                            backgroundColor: reaction.color,
                          }}

                        />

                      </div>

                      <strong>
                        {reaction.shortName}
                      </strong>

                      <span>
                        {reaction.structure}
                      </span>

                      <small>
                        {reaction.formula}
                      </small>

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* ================================
                RESULT LABEL
            ================================ */}

            <div className="molecular-summary-label">

              Effect of Molecular Structure

            </div>

            <p className="molecular-summary-data-note">

              Simulated time until cloudiness appears

            </p>

            {/* ================================
                REACTION TIMES
            ================================ */}

            <div className="molecular-summary-reaction-list">

              {reactions.map((reaction) => (

                <div

                  className="molecular-summary-reaction-row"

                  key={reaction.name}

                >

                  <div

                    className="molecular-summary-color"

                    style={{
                      backgroundColor: reaction.color,
                    }}

                  />

                  <div className="molecular-summary-reaction-info">

                    <strong>

                      {reaction.name}

                    </strong>

                    <span className="molecular-summary-structure-type">

                      {reaction.structure} bromoalkane

                    </span>

                    <span>

                      {reaction.precipitate} precipitate (AgBr)

                    </span>

                    <small>

                      Rate: {calculateRate(reaction.time)}

                    </small>

                  </div>

                  <strong className="molecular-summary-reaction-time">

                    {formatTime(reaction.time)}

                  </strong>

                </div>

              ))}

            </div>

            {/* ================================
                REACTIVITY ORDER
            ================================ */}

            <div className="molecular-summary-order">

              <span>

                Expected order of reactivity

              </span>

              <strong>

                Tertiary &gt; Secondary &gt; Primary

              </strong>

              <small>

                Fastest → Slowest

              </small>

            </div>

            {/* ================================
                CHEMICAL EQUATIONS
            ================================ */}

            <div className="molecular-summary-equation-box">

              <span>

                General hydrolysis equation

              </span>

              <strong>

                R–Br + H₂O → R–OH + H⁺ + Br⁻

              </strong>

            </div>

            <div className="molecular-summary-equation-box">

              <span>

                Precipitation reaction

              </span>

              <strong>

                Ag⁺(aq) + Br⁻(aq) → AgBr(s)

              </strong>

            </div>

          </aside>

          {/* ==================================
              RIGHT SUMMARY CONTENT
          ================================== */}

          <main className="molecular-summary-content">

            {/* ================================
                AIM
            ================================ */}

            <div className="molecular-summary-card molecular-summary-aim-card">

              <h2>Our Aim</h2>

              <div className="molecular-summary-heading-line" />

              <p>

                <span className="molecular-summary-check">

                  ✓

                </span>

                Investigate how molecular structure affects
                the rate of hydrolysis of primary, secondary
                and tertiary bromoalkanes using aqueous silver
                nitrate in ethanol at {waterBathTemperature}°C.

              </p>

            </div>

            {/* ================================
                MIDDLE GRID
            ================================ */}

            <div className="molecular-summary-middle-grid">

              {/* ==============================
                  WHAT WE LEARNED
              ============================== */}

              <div className="molecular-summary-card molecular-summary-learned-card">

                <h2>What We Learned</h2>

                <div className="molecular-summary-heading-line" />

                <ul>

                  {learningPoints.map((point, index) => (

                    <li key={index}>

                      <span className="molecular-summary-check">

                        ✓

                      </span>

                      {point}

                    </li>

                  ))}

                </ul>

              </div>

              {/* ==============================
                  KEY OBSERVATIONS
              ============================== */}

              <div className="molecular-summary-card molecular-summary-observation-card">

                <h2>Key Observations</h2>

                <div className="molecular-summary-heading-line" />

                <div className="molecular-summary-observation-list">

                  {reactions.map((reaction) => (

                    <div

                      key={reaction.name}

                      style={{
                        borderLeftColor: "#D3C18F",
                      }}

                    >

                      <strong>

                        {reaction.name} — {reaction.structure}

                      </strong>

                      <span>

                        {reaction.observation}
                        {" "}
                        Simulated time: {formatTime(reaction.time)}.

                      </span>

                    </div>

                  ))}

                  <div>

                    <strong>

                      Controlled temperature

                    </strong>

                    <span>

                      All solutions are maintained at the
                      same temperature of {waterBathTemperature}°C
                      for a fair comparison.

                    </span>

                  </div>

                  <div>

                    <strong>

                      Relative reaction rate

                    </strong>

                    <span>

                      Relative rate can be estimated using
                      1 ÷ reaction time.

                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* ================================
                MOLECULAR STRUCTURE
            ================================ */}

            <div className="molecular-summary-card molecular-summary-structure-card">

              <h2>Effect of Molecular Structure</h2>

              <div className="molecular-summary-heading-line" />

              <div className="molecular-summary-structure-grid">

                {molecularStructures.map((structure) => (

                  <div key={structure.title}>

                    <span>

                      {structure.title}

                    </span>

                    <strong>

                      {structure.formula}

                    </strong>

                    <small>

                      {structure.description}

                    </small>

                  </div>

                ))}

              </div>

              <p className="molecular-summary-structure-description">

                Primary bromoalkanes generally undergo
                hydrolysis through an Sₙ2 mechanism,
                while tertiary bromoalkanes favour an
                Sₙ1 mechanism. Secondary bromoalkanes
                may react through either mechanism,
                depending on the conditions.

              </p>

              <p className="molecular-summary-structure-description">

                Under these experimental conditions,
                tertiary bromoalkanes are expected to
                hydrolyse fastest because the formation
                of a tertiary carbocation is more favourable.

              </p>

            </div>

            {/* ================================
                EXPERIMENTAL ACCURACY
            ================================ */}

            <div className="molecular-summary-card molecular-summary-accuracy-card">

              <h2>Improving Experimental Accuracy</h2>

              <div className="molecular-summary-heading-line" />

              <ul>

                {accuracyPoints.map((point, index) => (

                  <li key={index}>

                    <span className="molecular-summary-check">

                      ✓

                    </span>

                    {point}

                  </li>

                ))}

              </ul>

            </div>

            {/* ================================
                CONCLUSION
            ================================ */}

            <div className="molecular-summary-card molecular-summary-conclusion-card">

              <h2>Conclusion</h2>

              <div className="molecular-summary-heading-line" />

              <p>

                The rate of hydrolysis depends on the
                molecular structure of the bromoalkane.
                Under these experimental conditions,
                {" "}<strong>2-bromo-2-methylpropane</strong>{" "}
                is expected to react fastest, followed by
                {" "}<strong>2-bromobutane</strong>{" "}
                and
                {" "}<strong>1-bromobutane</strong>.

                All three reactions produce the same
                cream-coloured silver bromide precipitate,
                but the time taken for it to appear differs.

              </p>

            </div>

            {/* ================================
                ACTION BUTTONS
            ================================ */}

            <div className="molecular-summary-actions">

              {typeof onResult === "function" && (

                <button

                  type="button"

                  className="
                    molecular-summary-button
                    molecular-summary-results-button
                  "

                  onClick={handleResult}

                  disabled={isNavigating}

                >

                  Results

                </button>

              )}

              {typeof onQuestions === "function" && (

                <button

                  type="button"

                  className="
                    molecular-summary-button
                    molecular-summary-questions-button
                  "

                  onClick={handleQuestions}

                  disabled={isNavigating}

                >

                  Questions

                </button>

              )}

              {typeof onEndLesson === "function" && (

                <button

                  type="button"

                  className="
                    molecular-summary-button
                    molecular-summary-finish-button
                  "

                  onClick={handleEndLesson}

                  disabled={isNavigating}

                >

                  Finish Lesson

                  <span>›</span>

                </button>

              )}

            </div>

          </main>

        </div>

      </section>

    </div>

  )

}

export default EffectOfMolecularSummary