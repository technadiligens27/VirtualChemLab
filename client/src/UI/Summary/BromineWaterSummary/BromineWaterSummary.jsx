import {
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./BromineWaterSummary.css"

const BromineWaterSummary = ({

  // ==========================================
  // REACTION RESULTS
  // true = Decolourised
  // false = Remains orange
  // ==========================================

  testube01Positive = false,
  testube02Positive = true,
  testube03Positive = false,

  testube01Name = "Unknown A",
  testube02Name = "Unknown B",
  testube03Name = "Unknown C",

  bromineColor = "#D9822B",
  colourlessColor = "#FFFFFF",

  bromineWaterImage = null,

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
      ? colourlessColor
      : bromineColor,

    observation: reaction.positive
      ? "Colourless"
      : "Remains orange",

    result: reaction.positive
      ? "Positive"
      : "Negative",

    inference: reaction.positive
      ? "Possible unsaturation"
      : "No evidence of unsaturation",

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
        bromine-summary-overlay

        ${
          isSummaryOpen
            ? "bromine-summary-overlay-open"
            : "bromine-summary-overlay-closed"
        }
      `}
    >

      <section
        ref={summaryRef}
        className="bromine-summary-container"
      >

        {/* ====================================
            TOP TAB
        ==================================== */}

        <div className="bromine-summary-tab">

          Summary

        </div>

        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button
          type="button"
          className="bromine-summary-side-toggle"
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
          className="bromine-summary-layout"
          inert={!isSummaryOpen}
        >

          {/* ==================================
              LEFT RESULT CARD
          ================================== */}

          <aside className="bromine-summary-result-card">

            <div className="bromine-summary-result-header">

              <span className="bromine-summary-result-icon">

                ◉

              </span>

              <h2>Bromine Water Results</h2>

            </div>

            {/* ================================
                EXPERIMENT IMAGE / TEST TUBES
            ================================ */}

            <div className="bromine-summary-image-area">

              {bromineWaterImage ? (

                <img
                  className="bromine-summary-image"
                  src={bromineWaterImage}
                  alt="Results of the bromine water test"
                />

              ) : (

                <div className="bromine-summary-tubes">

                  {reactions.map((reaction) => (

                    <div
                      className="bromine-summary-tube-item"
                      key={reaction.label}
                    >

                      <div className="bromine-summary-test-tube">

                        <div
                          className="bromine-summary-tube-liquid"
                          style={{
                            backgroundColor: reaction.color,
                          }}
                        />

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

            <div className="bromine-summary-label">

              Test for Unsaturation

            </div>

            <p className="bromine-summary-data-note">

              Colour changes after mixing with bromine water

            </p>

            {/* ================================
                REACTION RESULTS
            ================================ */}

            <div className="bromine-summary-reaction-list">

              {reactions.map((reaction) => (

                <div
                  className="bromine-summary-reaction-row"
                  key={reaction.label}
                >

                  <div
                    className="bromine-summary-color"
                    style={{
                      backgroundColor: reaction.color,
                    }}
                  />

                  <div className="bromine-summary-reaction-info">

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
                    className="bromine-summary-reaction-time"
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

            <div className="bromine-summary-order">

              <span>

                Positive bromine water test

              </span>

              <strong>

                Orange → Colourless

              </strong>

              <small>

                Possible presence of a C=C double bond

              </small>

            </div>

            {/* ================================
                NEGATIVE RESULT
            ================================ */}

            <div className="bromine-summary-order">

              <span>

                Negative bromine water test

              </span>

              <strong>

                Orange → Orange

              </strong>

              <small>

                No evidence of an alkene double bond

              </small>

            </div>

            {/* ================================
                CHEMICAL EQUATIONS
            ================================ */}

            <div className="bromine-summary-equation-box">

              <span>

                General addition reaction

              </span>

              <strong>

                Alkene + Bromine → Addition product

              </strong>

            </div>

            <div className="bromine-summary-equation-box">

              <span>

                Simplified reaction using ethene

              </span>

              <strong>

                CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br

              </strong>

            </div>

          </aside>

          {/* ==================================
              RIGHT SUMMARY CONTENT
          ================================== */}

          <main className="bromine-summary-content">

            {/* ================================
                AIM
            ================================ */}

            <div className="
              bromine-summary-card
              bromine-summary-aim-card
            ">

              <h2>Our Aim</h2>

              <div className="bromine-summary-heading-line" />

              <p>

                <span className="bromine-summary-check">

                  ✓

                </span>

                Investigate three unknown organic liquids
                using bromine water and identify possible
                unsaturation by observing changes in colour.

              </p>

            </div>

            {/* ================================
                MIDDLE GRID
            ================================ */}

            <div className="bromine-summary-middle-grid">

              {/* ==============================
                  WHAT WE LEARNED
              ============================== */}

              <div className="
                bromine-summary-card
                bromine-summary-learned-card
              ">

                <h2>What We Learned</h2>

                <div className="bromine-summary-heading-line" />

                <ul>

                  <li>

                    <span className="bromine-summary-check">

                      ✓

                    </span>

                    Bromine water is an orange-coloured
                    reagent commonly used to test for
                    unsaturation in organic compounds.

                  </li>

                  <li>

                    <span className="bromine-summary-check">

                      ✓

                    </span>

                    Alkenes contain at least one
                    carbon–carbon double bond (C=C).

                  </li>

                  <li>

                    <span className="bromine-summary-check">

                      ✓

                    </span>

                    Bromine reacts with the double bond
                    through an electrophilic addition
                    reaction.

                  </li>

                  <li>

                    <span className="bromine-summary-check">

                      ✓

                    </span>

                    The orange colour disappears as
                    bromine is consumed during the reaction.

                  </li>

                  <li>

                    <span className="bromine-summary-check">

                      ✓

                    </span>

                    A negative result occurs when the
                    orange colour remains after mixing.

                  </li>

                  <li>

                    <span className="bromine-summary-check">

                      ✓

                    </span>

                    Other substances, including aldehydes,
                    can also decolourise bromine water,
                    so additional tests may be required.

                  </li>

                </ul>

              </div>

              {/* ==============================
                  KEY OBSERVATIONS
              ============================== */}

              <div className="
                bromine-summary-card
                bromine-summary-observation-card
              ">

                <h2>Key Observations</h2>

                <div className="bromine-summary-heading-line" />

                <div className="bromine-summary-observation-list">

                  {reactions.map((reaction) => (

                    <div
                      key={reaction.label}
                      style={{
                        borderLeftColor: reaction.positive
                          ? "#16AD52"
                          : bromineColor,
                      }}
                    >

                      <strong>

                        {reaction.name} — {reaction.result}

                      </strong>

                      <span>

                        {reaction.positive
                          ? "The orange bromine water becomes colourless, indicating a positive reaction."
                          : "The orange colour remains after mixing, giving a negative result."
                        }

                      </span>

                    </div>

                  ))}

                  <div>

                    <strong>

                      Initial Colour

                    </strong>

                    <span>

                      Bromine water has an orange colour
                      before reacting with the unknown
                      organic liquids.

                    </span>

                  </div>

                  <div>

                    <strong>

                      Thorough Mixing

                    </strong>

                    <span>

                      Each test tube is gently swirled
                      to ensure sufficient contact
                      between the reactants.

                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* ================================
                UNDERSTANDING THE REACTION
            ================================ */}

            <div className="
              bromine-summary-card
              bromine-summary-bond-card
            ">

              <h2>Understanding the Addition Reaction</h2>

              <div className="bromine-summary-heading-line" />

              <div className="bromine-summary-bond-grid">

                <div>

                  <span>C=C</span>

                  <strong>Double Bond</strong>

                  <small>Unsaturated compound</small>

                </div>

                <div>

                  <span>Br₂</span>

                  <strong>Bromine</strong>

                  <small>Orange reagent</small>

                </div>

                <div>

                  <span>C–C</span>

                  <strong>Addition Product</strong>

                  <small>Double bond consumed</small>

                </div>

              </div>

              <p className="bromine-summary-bond-description">

                The electron-rich double bond reacts with
                bromine through electrophilic addition.
                As bromine is consumed, its orange colour
                disappears. In aqueous bromine, water can
                also participate in forming the addition product.

              </p>

            </div>

            {/* ================================
                EXPERIMENTAL ACCURACY
            ================================ */}

            <div className="
              bromine-summary-card
              bromine-summary-accuracy-card
            ">

              <h2>Improving Experimental Accuracy</h2>

              <div className="bromine-summary-heading-line" />

              <ul>

                <li>

                  <span className="bromine-summary-check">

                    ✓

                  </span>

                  Use equal quantities of the unknown
                  liquids and bromine water.

                </li>

                <li>

                  <span className="bromine-summary-check">

                    ✓

                  </span>

                  Use clean and labelled test tubes
                  to prevent contamination and confusion.

                </li>

                <li>

                  <span className="bromine-summary-check">

                    ✓

                  </span>

                  Mix each test tube thoroughly under
                  comparable experimental conditions.

                </li>

                <li>

                  <span className="bromine-summary-check">

                    ✓

                  </span>

                  Observe colour changes against a
                  white background for clearer results.

                </li>

                <li>

                  <span className="bromine-summary-check">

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
              bromine-summary-card
              bromine-summary-conclusion-card
            ">

              <h2>Conclusion</h2>

              <div className="bromine-summary-heading-line" />

              <p>

                The bromine water test helps distinguish
                organic liquids according to their
                chemical reactivity.

                {positiveSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {positiveSamples.join(", ")}

                    </strong>

                    {" "}gave a positive result by
                    decolourising bromine water, suggesting
                    possible unsaturation.

                  </>

                )}

                {negativeSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {negativeSamples.join(", ")}

                    </strong>

                    {" "}retained the orange colour,
                    giving a negative result under
                    the experimental conditions.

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

            <div className="bromine-summary-actions">

              {typeof onResult === "function" && (

                <button
                  type="button"
                  className="
                    bromine-summary-button
                    bromine-summary-results-button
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
                    bromine-summary-button
                    bromine-summary-questions-button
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
                    bromine-summary-button
                    bromine-summary-finish-button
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

export default BromineWaterSummary