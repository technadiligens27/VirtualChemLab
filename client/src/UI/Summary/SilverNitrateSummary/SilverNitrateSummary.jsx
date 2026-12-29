import { useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import "./SilverNitrateSummary.css"

const SilverNitrateSummary = ({
  testube01Name = "Unknown X",
  testube02Name = "Unknown Y",
  testube03Name = "Unknown Z",
  colourlessColor = "#FFFFFF",
  cloudyColor = "#EBD39B",
  precipitateColor = "#CEB477",
  silverNitrateImage = null,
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

  const [stage, setStage] = useState(1)
  const stages = [
    { name: "Nitric Acid", note: `${testube03Name} releases carbon dioxide gas.` },
    { name: "Silver Nitrate", note: `${testube01Name} forms a cream precipitate.` },
    { name: "Dilute Ammonia", note: "The cream precipitate remains largely undissolved." },
    { name: "Concentrated Ammonia", note: "The precipitate dissolves, leaving a colourless solution." },
  ]

  const reactions = [
    { name: testube01Name, label: "X", observation: "Cream precipitate", inference: "Bromide ions present", positive: true },
    { name: testube02Name, label: "Y", observation: "No precipitate", inference: "No evidence of halide ions", positive: false },
    { name: testube03Name, label: "Z", observation: "Effervescence with acid; no silver halide precipitate", inference: "Evidence of carbonate ions", positive: false },
  ]

  const learned = [
    "Dilute nitric acid removes interfering carbonate ions.",
    "Carbonate ions react with acid to release carbon dioxide gas.",
    "Silver ions react with halide ions to form insoluble precipitates.",
    "Chloride forms a white precipitate, bromide a cream precipitate and iodide a yellow precipitate.",
    "Silver bromide remains largely undissolved in dilute ammonia but dissolves in sufficient concentrated ammonia.",
  ]

  const accuracy = [
    "Use clean, labelled test tubes and separate clean pipettes for each reagent.",
    "Add comparable quantities of reagents to the unknown solutions.",
    "Acidify sufficiently with dilute nitric acid before adding silver nitrate.",
    "Observe precipitate colours against a white background.",
    "Use ammonia under appropriate laboratory supervision to confirm the halide identity.",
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

  return (
    <div className={`silver-summary-overlay ${isSummaryOpen ? "silver-summary-overlay-open" : "silver-summary-overlay-closed"}`}>
      <section ref={summaryRef} className="silver-summary-container">
        <div className="silver-summary-tab">Summary</div>
        <button type="button" className="silver-summary-side-toggle"
          onClick={handleSummaryToggle} disabled={isNavigating}
          aria-expanded={isSummaryOpen} aria-label={isSummaryOpen ? "Close summary" : "Open summary"}>
          <img ref={arrowRef} src="./side-arrow.webp" alt="" />
        </button>

        <div className="silver-summary-layout" inert={!isSummaryOpen}>
          <aside className="silver-summary-result-card">
            <div className="silver-summary-result-header">
              <span className="silver-summary-result-icon">◉</span>
              <h2>Silver Nitrate Results</h2>
            </div>

            <div className="silver-summary-stage-tabs">
              {stages.map((item, index) => (
                <button type="button" key={item.name} aria-pressed={stage === index}
                  onClick={() => setStage(index)}>{item.name}</button>
              ))}
            </div>

            <div className="silver-summary-image-area">
              {silverNitrateImage && stage === 1 ? (
                <img className="silver-summary-image" src={silverNitrateImage} alt="Silver nitrate test results" />
              ) : (
                <div className="silver-summary-tubes">
                  {reactions.map((reaction, index) => {
                    const precipitate = index === 0 && (stage === 1 || stage === 2)
                    const bubbles = index === 2 && stage === 0
                    const observation = stage === 0 ? (bubbles ? "Effervescence" : "No change")
                      : stage === 1 ? (precipitate ? "Cream precipitate" : "No precipitate")
                      : index !== 0 ? "Not tested"
                      : stage === 2 ? "Precipitate remains" : "Precipitate dissolves"
                    return (
                      <div className="silver-summary-tube-item" key={reaction.label}>
                        <div className="silver-summary-test-tube">
                          <div className="silver-summary-tube-liquid" style={{
                            backgroundColor: precipitate ? cloudyColor : colourlessColor,
                            height: stage === 0 ? "50%" : index === 0 && stage >= 2 ? (stage === 2 ? "70%" : "78%") : "60%",
                          }}>
                            {precipitate && <div className="silver-summary-particles" style={{color: precipitateColor}} />}
                            {bubbles && <div className="silver-summary-bubbles">{Array.from({length: 8}, (_, i) => <i key={i} style={{left: `${10 + i * 11}%`, animationDelay: `${i * 0.19}s`}} />)}</div>}
                          </div>
                          {precipitate && <div className="silver-summary-powder" style={{backgroundColor: precipitateColor}} />}
                        </div>
                        <strong>{reaction.label}</strong>
                        <span>{observation}</span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
            <div className="silver-summary-label">Test for Halide Ions</div>
            <p className="silver-summary-data-note">{stages[stage].note}</p>

            <div className="silver-summary-reaction-list">
              {reactions.map(reaction => (
                <div className="silver-summary-reaction-row" key={reaction.label}>
                  <div className="silver-summary-color" style={{backgroundColor: reaction.positive ? cloudyColor : colourlessColor}} />
                  <div className="silver-summary-reaction-info">
                    <strong>{reaction.name}</strong><span>{reaction.observation}</span><small>{reaction.inference}</small>
                  </div>
                  <strong className="silver-summary-reaction-time" style={{color: reaction.positive ? "#169447" : "#B66A20"}}>{reaction.positive ? "Positive" : "Negative"}</strong>
                </div>
              ))}
            </div>
            <div className="silver-summary-order">
              <span>Positive silver nitrate test</span><strong>Cream precipitate → Bromide</strong><small>Confirmed by concentrated ammonia</small>
            </div>
            <div className="silver-summary-order">
              <span>Ammonia confirmation</span><strong>Remains → Dissolves</strong><small>Dilute ammonia → Concentrated ammonia</small>
            </div>
            <div className="silver-summary-equation-box"><span>Precipitation reaction</span><strong>Ag⁺(aq) + Br⁻(aq) → AgBr(s)</strong></div>
            <div className="silver-summary-equation-box"><span>Carbonate reaction</span><strong>CO₃²⁻(aq) + 2H⁺(aq) → CO₂(g) + H₂O(l)</strong></div>
            <div className="silver-summary-equation-box"><span>Ammonia dissolution</span><strong>AgBr(s) + 2NH₃(aq) ⇌ [Ag(NH₃)₂]⁺(aq) + Br⁻(aq)</strong></div>
          </aside>

          <main className="silver-summary-content">
            <div className="silver-summary-card silver-summary-aim-card">
              <h2>Our Aim</h2><div className="silver-summary-heading-line" />
              <p><span className="silver-summary-check">✓</span>Identify halide ions in three unknown inorganic solutions using silver nitrate and confirm their identity using ammonia.</p>
            </div>
            <div className="silver-summary-middle-grid">
              <div className="silver-summary-card silver-summary-learned-card">
                <h2>What We Learned</h2><div className="silver-summary-heading-line" />
                <ul>{learned.map(item => <li key={item}><span className="silver-summary-check">✓</span>{item}</li>)}</ul>
              </div>
              <div className="silver-summary-card silver-summary-observation-card">
                <h2>Key Observations</h2><div className="silver-summary-heading-line" />
                <div className="silver-summary-observation-list">
                  <div><strong>Dilute Nitric Acid</strong><span>{testube03Name} produces bubbles of carbon dioxide.</span></div>
                  <div><strong>Silver Nitrate</strong><span>{testube01Name} forms a cream precipitate. The other samples remain clear under the test conditions.</span></div>
                  <div><strong>Dilute Ammonia</strong><span>The cream precipitate remains largely undissolved.</span></div>
                  <div><strong>Concentrated Ammonia</strong><span>The precipitate dissolves, leaving a colourless solution.</span></div>
                </div>
              </div>
            </div>
            <div className="silver-summary-card silver-summary-bond-card">
              <h2>Identification of Halide Ions</h2><div className="silver-summary-heading-line" />
              <div className="silver-summary-bond-grid">
                {[
                  ["Cl⁻", "White", "#FFFFFF", "Dissolves in dilute ammonia"],
                  ["Br⁻", "Cream", cloudyColor, "Dissolves in concentrated ammonia"],
                  ["I⁻", "Yellow", "#F4D03F", "Does not dissolve in either"],
                ].map(([ion, colour, hex, solubility]) => (
                  <div key={ion}><span>{ion}</span><i className="silver-summary-color" style={{backgroundColor: hex}} /><strong>{colour}</strong><small>{solubility}</small></div>
                ))}
              </div>
              <p className="silver-summary-bond-description">The precipitate colour provides an initial indication of the halide ion. Its solubility in ammonia helps confirm the identification.</p>
            </div>
            <div className="silver-summary-card silver-summary-accuracy-card">
              <h2>Improving Experimental Accuracy</h2><div className="silver-summary-heading-line" />
              <ul>{accuracy.map(item => <li key={item}><span className="silver-summary-check">✓</span>{item}</li>)}</ul>
            </div>
            <div className="silver-summary-card silver-summary-conclusion-card">
              <h2>Conclusion</h2><div className="silver-summary-heading-line" />
              <p><strong>{testube01Name}</strong> contains bromide ions because it forms a cream precipitate that remains largely undissolved in dilute ammonia but dissolves in concentrated ammonia. <strong>{testube03Name}</strong> shows evidence of carbonate ions. Further tests are required to identify the remaining unknown ions.</p>
            </div>
            <div className="silver-summary-actions">
              {typeof onResult === "function" && <button type="button" className="silver-summary-button silver-summary-results-button" onClick={handleResult} disabled={isNavigating}>Results</button>}
              {typeof onQuestions === "function" && <button type="button" className="silver-summary-button silver-summary-questions-button" onClick={handleQuestions} disabled={isNavigating}>Questions</button>}
              {typeof onEndLesson === "function" && <button type="button" className="silver-summary-button silver-summary-finish-button" onClick={handleEndLesson} disabled={isNavigating}>Finish Lesson <span>›</span></button>}
            </div>
          </main>
        </div>
      </section>
    </div>
  )
}
export default SilverNitrateSummary
