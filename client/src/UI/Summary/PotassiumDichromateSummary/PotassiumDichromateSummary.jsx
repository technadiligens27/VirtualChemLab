import {
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { gsap } from "gsap"

import "./PotassiumDichromateSummary.css"

const PotassiumDichromateSummary = ({

  // ==========================================
  // REACTION RESULTS
  // true = Turns green
  // false = Remains orange
  // ==========================================

  testube01Positive = true,
  testube02Positive = false,
  testube03Positive = false,

  testube01Name = "Unknown A",
  testube02Name = "Unknown B",
  testube03Name = "Unknown C",

  dichromateColor = "#D9822B",
  greenColor = "#228B22",

  dichromateImage = null,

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
      ? greenColor
      : dichromateColor,

    observation: reaction.positive
      ? "Turns green"
      : "Remains orange",

    result: reaction.positive
      ? "Positive"
      : "Negative",

    inference: reaction.positive
      ? "Oxidisable functional group"
      : "No observed oxidation",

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
        dichromate-summary-overlay

        ${
          isSummaryOpen
            ? "dichromate-summary-overlay-open"
            : "dichromate-summary-overlay-closed"
        }
      `}
    >

      <section
        ref={summaryRef}
        className="dichromate-summary-container"
      >

        {/* ====================================
            TOP TAB
        ==================================== */}

        <div className="dichromate-summary-tab">

          Summary

        </div>

        {/* ====================================
            SIDE TOGGLE
        ==================================== */}

        <button
          type="button"
          className="dichromate-summary-side-toggle"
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
        className="dichromate-summary-layout"
        inert={!isSummaryOpen}

        onWheel={(e) => {
            e.stopPropagation()
        }}
        >

          {/* ==================================
              LEFT RESULT CARD
          ================================== */}

          <aside className="dichromate-summary-result-card">

            <div className="dichromate-summary-result-header">

 

              <h2>Dichromate Test Results</h2>

            </div>

            {/* ================================
                EXPERIMENT IMAGE / TEST TUBES
            ================================ */}

            <div className="dichromate-summary-image-area">

              {dichromateImage ? (

                <img
                  className="dichromate-summary-image"
                  src={dichromateImage}
                  alt="Results of the acidified potassium dichromate test"
                />

              ) : (

                <div className="dichromate-summary-tubes">

                  {reactions.map((reaction) => (

                    <div
                      className="dichromate-summary-tube-item"
                      key={reaction.label}
                    >

                      <div className="dichromate-summary-test-tube">

                        <div
                          className="dichromate-summary-tube-liquid"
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

            <div className="dichromate-summary-label">

              Test for Oxidisable Compounds

            </div>

            <p className="dichromate-summary-data-note">

              Colour changes after heating in a
              60°C water bath for five minutes

            </p>

            {/* ================================
                REACTION RESULTS
            ================================ */}

            <div className="dichromate-summary-reaction-list">

              {reactions.map((reaction) => (

                <div
                  className="dichromate-summary-reaction-row"
                  key={reaction.label}
                >

                  <div
                    className="dichromate-summary-color"
                    style={{
                      backgroundColor: reaction.color,
                    }}
                  />

                  <div className="dichromate-summary-reaction-info">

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
                    className="dichromate-summary-reaction-time"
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

            <div className="dichromate-summary-order">

              <span>

                Positive dichromate test

              </span>

              <strong>

                Orange → Green

              </strong>

              <small>

                Evidence of oxidation

              </small>

            </div>

            {/* ================================
                NEGATIVE RESULT
            ================================ */}

            <div className="dichromate-summary-order">

              <span>

                Negative dichromate test

              </span>

              <strong>

                Orange → Orange

              </strong>

              <small>

                No oxidation observed under these conditions

              </small>

            </div>

            {/* ================================
                CHEMICAL EQUATIONS
            ================================ */}

            <div className="dichromate-summary-equation-box">

              <span>

                Primary alcohol oxidation

              </span>

              <strong>

                RCH₂OH + [O] → RCHO + H₂O

              </strong>

            </div>

            <div className="dichromate-summary-equation-box">

              <span>

                Secondary alcohol oxidation

              </span>

              <strong>

                RCH(OH)R′ + [O] → RCOR′ + H₂O

              </strong>

            </div>

            <div className="dichromate-summary-equation-box">

              <span>

                Reduction of dichromate(VI) ions

              </span>

              <strong>

                Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O

              </strong>

            </div>

          </aside>

          {/* ==================================
              RIGHT SUMMARY CONTENT
          ================================== */}

          <main className="dichromate-summary-content">

            {/* ================================
                AIM
            ================================ */}

            <div className="
              dichromate-summary-card
              dichromate-summary-aim-card
            ">

              <h2>Our Aim</h2>

              <div className="dichromate-summary-heading-line" />

              <p>

                <span className="dichromate-summary-check">

                  ✓

                </span>

                Investigate three unknown organic
                liquids using acidified potassium
                dichromate(VI) and identify oxidisable
                functional groups by observing changes
                in colour.

              </p>

            </div>

            {/* ================================
                MIDDLE GRID
            ================================ */}

            <div className="dichromate-summary-middle-grid">

              {/* ==============================
                  WHAT WE LEARNED
              ============================== */}

              <div className="
                dichromate-summary-card
                dichromate-summary-learned-card
              ">

                <h2>What We Learned</h2>

                <div className="dichromate-summary-heading-line" />

                <ul>

                  <li>

                    <span className="dichromate-summary-check">

                      ✓

                    </span>

                    Acidified potassium dichromate(VI)
                    is an orange oxidising reagent used
                    to test organic compounds.

                  </li>

                  <li>

                    <span className="dichromate-summary-check">

                      ✓

                    </span>

                    Primary alcohols can be oxidised
                    to aldehydes and further to
                    carboxylic acids.

                  </li>

                  <li>

                    <span className="dichromate-summary-check">

                      ✓

                    </span>

                    Secondary alcohols are oxidised
                    to ketones.

                  </li>

                  <li>

                    <span className="dichromate-summary-check">

                      ✓

                    </span>

                    Orange dichromate(VI) ions are
                    reduced to green chromium(III)
                    ions during oxidation.

                  </li>

                  <li>

                    <span className="dichromate-summary-check">

                      ✓

                    </span>

                    A negative result occurs when
                    the orange colour remains
                    after heating.

                  </li>

                  <li>

                    <span className="dichromate-summary-check">

                      ✓

                    </span>

                    Tertiary alcohols generally resist
                    oxidation under these conditions.
                    Aldehydes can also give a
                    positive result.

                  </li>

                </ul>

              </div>

              {/* ==============================
                  KEY OBSERVATIONS
              ============================== */}

              <div className="
                dichromate-summary-card
                dichromate-summary-observation-card
              ">

                <h2>Key Observations</h2>

                <div className="dichromate-summary-heading-line" />

                <div className="dichromate-summary-observation-list">

                  {reactions.map((reaction) => (

                    <div
                      key={reaction.label}
                      style={{
                        borderLeftColor: reaction.positive
                          ? "#16AD52"
                          : dichromateColor,
                      }}
                    >

                      <strong>

                        {reaction.name} — {reaction.result}

                      </strong>

                      <span>

                        {reaction.positive
                          ? "The orange reagent turns green, indicating a positive oxidation result."
                          : "The orange colour remains after heating, giving a negative result."
                        }

                      </span>

                    </div>

                  ))}

                  <div>

                    <strong>

                      Initial Colour

                    </strong>

                    <span>

                      Acidified potassium dichromate(VI)
                      is orange before the oxidation
                      reaction.

                    </span>

                  </div>

                  <div>

                    <strong>

                      Warm Water Bath

                    </strong>

                    <span>

                      The samples are warmed at 60°C
                      for five minutes in this
                      experimental procedure.

                    </span>

                  </div>

                  <div>

                    <strong>

                      Colour Change

                    </strong>

                    <span>

                      Green chromium(III) ions form
                      when dichromate(VI) ions are
                      reduced during the reaction.

                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* ================================
                UNDERSTANDING THE REACTION
            ================================ */}

            <div className="
              dichromate-summary-card
              dichromate-summary-bond-card
            ">

              <h2>Understanding the Oxidation Reaction</h2>

              <div className="dichromate-summary-heading-line" />

              <div className="dichromate-summary-bond-grid">

                <div>

                  <span>–OH</span>

                  <strong>Alcohol Group</strong>

                  <small>Primary or secondary alcohol</small>

                </div>

                <div>

                  <span>Cr₂O₇²⁻</span>

                  <strong>Dichromate(VI)</strong>

                  <small>Orange reagent</small>

                </div>

                <div>

                  <span>Cr³⁺</span>

                  <strong>Chromium(III)</strong>

                  <small>Green solution</small>

                </div>

              </div>

              <p className="dichromate-summary-bond-description">

                During oxidation, the organic compound
                loses electrons and dichromate(VI) ions
                gain electrons, forming green chromium(III)
                ions. Primary alcohols can be oxidised
                to aldehydes and further to carboxylic
                acids, while secondary alcohols are
                oxidised to ketones.

              </p>

            </div>

            {/* ================================
                EXPERIMENTAL ACCURACY
            ================================ */}

            <div className="
              dichromate-summary-card
              dichromate-summary-accuracy-card
            ">

              <h2>Improving Experimental Accuracy</h2>

              <div className="dichromate-summary-heading-line" />

              <ul>

                <li>

                  <span className="dichromate-summary-check">

                    ✓

                  </span>

                  Use equal quantities of the unknown
                  liquids and acidified potassium
                  dichromate(VI).

                </li>

                <li>

                  <span className="dichromate-summary-check">

                    ✓

                  </span>

                  Use clean and labelled test tubes
                  to prevent contamination and confusion.

                </li>

                <li>

                  <span className="dichromate-summary-check">

                    ✓

                  </span>

                  Maintain the same water bath temperature
                  and heating duration for all samples.

                </li>

                <li>

                  <span className="dichromate-summary-check">

                    ✓

                  </span>

                  Observe colour changes against a
                  white background for clearer results.

                </li>

                <li>

                  <span className="dichromate-summary-check">

                    ✓

                  </span>

                  Use fresh samples instead of reusing
                  mixtures from previous chemical tests.

                </li>

                <li>

                  <span className="dichromate-summary-check">

                    ✓

                  </span>

                  Repeat uncertain tests and use additional
                  chemical tests to confirm the identities
                  of the unknown compounds.

                </li>

              </ul>

            </div>

            {/* ================================
                CONCLUSION
            ================================ */}

            <div className="
              dichromate-summary-card
              dichromate-summary-conclusion-card
            ">

              <h2>Conclusion</h2>

              <div className="dichromate-summary-heading-line" />

              <p>

                The acidified potassium dichromate(VI)
                test helps identify oxidisable
                organic compounds.

                {positiveSamples.length > 0 && (

                  <>

                    {" "}

                    <strong>

                      {positiveSamples.join(", ")}

                    </strong>

                    {" "}gave a positive result by
                    turning the orange reagent green,
                    suggesting the presence of an
                    oxidisable functional group such
                    as a primary or secondary alcohol.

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

                {" "}Further chemical tests are needed
                to confirm the identities of the unknown
                organic compounds.

              </p>

            </div>

            {/* ================================
                ACTION BUTTONS
            ================================ */}

            <div className="dichromate-summary-actions">

              {typeof onResult === "function" && (

                <button
                  type="button"
                  className="
                    dichromate-summary-button
                    dichromate-summary-results-button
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
                    dichromate-summary-button
                    dichromate-summary-questions-button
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
                    dichromate-summary-button
                    dichromate-summary-finish-button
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

export default PotassiumDichromateSummary