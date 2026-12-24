import {
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./FehlingsTestSummary.css"

const FehlingsTestSummary = ({

  // ==========================================
  // REACTION RESULTS
  // true = Brick-red precipitate
  // false = Remains blue
  // ==========================================

  testube01Positive = false,
  testube02Positive = false,
  testube03Positive = false,
  testube04Positive = true,

  testube01Name = "Unknown A",
  testube02Name = "Unknown B",
  testube03Name = "Unknown C",
  testube04Name = "Aldehyde Control",

  fehlingsColor = "#2878C8",
  precipitateColor = "#B7410E",
  positiveLiquidColor = "#A8C9DF",

  fehlingsImage = null,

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
      label: "A",
      positive: testube01Positive,
    },
    {
      name: testube02Name,
      label: "B",
      positive: testube02Positive,
    },
    {
      name: testube03Name,
      label: "C",
      positive: testube03Positive,
    },
    {
      name: testube04Name,
      label: "D",
      positive: testube04Positive,
      isControl: true,
    },
  ].map((reaction) => ({

    ...reaction,

    color: reaction.positive
      ? precipitateColor
      : fehlingsColor,

    liquidColor: reaction.positive
      ? positiveLiquidColor
      : fehlingsColor,

    observation: reaction.positive
      ? "Brick-red precipitate"
      : "Remains blue",

    result: reaction.positive
      ? "Positive"
      : "Negative",

    inference: reaction.positive
      ? "Evidence of a reducing compound"
      : "No evidence of an aldehyde",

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

      isAnimatingRef.current = false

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
        fehlings-summary-overlay

        ${
          isSummaryOpen
            ? "fehlings-summary-overlay-open"
            : "fehlings-summary-overlay-closed"
        }
      `}
    >

      <section
        ref={summaryRef}
        className="fehlings-summary-container"
      >

        {/* ====================================
            TOP TAB
        ==================================== */}

        <div className="fehlings-summary-tab">

          Summary

        </div>

        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button
          type="button"
          className="fehlings-summary-side-toggle"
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
          className="fehlings-summary-layout"
          inert={!isSummaryOpen}

          onWheel={(event) => {
            event.stopPropagation()
          }}
        >

          {/* ==================================
              LEFT RESULT CARD
          ================================== */}

          <aside className="fehlings-summary-result-card">

            <div className="fehlings-summary-result-header">

              <span className="fehlings-summary-result-icon">

                ◉

              </span>

              <h2>Fehling's Test Results</h2>

            </div>

            {/* ================================
                EXPERIMENT IMAGE / TEST TUBES
            ================================ */}

            <div className="fehlings-summary-image-area">

              {fehlingsImage ? (

                <img
                  className="fehlings-summary-image"
                  src={fehlingsImage}
                  alt="Results of Fehling's test"
                />

              ) : (

                <div className="fehlings-summary-tubes">

                  {reactions.map((reaction) => (

                    <div
                      className="fehlings-summary-tube-item"
                      key={reaction.label}
                    >

                      <div className="fehlings-summary-test-tube">

                        {/* LIQUID */}

                        <div
                          className="fehlings-summary-tube-liquid"
                          style={{
                            backgroundColor: reaction.liquidColor,
                          }}
                        >

                          {/* ======================
                              BRICK-RED PRECIPITATE
                          ====================== */}

                          {reaction.positive && (

                            <>

                              <div
                                className="fehlings-summary-precipitate-bottom"
                                style={{
                                  backgroundColor: precipitateColor,
                                }}
                              />

                              {Array.from(
                                { length: 35 },
                                (_, index) => (

                                  <span
                                    key={index}
                                    className="fehlings-summary-precipitate-particle"
                                    style={{
                                      backgroundColor: precipitateColor,

                                      left: `${8 + ((index * 17) % 84)}%`,

                                      bottom: `${8 + ((index * 13) % 75)}%`,

                                      width: `${2 + (index % 3)}px`,

                                      height: `${2 + (index % 3)}px`,

                                      opacity: 0.6 + (index % 4) * 0.1,
                                    }}
                                  />

                                )
                              )}

                            </>

                          )}

                        </div>

                      </div>

                      <strong>

                        {reaction.label}

                      </strong>

                      <span>

                        {reaction.positive
                          ? "Brick-red"
                          : "Blue"}

                      </span>

                      {reaction.isControl && (

                        <small className="fehlings-summary-control-label">

                          Control

                        </small>

                      )}

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* ================================
                RESULT LABEL
            ================================ */}

            <div className="fehlings-summary-label">

              Test for Aldehydes

            </div>

            <p className="fehlings-summary-data-note">

              Observations after heating with freshly
              prepared Fehling's solution in a warm
              water bath.

            </p>

            {/* ================================
                REACTION RESULTS
            ================================ */}

            <div className="fehlings-summary-reaction-list">

              {reactions.map((reaction) => (

                <div
                  className="fehlings-summary-reaction-row"
                  key={reaction.label}
                >

                  <div
                    className="fehlings-summary-color"
                    style={{
                      backgroundColor: reaction.color,
                    }}
                  />

                  <div className="fehlings-summary-reaction-info">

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
                    className="fehlings-summary-reaction-time"
                    style={{
                      color: reaction.positive
                        ? "#169447"
                        : "#2878C8",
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

            <div className="fehlings-summary-order">

              <span>

                Positive Fehling's test

              </span>

              <strong>

                Blue → Brick-red precipitate

              </strong>

              <small>

                Formation of copper(I) oxide (Cu₂O)

              </small>

            </div>

            {/* ================================
                NEGATIVE RESULT
            ================================ */}

            <div className="fehlings-summary-order">

              <span>

                Negative Fehling's test

              </span>

              <strong>

                Blue → Blue

              </strong>

              <small>

                No brick-red precipitate forms

              </small>

            </div>

            {/* ================================
                CHEMICAL EQUATIONS
            ================================ */}

            <div className="fehlings-summary-equation-box">

              <span>

                Oxidation of an aldehyde

              </span>

              <strong>

                RCHO + 3OH⁻ → RCOO⁻ + 2H₂O + 2e⁻

              </strong>

            </div>

            <div className="fehlings-summary-equation-box">

              <span>

                Reduction of copper(II) ions

              </span>

              <strong>

                2Cu²⁺ + 2OH⁻ + 2e⁻ → Cu₂O + H₂O

              </strong>

            </div>

            <div className="fehlings-summary-equation-box">

              <span>

                Overall ionic equation

              </span>

              <strong>

                RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O + 3H₂O

              </strong>

            </div>

          </aside>

          {/* ==================================
              RIGHT SUMMARY CONTENT
          ================================== */}

          <main className="fehlings-summary-content">

            {/* ================================
                AIM
            ================================ */}

            <div className="
              fehlings-summary-card
              fehlings-summary-aim-card
            ">

              <h2>Our Aim</h2>

              <div className="fehlings-summary-heading-line" />

              <p>

                <span className="fehlings-summary-check">

                  ✓

                </span>

                Investigate three unknown organic liquids
                and a known aldehyde using Fehling's
                solution, and identify positive reactions
                by observing the formation of a brick-red
                precipitate.

              </p>

            </div>

            {/* ================================
                MIDDLE GRID
            ================================ */}

            <div className="fehlings-summary-middle-grid">

              {/* ==============================
                  WHAT WE LEARNED
              ============================== */}

              <div className="
                fehlings-summary-card
                fehlings-summary-learned-card
              ">

                <h2>What We Learned</h2>

                <div className="fehlings-summary-heading-line" />

                <ul>

                  <li>

                    <span className="fehlings-summary-check">

                      ✓

                    </span>

                    Fehling's solution is a blue reagent
                    commonly used to test for aldehydes.

                  </li>

                  <li>

                    <span className="fehlings-summary-check">

                      ✓

                    </span>

                    Fehling's solution is prepared by mixing
                    Fehling's solution A and Fehling's
                    solution B shortly before use.

                  </li>

                  <li>

                    <span className="fehlings-summary-check">

                      ✓

                    </span>

                    Aldehydes contain the terminal
                    carbonyl functional group (–CHO).

                  </li>

                  <li>

                    <span className="fehlings-summary-check">

                      ✓

                    </span>

                    During a positive reaction, blue
                    copper(II) ions are reduced to
                    brick-red copper(I) oxide.

                  </li>

                  <li>

                    <span className="fehlings-summary-check">

                      ✓

                    </span>

                    Aldehydes are oxidised to carboxylate
                    ions under the alkaline conditions
                    of Fehling's test.

                  </li>

                  <li>

                    <span className="fehlings-summary-check">

                      ✓

                    </span>

                    Most simple ketones do not react
                    with Fehling's solution under
                    these conditions.

                  </li>

                  <li>

                    <span className="fehlings-summary-check">

                      ✓

                    </span>

                    Other reducing compounds can also
                    give positive results, so additional
                    tests may be needed.

                  </li>

                </ul>

              </div>

              {/* ==============================
                  KEY OBSERVATIONS
              ============================== */}

              <div className="
                fehlings-summary-card
                fehlings-summary-observation-card
              ">

                <h2>Key Observations</h2>

                <div className="fehlings-summary-heading-line" />

                <div className="fehlings-summary-observation-list">

                  {reactions.map((reaction) => (

                    <div
                      key={reaction.label}
                      style={{
                        borderLeftColor: reaction.positive
                          ? precipitateColor
                          : fehlingsColor,
                      }}
                    >

                      <strong>

                        {reaction.name} — {reaction.result}

                      </strong>

                      <span>

                        {reaction.positive
                          ? "A brick-red copper(I) oxide precipitate forms after heating, indicating a positive reaction."
                          : "The solution remains blue and no brick-red precipitate forms, giving a negative result."
                        }

                      </span>

                    </div>

                  ))}

                  <div>

                    <strong>

                      Initial Colour

                    </strong>

                    <span>

                      Fehling's solution has a deep blue
                      colour because it contains
                      complexed copper(II) ions.

                    </span>

                  </div>

                  <div>

                    <strong>

                      Warm Water Bath

                    </strong>

                    <span>

                      The samples are warmed in a
                      60°C water bath to increase
                      the rate of the reaction.

                    </span>

                  </div>

                  <div>

                    <strong>

                      Positive Control

                    </strong>

                    <span>

                      A known aldehyde is used to
                      demonstrate a positive result
                      and check that the reagent works.

                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* ================================
                UNDERSTANDING THE REACTION
            ================================ */}

            <div className="
              fehlings-summary-card
              fehlings-summary-bond-card
            ">

              <h2>Understanding the Redox Reaction</h2>

              <div className="fehlings-summary-heading-line" />

              <div className="fehlings-summary-bond-grid">

                <div>

                  <span>–CHO</span>

                  <strong>Aldehyde Group</strong>

                  <small>Undergoes oxidation</small>

                </div>

                <div>

                  <span>Cu²⁺</span>

                  <strong>Copper(II) Ions</strong>

                  <small>Blue reagent</small>

                </div>

                <div>

                  <span>Cu₂O</span>

                  <strong>Copper(I) Oxide</strong>

                  <small>Brick-red precipitate</small>

                </div>

              </div>

              <p className="fehlings-summary-bond-description">

                During Fehling's test, the aldehyde
                undergoes oxidation while copper(II)
                ions undergo reduction. The copper(II)
                ions gain electrons and form insoluble
                copper(I) oxide, which appears as a
                brick-red precipitate inside the
                reaction mixture.

              </p>

            </div>

            {/* ================================
                EXPERIMENTAL ACCURACY
            ================================ */}

            <div className="
              fehlings-summary-card
              fehlings-summary-accuracy-card
            ">

              <h2>Improving Experimental Accuracy</h2>

              <div className="fehlings-summary-heading-line" />

              <ul>

                <li>

                  <span className="fehlings-summary-check">

                    ✓

                  </span>

                  Use freshly prepared Fehling's solution
                  for all the chemical tests.

                </li>

                <li>

                  <span className="fehlings-summary-check">

                    ✓

                  </span>

                  Use equal quantities of each organic
                  sample and Fehling's solution.

                </li>

                <li>

                  <span className="fehlings-summary-check">

                    ✓

                  </span>

                  Use clean and labelled test tubes
                  to prevent contamination and confusion.

                </li>

                <li>

                  <span className="fehlings-summary-check">

                    ✓

                  </span>

                  Maintain the same water bath temperature
                  and heating duration for all samples.

                </li>

                <li>

                  <span className="fehlings-summary-check">

                    ✓

                  </span>

                  Use a known aldehyde as a positive
                  control to verify that the reagent
                  is functioning correctly.

                </li>

                <li>

                  <span className="fehlings-summary-check">

                    ✓

                  </span>

                  Observe precipitate formation against
                  a white background for clearer results.

                </li>

              </ul>

            </div>

            {/* ================================
                CONCLUSION
            ================================ */}

            <div className="
              fehlings-summary-card
              fehlings-summary-conclusion-card
            ">

              <h2>Conclusion</h2>

              <div className="fehlings-summary-heading-line" />

              <p>

                Fehling's test helps identify aldehydes
                and distinguish them from many other
                organic compounds.

                {positiveSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {positiveSamples.join(", ")}

                    </strong>

                    {" "}gave a positive result by
                    producing a brick-red copper(I)
                    oxide precipitate.

                  </>

                )}

                {negativeSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {negativeSamples.join(", ")}

                    </strong>

                    {" "}retained the blue colour
                    without producing a brick-red
                    precipitate, giving a negative
                    result under the experimental
                    conditions.

                  </>

                )}

                {" "}Additional chemical tests can help
                confirm the identities of the unknown
                organic compounds.

              </p>

            </div>

            {/* ================================
                ACTION BUTTONS
            ================================ */}

            <div className="fehlings-summary-actions">

              {typeof onResult === "function" && (

                <button
                  type="button"
                  className="
                    fehlings-summary-button
                    fehlings-summary-results-button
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
                    fehlings-summary-button
                    fehlings-summary-questions-button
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
                    fehlings-summary-button
                    fehlings-summary-finish-button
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

export default FehlingsTestSummary