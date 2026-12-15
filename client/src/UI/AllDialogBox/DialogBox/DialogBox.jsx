import { useContext } from "react"
import "./DialogBox.css"

import {
  InteractionContext,
} from "../../../Contexts/InteractionContext/InteractionContext"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

const DialogBox = ({
  text,

  button1Text = "Results",
  button2Text = "Continue",
  button3Text = "End Lesson",

  onbtnClick,
  onbtn2Click,
  onbtn3Click,
}) => {

  const {
    isFillBeakerBoxOpen,
  } = useContext(InteractionContext)

  const {
    isExplanationOpen,
    showPowderBox,
  } = useContext(MainGuidelineContext)

  // ==========================================
  // DETERMINE BLUR STATE
  // ==========================================

  const isBlurred = isExplanationOpen === true

  return (
    <div
      className={`
        dialog-box-container

        ${
          (isFillBeakerBoxOpen || showPowderBox)
            ? "dialog-z-index"
            : ""
        }

        ${
          isBlurred
            ? "dialog-box-blurred"
            : "dialog-box-unblurred"
        }
      `}
    >

      {/* ==========================================
          DIALOG CONTENT
      ========================================== */}

      <div className="dialog-box-inner">

        <div className="dialog-icon-container">
          <img
            src="./info.webp"
            alt="Information"
          />
        </div>

        <p className="dialog-box-text">
          {text}
        </p>

      </div>

      {/* ==========================================
          BUTTON CONTAINER
      ========================================== */}

      <div className="result-dialog-btn-container">

        {onbtnClick && (
          <button
            className="result-btn"
            onClick={onbtnClick}
            disabled={isBlurred}
          >
            {button1Text}
          </button>
        )}

        {onbtn2Click && (
          <button
            className="question-btn"
            onClick={onbtn2Click}
            disabled={isBlurred}
          >
            {button2Text}
          </button>
        )}

        {onbtn3Click && (
          <button
            className="dialog-third-btn"
            onClick={onbtn3Click}
            disabled={isBlurred}
          >
            {button3Text}
          </button>
        )}

      </div>

    </div>
  )
}

export default DialogBox