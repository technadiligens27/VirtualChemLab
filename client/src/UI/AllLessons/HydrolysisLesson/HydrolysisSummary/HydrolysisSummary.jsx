
import {
    useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./HydrolysisSummary.css"
import { MainGuidelineContext } from "../../../../Contexts/MainGuidelineContext/MainGuidelineContext"


const HydrolysisSummary = ({

  // ==========================================
  // REACTION DATA
  // ==========================================

  iodobutaneTime = 51,

  bromobutaneTime = 85,

  chlorobutaneTime = 594,

  waterBathTemperature = 50,

  // Optional experiment image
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

    const {setShowSummary} = useContext(MainGuidelineContext)


  // ==========================================
  // REACTION RESULTS
  // ==========================================

  const reactions = [

    {
      name: "Iodobutane",
      formula: "AgI",
      color: "#F5E580",
      precipitate: "Yellow",
      time: Number(iodobutaneTime),
    },

    {
      name: "Bromobutane",
      formula: "AgBr",
      color: "#F5ECD2",
      precipitate: "Cream",
      time: Number(bromobutaneTime),
    },

    {
      name: "Chlorobutane",
      formula: "AgCl",
      color: "#FFFFFF",
      precipitate: "White",
      time: Number(chlorobutaneTime),
    },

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

      x: shouldOpen
        ? 0
        : getClosedPosition(),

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
        hydrolysis-summary-overlay

        ${
          isSummaryOpen
            ? "hydrolysis-summary-overlay-open"
            : "hydrolysis-summary-overlay-closed"
        }
      `}
    >

      <section

        ref={summaryRef}

        className="hydrolysis-summary-container"

      >


        {/* ====================================
            TOP TAB
        ==================================== */}

        <div className="hydrolysis-summary-tab">

          Summary

        </div>


        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button
        type="button"
        className="hydrolysis-summary-side-toggle"

        onClick={() => {
            handleSummaryToggle()

        }}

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

          className="hydrolysis-summary-layout"

          inert={!isSummaryOpen}

        >


          {/* ==================================
              LEFT RESULT CARD
          ================================== */}

          <aside className="hydrolysis-summary-result-card">


            <div className="hydrolysis-summary-result-header">

              <span className="hydrolysis-summary-result-icon">

                ◉

              </span>

              <h2>Hydrolysis Results</h2>

            </div>


            {/* ================================
                EXPERIMENT IMAGE / TEST TUBES
            ================================ */}

            <div className="hydrolysis-summary-image-area">

              {hydrolysisImage ? (

                <img

                  className="hydrolysis-summary-image"

                  src={hydrolysisImage}

                  alt="Silver halide precipitates formed during hydrolysis"

                />

              ) : (

                <div className="hydrolysis-summary-tubes">

                  {reactions.map((reaction) => (

                    <div

                      className="hydrolysis-summary-tube-item"

                      key={reaction.name}

                    >

                      <div className="hydrolysis-summary-test-tube">

                        <div

                          className="hydrolysis-summary-tube-liquid"

                          style={{
                            backgroundColor:
                              reaction.color,
                          }}

                        />

                      </div>

                      <strong>
                        {reaction.formula}
                      </strong>

                      <span>
                        {reaction.precipitate}
                      </span>

                    </div>

                  ))}

                </div>

              )}

            </div>


            {/* ================================
                RESULT LABEL
            ================================ */}

            <div className="hydrolysis-summary-label">

              Hydrolysis of Halogenoalkanes

            </div>


            <p className="hydrolysis-summary-data-note">

              Simulated time until cloudiness appears

            </p>


            {/* ================================
                REACTION TIMES
            ================================ */}

            <div className="hydrolysis-summary-reaction-list">

              {reactions.map((reaction) => (

                <div

                  className="hydrolysis-summary-reaction-row"

                  key={reaction.name}

                >

                  <div

                    className="hydrolysis-summary-color"

                    style={{
                      backgroundColor:
                        reaction.color,
                    }}

                  />


                  <div className="hydrolysis-summary-reaction-info">

                    <strong>

                      {reaction.name}

                    </strong>

                    <span>

                      {reaction.precipitate}
                      {" "}precipitate

                    </span>

                    <small>

                      Rate: {calculateRate(reaction.time)}

                    </small>

                  </div>


                  <strong className="hydrolysis-summary-reaction-time">

                    {formatTime(reaction.time)}

                  </strong>

                </div>

              ))}

            </div>


            {/* ================================
                REACTIVITY ORDER
            ================================ */}

            <div className="hydrolysis-summary-order">

              <span>

                Expected order of reactivity

              </span>

              <strong>

                Iodo &gt; Bromo &gt; Chloro

              </strong>

              <small>

                Fastest → Slowest

              </small>

            </div>


            {/* ================================
                CHEMICAL EQUATIONS
            ================================ */}

            <div className="hydrolysis-summary-equation-box">

              <span>

                General hydrolysis equation

              </span>

              <strong>

                R–X + H₂O → R–OH + H⁺ + X⁻

              </strong>

            </div>


            <div className="hydrolysis-summary-equation-box">

              <span>

                Precipitation reaction

              </span>

              <strong>

                Ag⁺(aq) + X⁻(aq) → AgX(s)

              </strong>

            </div>

          </aside>


          {/* ==================================
              RIGHT SUMMARY CONTENT
          ================================== */}

          <main className="hydrolysis-summary-content">


            {/* ================================
                AIM
            ================================ */}

            <div className="hydrolysis-summary-card hydrolysis-summary-aim-card">

              <h2>Our Aim</h2>

              <div className="hydrolysis-summary-heading-line" />

              <p>

                <span className="hydrolysis-summary-check">

                  ✓

                </span>

                Investigate and compare the rates of
                hydrolysis of 1-iodobutane,
                1-bromobutane and 1-chlorobutane
                using aqueous silver nitrate in ethanol
                at {waterBathTemperature}°C.

              </p>

            </div>


            {/* ================================
                MIDDLE GRID
            ================================ */}

            <div className="hydrolysis-summary-middle-grid">


              {/* ==============================
                  WHAT WE LEARNED
              ============================== */}

              <div className="hydrolysis-summary-card hydrolysis-summary-learned-card">

                <h2>What We Learned</h2>

                <div className="hydrolysis-summary-heading-line" />


                <ul>

                  <li>

                    <span className="hydrolysis-summary-check">

                      ✓

                    </span>

                    Water acts as a nucleophile,
                    replacing the halogen atom
                    with an OH group.

                  </li>


                  <li>

                    <span className="hydrolysis-summary-check">

                      ✓

                    </span>

                    Ethanol acts as a solvent,
                    helping the halogenoalkanes
                    mix with the aqueous solution.

                  </li>


                  <li>

                    <span className="hydrolysis-summary-check">

                      ✓

                    </span>

                    Silver ions react with released
                    halide ions to form insoluble
                    silver halide precipitates.

                  </li>


                  <li>

                    <span className="hydrolysis-summary-check">

                      ✓

                    </span>

                    Iodobutane hydrolyses fastest
                    because the C–I bond is weaker
                    than the C–Br and C–Cl bonds.

                  </li>


                  <li>

                    <span className="hydrolysis-summary-check">

                      ✓

                    </span>

                    A shorter time for cloudiness
                    to appear indicates a faster
                    reaction under comparable conditions.

                  </li>

                </ul>

              </div>


              {/* ==============================
                  KEY OBSERVATIONS
              ============================== */}

              <div className="hydrolysis-summary-card hydrolysis-summary-observation-card">

                <h2>Key Observations</h2>

                <div className="hydrolysis-summary-heading-line" />


                <div className="hydrolysis-summary-observation-list">


                  <div

                    style={{
                      borderLeftColor: "#D7B52C",
                    }}

                  >

                    <strong>

                      Iodobutane — Yellow

                    </strong>

                    <span>

                      Silver iodide (AgI) forms first.

                      Simulated time: {formatTime(iodobutaneTime)}.

                    </span>

                  </div>


                  <div

                    style={{
                      borderLeftColor: "#D3C18F",
                    }}

                  >

                    <strong>

                      Bromobutane — Cream

                    </strong>

                    <span>

                      Silver bromide (AgBr) forms
                      more slowly.

                      Simulated time: {formatTime(bromobutaneTime)}.

                    </span>

                  </div>


                  <div

                    style={{
                      borderLeftColor: "#A8ADB8",
                    }}

                  >

                    <strong>

                      Chlorobutane — White

                    </strong>

                    <span>

                      Silver chloride (AgCl) takes
                      the longest to appear.

                      Simulated time: {formatTime(chlorobutaneTime)}.

                    </span>

                  </div>


                  <div>

                    <strong>

                      Controlled temperature

                    </strong>

                    <span>

                      All solutions are maintained
                      at the same temperature of
                      {" "}{waterBathTemperature}°C
                      for a fair comparison.

                    </span>

                  </div>


                  <div>

                    <strong>

                      Relative reaction rate

                    </strong>

                    <span>

                      Relative rate can be estimated
                      using 1 ÷ reaction time.

                    </span>

                  </div>

                </div>

              </div>

            </div>


            {/* ================================
                BOND ENTHALPY
            ================================ */}

            <div className="hydrolysis-summary-card hydrolysis-summary-bond-card">

              <h2>Carbon–Halogen Bond Strength</h2>

              <div className="hydrolysis-summary-heading-line" />


              <div className="hydrolysis-summary-bond-grid">


                <div>

                  <span>C–Cl</span>

                  <strong>338 kJ mol⁻¹</strong>

                  <small>Strongest bond</small>

                </div>


                <div>

                  <span>C–Br</span>

                  <strong>276 kJ mol⁻¹</strong>

                  <small>Intermediate bond</small>

                </div>


                <div>

                  <span>C–I</span>

                  <strong>238 kJ mol⁻¹</strong>

                  <small>Weakest bond</small>

                </div>

              </div>


              <p className="hydrolysis-summary-bond-description">

                These approximate average bond enthalpies
                illustrate why the C–I bond is easier to
                break than the C–Br and C–Cl bonds.

              </p>

            </div>


            {/* ================================
                EXPERIMENTAL ACCURACY
            ================================ */}

            <div className="hydrolysis-summary-card hydrolysis-summary-accuracy-card">

              <h2>Improving Experimental Accuracy</h2>

              <div className="hydrolysis-summary-heading-line" />


              <ul>

                <li>

                  <span className="hydrolysis-summary-check">

                    ✓

                  </span>

                  Maintain the same water bath
                  temperature for all reactions.

                </li>


                <li>

                  <span className="hydrolysis-summary-check">

                    ✓

                  </span>

                  Use equal quantities and comparable
                  concentrations of the reactants.

                </li>


                <li>

                  <span className="hydrolysis-summary-check">

                    ✓

                  </span>

                  Start timing immediately when
                  the solutions are mixed.

                </li>


                <li>

                  <span className="hydrolysis-summary-check">

                    ✓

                  </span>

                  Repeat the experiment and calculate
                  a mean reaction time to improve
                  reliability.

                </li>

              </ul>

            </div>


            {/* ================================
                CONCLUSION
            ================================ */}

            <div className="hydrolysis-summary-card hydrolysis-summary-conclusion-card">

              <h2>Conclusion</h2>

              <div className="hydrolysis-summary-heading-line" />


              <p>

                The rate of hydrolysis depends on
                the strength of the carbon–halogen bond.

                {" "}<strong>1-Iodobutane</strong>{" "}

                reacts fastest, followed by

                {" "}<strong>1-bromobutane</strong>{" "}

                and

                {" "}<strong>1-chlorobutane</strong>.

                The weaker C–I bond is easier to break,
                resulting in faster release of iodide
                ions and earlier formation of the
                yellow silver iodide precipitate.

              </p>

            </div>


            {/* ================================
                ACTION BUTTONS
            ================================ */}

            <div className="hydrolysis-summary-actions">


              {typeof onResult === "function" && (

                <button

                  type="button"

                  className="
                    hydrolysis-summary-button
                    hydrolysis-summary-results-button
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
                    hydrolysis-summary-button
                    hydrolysis-summary-questions-button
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
                    hydrolysis-summary-button
                    hydrolysis-summary-finish-button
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

export default HydrolysisSummary
