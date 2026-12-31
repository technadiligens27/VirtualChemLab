import {
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./CarbonateIonSummary.css"

const CarbonateIonSummary = ({

  testube03Name = "Unknown Z",
  testube04Name = "Limewater",
  carbonatePositive = true,
  milkyColor = "#F5F5F5",
  colourlessColor = "#FFFFFF",
  carbonateIonImage = null,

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

  // ==========================================
  // REACTION DATA
  // ==========================================

  const reactions = [
    {
      name: testube03Name,
      label: "03",
      positive: carbonatePositive,
      cloudy: false,
      color: colourlessColor,
      observation: carbonatePositive ? "Effervescence" : "No effervescence",
      result: carbonatePositive ? "Gas evolved" : "No gas",
      inference: carbonatePositive ? "Gas released after adding acid" : "No visible gas production",
    },
    {
      name: testube04Name,
      label: "04",
      positive: carbonatePositive,
      cloudy: carbonatePositive,
      color: carbonatePositive ? milkyColor : colourlessColor,
      observation: carbonatePositive ? "Milky white" : "Remains clear",
      result: carbonatePositive ? "Positive" : "Negative",
      inference: carbonatePositive ? "Carbon dioxide confirmed" : "Carbon dioxide not detected",
    },
  ]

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
        carbonate-ion-summary-overlay

        ${
          isSummaryOpen
            ? "carbonate-ion-summary-overlay-open"
            : "carbonate-ion-summary-overlay-closed"
        }
      `}
    >

      <section
        ref={summaryRef}
        className="carbonate-ion-summary-container"
      >

        {/* ====================================
            TOP TAB
        ==================================== */}

        <div className="carbonate-ion-summary-tab">

          Summary

        </div>

        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button
          type="button"
          className="carbonate-ion-summary-side-toggle"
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
          className="carbonate-ion-summary-layout"
          inert={!isSummaryOpen}
        >

          {/* ==================================
              LEFT RESULT CARD
          ================================== */}

          <aside className="carbonate-ion-summary-result-card">

            <div className="carbonate-ion-summary-result-header">

              <span className="carbonate-ion-summary-result-icon">

                ◉

              </span>

              <h2>Carbonate Ion Results</h2>

            </div>

            {/* ================================
                EXPERIMENT IMAGE / TEST TUBES
            ================================ */}

            <div className="carbonate-ion-summary-image-area">

              {carbonateIonImage ? (

                <img
                  className="carbonate-ion-summary-image"
                  src={carbonateIonImage}
                  alt="Results of the carbonate ion test"
                />

              ) : (

                <div className="carbonate-ion-summary-tubes">

                  {reactions.map((reaction) => (

                    <div
                      className="carbonate-ion-summary-tube-item"
                      key={reaction.label}
                    >

                      <div className="carbonate-ion-summary-test-tube">

                        <div
                          className={`carbonate-ion-summary-tube-liquid ${reaction.cloudy ? "carbonate-ion-summary-tube-liquid-positive" : ""}`}
                          style={{
                            backgroundColor: reaction.color,
                          }}
                        >
                        </div>

                      </div>

                      <strong>

                        {reaction.label} — {reaction.name}

                      </strong>

                      <span>

                        {reaction.observation}

                      </span>

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* ================================
                RESULT LABEL
            ================================ */}

            <div className="carbonate-ion-summary-label">

              Test for Carbonate Ions

            </div>

            <p className="carbonate-ion-summary-data-note">

              Observations during acidification and the limewater test

            </p>

            {/* ================================
                REACTION RESULTS
            ================================ */}

            <div className="carbonate-ion-summary-reaction-list">

              {reactions.map((reaction) => (

                <div
                  className="carbonate-ion-summary-reaction-row"
                  key={reaction.label}
                >

                  <div
                    className="carbonate-ion-summary-color"
                    style={{
                      backgroundColor: reaction.color,
                    }}
                  />

                  <div className="carbonate-ion-summary-reaction-info">

                    <strong>

                      {reaction.name}

                    </strong>

                    <span>

                      {reaction.observation}

                    </span>

                    <small>

                      {reaction.inference}

                    </small>

                  </div>

                  <strong
                    className="carbonate-ion-summary-reaction-time"
                    style={{
                      color: reaction.positive
                        ? "#169447"
                        : "#687084",
                    }}
                  >

                    {reaction.result}

                  </strong>

                </div>

              ))}

            </div>

            {/* ================================
                POSITIVE RESULT
            ================================ */}

            <div className="carbonate-ion-summary-order">

              <span>

                Positive carbonate test

              </span>

              <strong>

                Limewater turns milky

              </strong>

              <small>

                Presence of carbonate ions (CO₃²⁻)

              </small>

            </div>

            {/* ================================
                NEGATIVE RESULT
            ================================ */}

            <div className="carbonate-ion-summary-order">

              <span>

                Negative carbonate test

              </span>

              <strong>

                Limewater remains clear

              </strong>

              <small>

                No carbonate ions detected under these conditions

              </small>

            </div>

            {/* ================================
                CHEMICAL EQUATIONS
            ================================ */}

            <div className="carbonate-ion-summary-equation-box">

              <span>

                Carbon dioxide confirmation

              </span>

              <strong>

                CO₂(g) + Ca(OH)₂(aq) → CaCO₃(s) + H₂O(l)

              </strong>

            </div>

            <div className="carbonate-ion-summary-equation-box">

              <span>

                Reaction with dilute acid

              </span>

              <strong>

                CO₃²⁻(aq) + 2H⁺(aq) → CO₂(g) + H₂O(l)

              </strong>

            </div>

          </aside>

          {/* ==================================
              RIGHT SUMMARY CONTENT
          ================================== */}

          <main className="carbonate-ion-summary-content">

            {/* ================================
                AIM
            ================================ */}

            <div className="
              carbonate-ion-summary-card
              carbonate-ion-summary-aim-card
            ">

              <h2>Our Aim</h2>

              <div className="carbonate-ion-summary-heading-line" />

              <p>

                <span className="carbonate-ion-summary-check">

                  ✓

                </span>

                Test a fresh sample of Unknown Z with dilute hydrochloric acid and confirm the gas produced using limewater to identify carbonate ions.

              </p>

            </div>

            {/* ================================
                MIDDLE GRID
            ================================ */}

            <div className="carbonate-ion-summary-middle-grid">

              {/* ==============================
                  WHAT WE LEARNED
              ============================== */}

              <div className="
                carbonate-ion-summary-card
                carbonate-ion-summary-learned-card
              ">

                <h2>What We Learned</h2>

                <div className="carbonate-ion-summary-heading-line" />

                <ul>

                  <li>

                    <span className="carbonate-ion-summary-check">

                      ✓

                    </span>

                    Dilute hydrochloric acid is used to test for carbonate ions.

                  </li>

                  <li>

                    <span className="carbonate-ion-summary-check">

                      ✓

                    </span>

                    Effervescence occurs when a gas is released from the reaction mixture.

                  </li>

                  <li>

                    <span className="carbonate-ion-summary-check">

                      ✓

                    </span>

                    Carbonate ions react with dilute acid to release carbon dioxide gas.

                  </li>

                  <li>

                    <span className="carbonate-ion-summary-check">

                      ✓

                    </span>

                    Carbon dioxide passes through a delivery tube into clear limewater.

                  </li>

                  <li>

                    <span className="carbonate-ion-summary-check">

                      ✓

                    </span>

                    Limewater turns milky as insoluble calcium carbonate forms.

                  </li>

                  <li>

                    <span className="carbonate-ion-summary-check">

                      ✓

                    </span>

                    The gas is colourless, so its movement inside the delivery tube is not visible.

                  </li>

                </ul>

              </div>

              {/* ==============================
                  KEY OBSERVATIONS
              ============================== */}

              <div className="
                carbonate-ion-summary-card
                carbonate-ion-summary-observation-card
              ">

                <h2>Key Observations</h2>

                <div className="carbonate-ion-summary-heading-line" />

                <div className="carbonate-ion-summary-observation-list">

                  {reactions.map((reaction) => (

                    <div
                      key={reaction.label}
                      style={{
                        borderLeftColor: reaction.positive
                          ? "#16AD52"
                          : "#a88cff",
                      }}
                    >

                      <strong>

                        {reaction.name} — {reaction.result}

                      </strong>

                      <span>

                        {reaction.label === "03"
                          ? (carbonatePositive ? "Gas bubbles rise through the liquid, which remains clear and colourless." : "No visible gas bubbles are produced.")
                          : (carbonatePositive ? "Gas enters the limewater and forms a milky white suspension of calcium carbonate." : "The limewater remains clear.")
                        }

                      </span>

                    </div>

                  ))}

                  <div>

                    <strong>

                      Acidification

                    </strong>

                    <span>

                      Dilute hydrochloric acid was added to a fresh sample of the unknown solution.

                    </span>

                  </div>

                  <div>

                    <strong>

                      Limewater Reaction

                    </strong>

                    <span>

                      Fine suspended calcium carbonate particles cause the milky appearance.

                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* ================================
                UNDERSTANDING THE REACTION
            ================================ */}

            <div className="
              carbonate-ion-summary-card
              carbonate-ion-summary-bond-card
            ">

              <h2>Understanding the Carbonate Test</h2>

              <div className="carbonate-ion-summary-heading-line" />

              <div className="carbonate-ion-summary-bond-grid">

                <div>

                  <span>CO₃²⁻</span>

                  <strong>Carbonate Ions</strong>

                  <small>From Unknown Z</small>

                </div>

                <div>

                  <span>CO₂</span>

                  <strong>Carbon Dioxide</strong>

                  <small>Gas released by acid</small>

                </div>

                <div>

                  <span>CaCO₃</span>

                  <strong>Calcium Carbonate</strong>

                  <small>Insoluble white solid</small>

                </div>

              </div>

              <p className="carbonate-ion-summary-bond-description">

                Carbonate ions react with hydrogen ions to release carbon dioxide. The gas reacts with calcium hydroxide in limewater, forming insoluble calcium carbonate and water. The suspended solid makes the limewater milky.

              </p>

            </div>

            {/* ================================
                EXPERIMENTAL ACCURACY
            ================================ */}

            <div className="
              carbonate-ion-summary-card
              carbonate-ion-summary-accuracy-card
            ">

              <h2>Improving Experimental Accuracy</h2>

              <div className="carbonate-ion-summary-heading-line" />

              <ul>

                <li>

                  <span className="carbonate-ion-summary-check">

                    ✓

                  </span>

                  Use a fresh sample of Unknown Z and freshly prepared, clear limewater.

                </li>

                <li>

                  <span className="carbonate-ion-summary-check">

                    ✓

                  </span>

                  Use clean and labelled test tubes
                  to prevent contamination and confusion.

                </li>

                <li>

                  <span className="carbonate-ion-summary-check">

                    ✓

                  </span>

                  Fit the bung promptly and keep the delivery tube outlet below the limewater surface without blocking the gas outlet.

                </li>

                <li>

                  <span className="carbonate-ion-summary-check">

                    ✓

                  </span>

                  Observe the limewater against a dark background and stop passing gas once it turns milky.

                </li>

                <li>

                  <span className="carbonate-ion-summary-check">

                    ✓

                  </span>

                  Repeat uncertain tests and use additional
                  chemical tests to confirm the identity
                  of the unknown substances.

                </li>

              </ul>

            </div>

            {/* ================================
                CONCLUSION
            ================================ */}

            <div className="
              carbonate-ion-summary-card
              carbonate-ion-summary-conclusion-card
            ">

              <h2>Conclusion</h2>

              <div className="carbonate-ion-summary-heading-line" />

              <p>

                {carbonatePositive ? (
                  <>
                    <strong>{testube03Name}</strong> produced gas when dilute hydrochloric acid was added.
                    The gas turned limewater milky, confirming carbon dioxide and the presence of carbonate ions
                    in this sample.
                  </>
                ) : (
                  <>No positive carbonate result was observed under the experimental conditions.</>
                )}

              </p>

            </div>

            {/* ================================
                ACTION BUTTONS
            ================================ */}

            <div className="carbonate-ion-summary-actions">

              {typeof onResult === "function" && (

                <button
                  type="button"
                  className="
                    carbonate-ion-summary-button
                    carbonate-ion-summary-results-button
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
                    carbonate-ion-summary-button
                    carbonate-ion-summary-questions-button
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
                    carbonate-ion-summary-button
                    carbonate-ion-summary-finish-button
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

export default CarbonateIonSummary