import {
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./ChlorineWaterSummary.css"

const ChlorineWaterSummary = ({

  // ==========================================
  // REACTION RESULTS
  // true = Orange upper layer
  // false = No orange upper layer
  // ==========================================

  testube01Positive = true,
  testube02Positive = false,
  testube03Positive = false,

  testube01Name = "Unknown X",
  testube02Name = "Unknown Y",
  testube03Name = "Unknown Z",

  bromineColor = "#E88A20",
  aqueousPositiveColor = "#F8F6D8",
  aqueousNegativeColor = "#D4E56A",
  layerSplit = 0.75,
  colourlessColor = "#FFFFFF",

  chlorineWaterImage = null,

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

    color: reaction.positive ? bromineColor : colourlessColor,
    bottomColor: reaction.positive ? aqueousPositiveColor : aqueousNegativeColor,

    observation: reaction.positive
      ? "Orange upper layer"
      : "No orange upper layer",

    result: reaction.positive
      ? "Positive"
      : "Negative",

    inference: reaction.positive
      ? "Bromide ions detected"
      : "No evidence of bromide ions",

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
        chlorine-summary-overlay

        ${
          isSummaryOpen
            ? "chlorine-summary-overlay-open"
            : "chlorine-summary-overlay-closed"
        }
      `}
    >

      <section
        ref={summaryRef}
        className="chlorine-summary-container"
      >

        {/* ====================================
            TOP TAB
        ==================================== */}

        <div className="chlorine-summary-tab">

          Summary

        </div>

        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button
          type="button"
          className="chlorine-summary-side-toggle"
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
          className="chlorine-summary-layout"
          inert={!isSummaryOpen}
        >

          {/* ==================================
              LEFT RESULT CARD
          ================================== */}

          <aside className="chlorine-summary-result-card">

            <div className="chlorine-summary-result-header">

              <span className="chlorine-summary-result-icon">

                ◉

              </span>

              <h2>Chlorine Water Results</h2>

            </div>

            {/* ================================
                EXPERIMENT IMAGE / TEST TUBES
            ================================ */}

            <div className="chlorine-summary-image-area">

              {chlorineWaterImage ? (

                <img
                  className="chlorine-summary-image"
                  src={chlorineWaterImage}
                  alt="Results of the chlorine water and cyclohexane test"
                />

              ) : (

                <div className="chlorine-summary-tubes">

                  {reactions.map((reaction) => (

                    <div
                      className="chlorine-summary-tube-item"
                      key={reaction.label}
                    >

                      <div className="chlorine-summary-test-tube">

                        <div
                          className="chlorine-summary-tube-liquid"
                          style={{
                            backgroundColor: reaction.bottomColor,
                            "--upper-color": reaction.color,
                            "--upper-height": `${(1 - Math.max(0, Math.min(1, layerSplit))) * 100}%`,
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

            <div className="chlorine-summary-label">

              Test for Bromide Ions

            </div>

            <p className="chlorine-summary-data-note">

              Upper layer: cyclohexane · Lower layer: aqueous solution. Colours are illustrative and may vary with residual chlorine.

            </p>

            {/* ================================
                REACTION RESULTS
            ================================ */}

            <div className="chlorine-summary-reaction-list">

              {reactions.map((reaction) => (

                <div
                  className="chlorine-summary-reaction-row"
                  key={reaction.label}
                >

                  <div
                    className="chlorine-summary-color"
                    style={{
                      backgroundColor: reaction.color,
                    }}
                  />

                  <div className="chlorine-summary-reaction-info">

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
                    className="chlorine-summary-reaction-time"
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

            <div className="chlorine-summary-order">

              <span>

                Positive chlorine water test

              </span>

              <strong>

                Orange upper layer

              </strong>

              <small>

                Evidence of bromide ions (Br⁻)

              </small>

            </div>

            {/* ================================
                NEGATIVE RESULT
            ================================ */}

            <div className="chlorine-summary-order">

              <span>

                Negative chlorine water test

              </span>

              <strong>

                No orange upper layer

              </strong>

              <small>

                No evidence of bromide ions

              </small>

            </div>

            {/* ================================
                CHEMICAL EQUATIONS
            ================================ */}

            <div className="chlorine-summary-equation-box">

              <span>

                Halogen displacement reaction

              </span>

              <strong>

                Cl₂(aq) + 2Br⁻(aq) → Br₂(aq) + 2Cl⁻(aq)

              </strong>

            </div>

            <div className="chlorine-summary-equation-box">

              <span>

                Extraction into cyclohexane

              </span>

              <strong>

                Br₂(aq) ⇌ Br₂(organic)

              </strong>

            </div>

          </aside>

          {/* ==================================
              RIGHT SUMMARY CONTENT
          ================================== */}

          <main className="chlorine-summary-content">

            {/* ================================
                AIM
            ================================ */}

            <div className="
              chlorine-summary-card
              chlorine-summary-aim-card
            ">

              <h2>Our Aim</h2>

              <div className="chlorine-summary-heading-line" />

              <p>

                <span className="chlorine-summary-check">

                  ✓

                </span>

                Investigate three unknown inorganic solutions using chlorine water and cyclohexane to identify bromide ions through a halogen displacement reaction.

              </p>

            </div>

            {/* ================================
                MIDDLE GRID
            ================================ */}

            <div className="chlorine-summary-middle-grid">

              {/* ==============================
                  WHAT WE LEARNED
              ============================== */}

              <div className="
                chlorine-summary-card
                chlorine-summary-learned-card
              ">

                <h2>What We Learned</h2>

                <div className="chlorine-summary-heading-line" />

                <ul>

                  <li>

                    <span className="chlorine-summary-check">

                      ✓

                    </span>

                    Chlorine water is usually pale yellow-green and contains dissolved chlorine.

                  </li>

                  <li>

                    <span className="chlorine-summary-check">

                      ✓

                    </span>

                    Chlorine is more reactive than bromine and can displace bromide ions.

                  </li>

                  <li>

                    <span className="chlorine-summary-check">

                      ✓

                    </span>

                    Bromide ions are oxidised to bromine while chlorine is reduced to chloride ions.

                  </li>

                  <li>

                    <span className="chlorine-summary-check">

                      ✓

                    </span>

                    Bromine dissolves in cyclohexane, producing an orange organic layer.

                  </li>

                  <li>

                    <span className="chlorine-summary-check">

                      ✓

                    </span>

                    Cyclohexane is immiscible with water and less dense, so it forms the upper layer.

                  </li>

                  <li>

                    <span className="chlorine-summary-check">

                      ✓

                    </span>

                    The silver nitrate and ammonia tests provide supporting evidence for bromide ions.

                  </li>

                </ul>

              </div>

              {/* ==============================
                  KEY OBSERVATIONS
              ============================== */}

              <div className="
                chlorine-summary-card
                chlorine-summary-observation-card
              ">

                <h2>Key Observations</h2>

                <div className="chlorine-summary-heading-line" />

                <div className="chlorine-summary-observation-list">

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
                          ? "An orange upper cyclohexane layer forms, indicating the presence of bromide ions."
                          : "No orange upper layer forms, giving a negative bromide test under these conditions."
                        }

                      </span>

                    </div>

                  ))}

                  <div>

                    <strong>

                      Initial Colour

                    </strong>

                    <span>

                      Chlorine water is pale yellow-green. Cyclohexane is initially colourless.

                    </span>

                  </div>

                  <div>
                    <strong>Possible Effervescence</strong>
                    <span>Carbonate-containing samples may release carbon dioxide when chlorine water is added.</span>
                  </div>

                  <div>

                    <strong>

                      Thorough Mixing

                    </strong>

                    <span>

                      Gentle swirling increases contact between the liquids. The mixtures are then allowed to settle into two layers.

                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* ================================
                UNDERSTANDING THE REACTION
            ================================ */}

            <div className="
              chlorine-summary-card
              chlorine-summary-bond-card
            ">

              <h2>Understanding the Displacement Reaction</h2>

              <div className="chlorine-summary-heading-line" />

              <div className="chlorine-summary-bond-grid">

                <div>

                  <span>Cl₂</span>

                  <strong>Chlorine</strong>

                  <small>More reactive halogen</small>

                </div>

                <div>

                  <span>Br⁻</span>

                  <strong>Bromide Ions</strong>

                  <small>Oxidised to bromine</small>

                </div>

                <div>

                  <span>Br₂</span>

                  <strong>Bromine</strong>

                  <small>Orange organic layer</small>

                </div>

              </div>

              <p className="chlorine-summary-bond-description">

                Chlorine accepts electrons from bromide ions, producing chloride ions and bromine. Bromine partitions into cyclohexane, making its orange colour easier to observe after the layers separate.

              </p>

            </div>

            {/* ================================
                EXPERIMENTAL ACCURACY
            ================================ */}

            <div className="
              chlorine-summary-card
              chlorine-summary-accuracy-card
            ">

              <h2>Improving Experimental Accuracy</h2>

              <div className="chlorine-summary-heading-line" />

              <ul>

                <li>

                  <span className="chlorine-summary-check">

                    ✓

                  </span>

                  Use equal quantities of the unknown solutions, chlorine water and cyclohexane.

                </li>

                <li>

                  <span className="chlorine-summary-check">

                    ✓

                  </span>

                  Use clean and labelled test tubes
                  to prevent contamination and confusion.

                </li>

                <li>

                  <span className="chlorine-summary-check">

                    ✓

                  </span>

                  Mix each test tube under comparable conditions and allow the layers to settle before observing.

                </li>

                <li>

                  <span className="chlorine-summary-check">

                    ✓

                  </span>

                  Observe colour changes against a
                  white background for clearer results.

                </li>

                <li>

                  <span className="chlorine-summary-check">

                    ✓

                  </span>

                  Use fresh samples and compare the results with the silver nitrate and ammonia tests.

                </li>

              </ul>

            </div>

            {/* ================================
                CONCLUSION
            ================================ */}

            <div className="
              chlorine-summary-card
              chlorine-summary-conclusion-card
            ">

              <h2>Conclusion</h2>

              <div className="chlorine-summary-heading-line" />

              <p>

                The chlorine water test identifies bromide ions through halogen displacement and extraction into cyclohexane.

                {positiveSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {positiveSamples.join(", ")}

                    </strong>

                    {" "}gave a positive result by forming an orange upper cyclohexane layer, providing evidence of bromide ions.

                  </>

                )}

                {negativeSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {negativeSamples.join(", ")}

                    </strong>

                    {" "}did not form an orange upper layer, giving negative results under the experimental conditions.

                  </>

                )}

                {" "}These results can be compared with the earlier silver nitrate, sulfate and carbonate tests.

              </p>

            </div>

            {/* ================================
                ACTION BUTTONS
            ================================ */}

            <div className="chlorine-summary-actions">

              {typeof onResult === "function" && (

                <button
                  type="button"
                  className="
                    chlorine-summary-button
                    chlorine-summary-results-button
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
                    chlorine-summary-button
                    chlorine-summary-questions-button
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
                    chlorine-summary-button
                    chlorine-summary-finish-button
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

export default ChlorineWaterSummary