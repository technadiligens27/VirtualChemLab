import {
  useContext,
  useEffect,
} from "react"

import "./MouseGuide.css"

import {
  MainGuidelineContext,
} from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

import {
  InteractionContext,
} from "../../Contexts/InteractionContext/InteractionContext"

const MouseGuide = ({ onButton1Click }) => {

  const {
    isMainGuideline,
    setIsMainGuideline,
  } = useContext(MainGuidelineContext)

  const {
    isTouchDevice,
  } = useContext(InteractionContext)

  useEffect(() => {
    setIsMainGuideline(false)
  }, [isMainGuideline])

  return (
    <div
      className="mouse-guide"
      onClick={onButton1Click}
    >
      <div className="mouse-img-container">
        {!isTouchDevice && <img
          src="./MouseIcon.webp"
          alt="Mouse icon"
        />}
      </div>

      <div className="mouse-content-container">
        <p className="mouse-content">
          {isTouchDevice
            ? "Tap anywhere to start looking around"
            : "Click anywhere to start looking around"}
        </p>
      </div>
    </div>
  )
}

export default MouseGuide