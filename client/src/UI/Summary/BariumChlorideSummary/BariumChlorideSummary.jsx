import {
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./BariumChlorideSummary.css"

const BariumChlorideSummary = ({

  // ==========================================
  // REACTION RESULTS
  // true = White precipitate
  // false = No precipitate
  // ==========================================

  testube01Positive = false,
  testube02Positive = true,
  testube03Positive = false,

  testube01Name = "Unknown X",
  testube02Name = "Unknown Y",
  testube03Name = "Unknown Z",

  precipitateColor = "#F5F5F5",
  colourlessColor = "#FFFFFF",

  bariumChlorideImage = null,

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
      name: testube01Name,
      label: "X",
      positive: testube01Positive,
    },
    {
      name: testube02Name,
      label: "Y",
      positive: testube02Positive,
    },
    {
      name: testube03Name,
      label: "Z",
      positive: testube03Positive,
    },
  ].map((reaction) => ({

    ...reaction,

    color: reaction.positive
      ? precipitateColor
      : colourlessColor,

    observation: reaction.positive
      ? "White precipitate"
      : "No precipitate",

    result: reaction.positive
      ? "Positive"
      : "Negative",

    inference: reaction.positive
      ? "Sulfate ions present"
      : "No sulfate ions detected",

  }))

  const positiveSamples = reactions
    .filter((reaction) => reaction.positive)
    .map((reaction) => reaction.name)

  const negativeSamples = reactions
    .filter((reaction) => !reaction.positive)
    .map((reaction) => reaction.name)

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
        barium-chloride-summary-overlay

        ${
          isSummaryOpen
            ? "barium-chloride-summary-overlay-open"
            : "barium-chloride-summary-overlay-closed"
        }
      `}
    >

      <section
        ref={summaryRef}
        className="barium-chloride-summary-container"
      >

        {/* ====================================
            TOP TAB
        ==================================== */}

        <div className="barium-chloride-summary-tab">

          Summary

        </div>

        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button
          type="button"
          className="barium-chloride-summary-side-toggle"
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
          className="barium-chloride-summary-layout"
          inert={!isSummaryOpen}
        >

          {/* ==================================
              LEFT RESULT CARD
          ================================== */}

          <aside className="barium-chloride-summary-result-card">

            <div className="barium-chloride-summary-result-header">

              <span className="barium-chloride-summary-result-icon">

                ◉

              </span>

              <h2>Barium Chloride Results</h2>

            </div>

            {/* ================================
                EXPERIMENT IMAGE / TEST TUBES
            ================================ */}

            <div className="barium-chloride-summary-image-area">

              {bariumChlorideImage ? (

                <img
                  className="barium-chloride-summary-image"
                  src={bariumChlorideImage}
                  alt="Results of the barium chloride test"
                />

              ) : (

                <div className="barium-chloride-summary-tubes">

                  {reactions.map((reaction) => (

                    <div
                      className="barium-chloride-summary-tube-item"
                      key={reaction.label}
                    >

                      <div className="barium-chloride-summary-test-tube">

                        <div
                          className={`barium-chloride-summary-tube-liquid ${reaction.positive ? "barium-chloride-summary-tube-liquid-positive" : ""}`}
                          style={{
                            backgroundColor: reaction.color,
                          }}
                        >
                          {reaction.positive && (
                            <div className="barium-chloride-summary-precipitate" />
                          )}
                        </div>

                      </div>

                      <strong>

                        {reaction.label}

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

            <div className="barium-chloride-summary-label">

              Test for Sulfate Ions

            </div>

            <p className="barium-chloride-summary-data-note">

              Observations after acidification and adding barium chloride

            </p>

            {/* ================================
                REACTION RESULTS
            ================================ */}

            <div className="barium-chloride-summary-reaction-list">

              {reactions.map((reaction) => (

                <div
                  className="barium-chloride-summary-reaction-row"
                  key={reaction.label}
                >

                  <div
                    className="barium-chloride-summary-color"
                    style={{
                      backgroundColor: reaction.color,
                    }}
                  />

                  <div className="barium-chloride-summary-reaction-info">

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
                    className="barium-chloride-summary-reaction-time"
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

            <div className="barium-chloride-summary-order">

              <span>

                Positive sulfate test

              </span>

              <strong>

                White precipitate forms

              </strong>

              <small>

                Presence of sulfate ions (SO₄²⁻)

              </small>

            </div>

            {/* ================================
                NEGATIVE RESULT
            ================================ */}

            <div className="barium-chloride-summary-order">

              <span>

                Negative sulfate test

              </span>

              <strong>

                Solution remains clear

              </strong>

              <small>

                No sulfate ions detected

              </small>

            </div>

            {/* ================================
                CHEMICAL EQUATIONS
            ================================ */}

            <div className="barium-chloride-summary-equation-box">

              <span>

                Ionic precipitation equation

              </span>

              <strong>

                Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)

              </strong>

            </div>

            <div className="barium-chloride-summary-equation-box">

              <span>

                Removal of carbonate ions

              </span>

              <strong>

                CO₃²⁻ + 2H⁺ → CO₂ + H₂O

              </strong>

            </div>

          </aside>

          {/* ==================================
              RIGHT SUMMARY CONTENT
          ================================== */}

          <main className="barium-chloride-summary-content">

            {/* ================================
                AIM
            ================================ */}

            <div className="
              barium-chloride-summary-card
              barium-chloride-summary-aim-card
            ">

              <h2>Our Aim</h2>

              <div className="barium-chloride-summary-heading-line" />

              <p>

                <span className="barium-chloride-summary-check">

                  ✓

                </span>

                Investigate three unknown inorganic solutions using dilute hydrochloric acid and barium chloride to identify sulfate ions through precipitate formation.

              </p>

            </div>

            {/* ================================
                MIDDLE GRID
            ================================ */}

            <div className="barium-chloride-summary-middle-grid">

              {/* ==============================
                  WHAT WE LEARNED
              ============================== */}

              <div className="
                barium-chloride-summary-card
                barium-chloride-summary-learned-card
              ">

                <h2>What We Learned</h2>

                <div className="barium-chloride-summary-heading-line" />

                <ul>

                  <li>

                    <span className="barium-chloride-summary-check">

                      ✓

                    </span>

                    Barium chloride solution is a colourless reagent used to test for sulfate ions.

                  </li>

                  <li>

                    <span className="barium-chloride-summary-check">

                      ✓

                    </span>

                    Dilute hydrochloric acid removes interfering carbonate ions.

                  </li>

                  <li>

                    <span className="barium-chloride-summary-check">

                      ✓

                    </span>

                    Carbonate ions react with dilute acid to release carbon dioxide gas.

                  </li>

                  <li>

                    <span className="barium-chloride-summary-check">

                      ✓

                    </span>

                    Barium ions react with sulfate ions to form insoluble barium sulfate.

                  </li>

                  <li>

                    <span className="barium-chloride-summary-check">

                      ✓

                    </span>

                    A white precipitate indicates a positive sulfate test.

                  </li>

                  <li>

                    <span className="barium-chloride-summary-check">

                      ✓

                    </span>

                    A clear solution without precipitate indicates a negative result under these conditions.

                  </li>

                </ul>

              </div>

              {/* ==============================
                  KEY OBSERVATIONS
              ============================== */}

              <div className="
                barium-chloride-summary-card
                barium-chloride-summary-observation-card
              ">

                <h2>Key Observations</h2>

                <div className="barium-chloride-summary-heading-line" />

                <div className="barium-chloride-summary-observation-list">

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

                        {reaction.positive
                          ? "A white barium sulfate precipitate forms, indicating sulfate ions."
                          : "The solution remains clear without precipitate, giving a negative result."
                        }

                      </span>

                    </div>

                  ))}

                  <div>

                    <strong>

                      Acidification

                    </strong>

                    <span>

                      Unknown Z produced carbon dioxide bubbles when dilute hydrochloric acid was added.

                    </span>

                  </div>

                  <div>

                    <strong>

                      Precipitate Formation

                    </strong>

                    <span>

                      The white precipitate may initially appear as cloudiness before particles settle.

                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* ================================
                UNDERSTANDING THE REACTION
            ================================ */}

            <div className="
              barium-chloride-summary-card
              barium-chloride-summary-bond-card
            ">

              <h2>Understanding the Precipitation Reaction</h2>

              <div className="barium-chloride-summary-heading-line" />

              <div className="barium-chloride-summary-bond-grid">

                <div>

                  <span>Ba²⁺</span>

                  <strong>Barium Ions</strong>

                  <small>From barium chloride</small>

                </div>

                <div>

                  <span>SO₄²⁻</span>

                  <strong>Sulfate Ions</strong>

                  <small>From the unknown solution</small>

                </div>

                <div>

                  <span>BaSO₄</span>

                  <strong>Barium Sulfate</strong>

                  <small>Insoluble white solid</small>

                </div>

              </div>

              <p className="barium-chloride-summary-bond-description">

                Barium ions combine with sulfate ions to form insoluble barium sulfate. The suspended solid particles make the solution cloudy and may settle at the bottom of the test tube.

              </p>

            </div>

            {/* ================================
                EXPERIMENTAL ACCURACY
            ================================ */}

            <div className="
              barium-chloride-summary-card
              barium-chloride-summary-accuracy-card
            ">

              <h2>Improving Experimental Accuracy</h2>

              <div className="barium-chloride-summary-heading-line" />

              <ul>

                <li>

                  <span className="barium-chloride-summary-check">

                    ✓

                  </span>

                  Use equal volumes of the unknown solutions and comparable quantities of barium chloride.

                </li>

                <li>

                  <span className="barium-chloride-summary-check">

                    ✓

                  </span>

                  Use clean and labelled test tubes
                  to prevent contamination and confusion.

                </li>

                <li>

                  <span className="barium-chloride-summary-check">

                    ✓

                  </span>

                  Add sufficient dilute hydrochloric acid to remove carbonate ions before testing.

                </li>

                <li>

                  <span className="barium-chloride-summary-check">

                    ✓

                  </span>

                  Observe white precipitate formation against a dark background.

                </li>

                <li>

                  <span className="barium-chloride-summary-check">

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
              barium-chloride-summary-card
              barium-chloride-summary-conclusion-card
            ">

              <h2>Conclusion</h2>

              <div className="barium-chloride-summary-heading-line" />

              <p>

                The barium chloride test identifies sulfate ions in inorganic solutions.

                {positiveSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {positiveSamples.join(", ")}

                    </strong>

                    {" "}gave a positive result by forming a white barium sulfate precipitate.

                  </>

                )}

                {negativeSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {negativeSamples.join(", ")}

                    </strong>

                    {" "}remained without precipitate, giving a negative result under the experimental conditions.

                  </>

                )}

                {" "}Further chemical tests can help
                confirm the identities of the unknown
                inorganic substances.

              </p>

            </div>

            {/* ================================
                ACTION BUTTONS
            ================================ */}

            <div className="barium-chloride-summary-actions">

              {typeof onResult === "function" && (

                <button
                  type="button"
                  className="
                    barium-chloride-summary-button
                    barium-chloride-summary-results-button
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
                    barium-chloride-summary-button
                    barium-chloride-summary-questions-button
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
                    barium-chloride-summary-button
                    barium-chloride-summary-finish-button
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

export default BariumChlorideSummary