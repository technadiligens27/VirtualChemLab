import {
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./HalogenTestSummary.css"

const HalogenTestSummary = ({

  // ==========================================
  // REACTION RESULTS
  // true = Cream precipitate
  // false = No precipitate
  // ==========================================

  testube01Positive = false,
  testube02Positive = false,
  testube03Positive = true,

  testube01Name = "Unknown A",
  testube02Name = "Unknown B",
  testube03Name = "Unknown C",

  colourlessColor = "#FFFFFF",
  cloudyColor = "#F0DDB5",
  precipitateColor = "#D6BD85",

  halogenTestImage = null,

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
  ].map((reaction) => ({

    ...reaction,

    color: reaction.positive
      ? precipitateColor
      : colourlessColor,

    liquidColor: reaction.positive ? cloudyColor : colourlessColor,

    observation: reaction.positive
      ? "Cream precipitate"
      : "No precipitate",

    result: reaction.positive
      ? "Positive"
      : "Negative",

    inference: reaction.positive
      ? "Evidence of bromide ions"
      : "No detected halide precipitate",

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
        halogen-summary-overlay

        ${
          isSummaryOpen
            ? "halogen-summary-overlay-open"
            : "halogen-summary-overlay-closed"
        }
      `}
    >

      <section
        ref={summaryRef}
        className="halogen-summary-container"
      >

        {/* ====================================
            TOP TAB
        ==================================== */}

        <div className="halogen-summary-tab">

          Summary

        </div>

        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button
          type="button"
          className="halogen-summary-side-toggle"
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
          className="halogen-summary-layout"
          inert={!isSummaryOpen}
          onWheel={(event) => event.stopPropagation()}
        >

          {/* ==================================
              LEFT RESULT CARD
          ================================== */}

          <aside className="halogen-summary-result-card">

            <div className="halogen-summary-result-header">

              <span className="halogen-summary-result-icon">

                ◉

              </span>

              <h2>Halogenoalkane Test Results</h2>

            </div>

            {/* ================================
                EXPERIMENT IMAGE / TEST TUBES
            ================================ */}

            <div className="halogen-summary-image-area">

              {halogenTestImage ? (

                <img
                  className="halogen-summary-image"
                  src={halogenTestImage}
                  alt="Results of the halogenoalkane test"
                />

              ) : (

                <div className="halogen-summary-tubes">

                  {reactions.map((reaction) => (

                    <div
                      className="halogen-summary-tube-item"
                      key={reaction.label}
                    >

                      <div className="halogen-summary-test-tube">

                        <div
                          className="halogen-summary-tube-liquid"
                          style={{
                            backgroundColor: reaction.liquidColor,
                          }}
                        >
                          {reaction.positive && (
                            <>
                              <div className="halogen-summary-precipitate-bottom"
                                style={{ backgroundColor: precipitateColor }} />
                              {Array.from({ length: 35 }, (_, index) => (
                                <span key={index}
                                  className="halogen-summary-precipitate-particle"
                                  style={{
                                    backgroundColor: precipitateColor,
                                    left: `${8 + (index * 17) % 80}%`,
                                    bottom: `${8 + (index * 13) % 75}%`,
                                    width: `${2 + index % 3}px`,
                                    height: `${2 + index % 3}px`,
                                  }} />
                              ))}
                            </>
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

            <div className="halogen-summary-label">

              Test for Halogenoalkanes

            </div>

            <p className="halogen-summary-data-note">

              Observations after hydrolysis, acidification and addition of silver nitrate

            </p>

            {/* ================================
                REACTION RESULTS
            ================================ */}

            <div className="halogen-summary-reaction-list">

              {reactions.map((reaction) => (

                <div
                  className="halogen-summary-reaction-row"
                  key={reaction.label}
                >

                  <div
                    className="halogen-summary-color"
                    style={{
                      backgroundColor: reaction.color,
                    }}
                  />

                  <div className="halogen-summary-reaction-info">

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
                    className="halogen-summary-reaction-time"
                    style={{
                      color: reaction.positive
                        ? "#169447"
                        : "#B66A20",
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

            <div className="halogen-summary-order">

              <span>

                Positive bromide result

              </span>

              <strong>

                Colourless → Cream precipitate

              </strong>

              <small>

                Formation of silver bromide (AgBr)

              </small>

            </div>

            {/* ================================
                NEGATIVE RESULT
            ================================ */}

            <div className="halogen-summary-order">

              <span>

                Negative silver nitrate test

              </span>

              <strong>

                Colourless → Colourless

              </strong>

              <small>

                No visible precipitate forms

              </small>

            </div>

            {/* ================================
                CHEMICAL EQUATIONS
            ================================ */}

            <div className="halogen-summary-equation-box">

              <span>

                Hydrolysis of a bromoalkane

              </span>

              <strong>

                RBr + OH⁻ → ROH + Br⁻

              </strong>

            </div>

            <div className="halogen-summary-equation-box">

              <span>

                Formation of silver bromide

              </span>

              <strong>

                Ag⁺(aq) + Br⁻(aq) → AgBr(s)

              </strong>

            </div>

          </aside>

          {/* ==================================
              RIGHT SUMMARY CONTENT
          ================================== */}

          <main className="halogen-summary-content">

            {/* ================================
                AIM
            ================================ */}

            <div className="
              halogen-summary-card
              halogen-summary-aim-card
            ">

              <h2>Our Aim</h2>

              <div className="halogen-summary-heading-line" />

              <p>

                <span className="halogen-summary-check">

                  ✓

                </span>

                Investigate three unknown organic liquids by hydrolysis and the silver nitrate test to identify evidence of halogenoalkanes.

              </p>

            </div>

            {/* ================================
                MIDDLE GRID
            ================================ */}

            <div className="halogen-summary-middle-grid">

              {/* ==============================
                  WHAT WE LEARNED
              ============================== */}

              <div className="
                halogen-summary-card
                halogen-summary-learned-card
              ">

                <h2>What We Learned</h2>

                <div className="halogen-summary-heading-line" />

                <ul>

                  <li>

                    <span className="halogen-summary-check">

                      ✓

                    </span>

                    Aqueous sodium hydroxide provides hydroxide ions to hydrolyse halogenoalkanes.

                  </li>

                  <li>

                    <span className="halogen-summary-check">

                      ✓

                    </span>

                    Ethanol acts as a co-solvent, helping the organic liquid mix with aqueous sodium hydroxide.

                  </li>

                  <li>

                    <span className="halogen-summary-check">

                      ✓

                    </span>

                    Heating in a water bath speeds up hydrolysis, releasing halide ions.

                  </li>

                  <li>

                    <span className="halogen-summary-check">

                      ✓

                    </span>

                    Dilute nitric acid neutralises excess hydroxide ions before silver nitrate is added.

                  </li>

                  <li>

                    <span className="halogen-summary-check">

                      ✓

                    </span>

                    Silver ions react with bromide ions to form an insoluble cream precipitate of silver bromide.

                  </li>

                  <li>

                    <span className="halogen-summary-check">

                      ✓

                    </span>

                    Silver chloride is white, silver bromide is cream and silver iodide is yellow. A negative result means no visible halide precipitate was detected.

                  </li>

                </ul>

              </div>

              {/* ==============================
                  KEY OBSERVATIONS
              ============================== */}

              <div className="
                halogen-summary-card
                halogen-summary-observation-card
              ">

                <h2>Key Observations</h2>

                <div className="halogen-summary-heading-line" />

                <div className="halogen-summary-observation-list">

                  {reactions.map((reaction) => (

                    <div
                      key={reaction.label}
                      style={{
                        borderLeftColor: reaction.positive
                          ? "#16AD52"
                          : colourlessColor,
                      }}
                    >

                      <strong>

                        {reaction.name} — {reaction.result}

                      </strong>

                      <span>

                        {reaction.positive
                          ? "A cream precipitate forms, indicating the presence of bromide ions after hydrolysis."
                          : "No precipitate forms and the liquid remains colourless."
                        }

                      </span>

                    </div>

                  ))}

                  <div>

                    <strong>

                      Initial Colour

                    </strong>

                    <span>

                      The reagents are colourless before precipitation occurs.

                    </span>

                  </div>

                  <div>

                    <strong>

                      Heating and Acidification

                    </strong>

                    <span>

                      The samples are heated with aqueous NaOH and ethanol, cooled and acidified with dilute nitric acid before adding silver nitrate.

                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* ================================
                UNDERSTANDING THE REACTION
            ================================ */}

            <div className="
              halogen-summary-card
              halogen-summary-bond-card
            ">

              <h2>Understanding Hydrolysis and Precipitation</h2>

              <div className="halogen-summary-heading-line" />

              <div className="halogen-summary-bond-grid">

                <div>

                  <span>R–Br</span>

                  <strong>Bromoalkane</strong>

                  <small>Carbon–bromine bond</small>

                </div>

                <div>

                  <span>Br⁻</span>

                  <strong>Bromide Ion</strong>

                  <small>Released by hydrolysis</small>

                </div>

                <div>

                  <span>AgBr</span>

                  <strong>Silver Bromide</strong>

                  <small>Cream precipitate</small>

                </div>

              </div>

              <p className="halogen-summary-bond-description">

                During nucleophilic substitution, hydroxide ions replace bromine in the bromoalkane. The released bromide ions react with silver ions to form insoluble silver bromide. Suspended particles cause cloudiness and may gradually settle.

              </p>

            </div>

            {/* ================================
                EXPERIMENTAL ACCURACY
            ================================ */}

            <div className="
              halogen-summary-card
              halogen-summary-accuracy-card
            ">

              <h2>Improving Experimental Accuracy</h2>

              <div className="halogen-summary-heading-line" />

              <ul>

                <li>

                  <span className="halogen-summary-check">

                    ✓

                  </span>

                  Use equal quantities of the unknown
                  liquids and each reagent.

                </li>

                <li>

                  <span className="halogen-summary-check">

                    ✓

                  </span>

                  Use clean and labelled test tubes
                  to prevent contamination and confusion.

                </li>

                <li>

                  <span className="halogen-summary-check">

                    ✓

                  </span>

                  Mix each test tube thoroughly under
                  comparable experimental conditions.

                </li>

                <li>

                  <span className="halogen-summary-check">

                    ✓

                  </span>

                  Acidify with dilute nitric acid before adding silver nitrate. Observe precipitates against a
                  white background for clearer results.

                </li>

                <li>

                  <span className="halogen-summary-check">

                    ✓

                  </span>

                  Repeat uncertain tests and use additional
                  chemical tests to confirm the identity
                  of the unknown compounds.

                </li>

              </ul>

            </div>

            {/* ================================
                CONCLUSION
            ================================ */}

            <div className="
              halogen-summary-card
              halogen-summary-conclusion-card
            ">

              <h2>Conclusion</h2>

              <div className="halogen-summary-heading-line" />

              <p>

                The halogenoalkane test uses hydrolysis followed by silver nitrate to detect released halide ions.

                {positiveSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {positiveSamples.join(", ")}

                    </strong>

                    {" "}gave a positive result by forming a cream precipitate, consistent with a bromoalkane in this set of unknowns.

                  </>

                )}

                {negativeSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {negativeSamples.join(", ")}

                    </strong>

                    {" "}remained colourless with no visible precipitate under the experimental conditions.

                  </>

                )}

                {" "}Further chemical tests can help
                confirm the identities of the unknown
                organic compounds.

              </p>

            </div>

            {/* ================================
                ACTION BUTTONS
            ================================ */}

            <div className="halogen-summary-actions">

              {typeof onResult === "function" && (

                <button
                  type="button"
                  className="
                    halogen-summary-button
                    halogen-summary-results-button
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
                    halogen-summary-button
                    halogen-summary-questions-button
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
                    halogen-summary-button
                    halogen-summary-finish-button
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

export default HalogenTestSummary