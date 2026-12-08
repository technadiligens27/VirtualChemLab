import { useContext, useState } from "react"

import "./MobileDialogBox.css"

import { InteractionContext } from "../../Contexts/InteractionContext/InteractionContext"

import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const MobileDialogBox = ({
  button1Text = "Interact",
  onbtnClick,
}) => {

  const [isVisible, setIsVisible] = useState(true)

  const {
    isTouchDevice,
    isFillBeakerBoxOpen,
  } = useContext(InteractionContext)

  const {
    isExplanationOpen,
    showPowderBox,
  } = useContext(MainGuidelineContext)

  // ==========================================
  // HANDLE BUTTON CLICK
  // ==========================================

  const handleButtonClick = () => {

    // Hide the dialog box
    setIsVisible(false)

    // Execute the original function
    onbtnClick?.()
  }

  // ==========================================
  // CONDITIONS
  // ==========================================

  if (!isTouchDevice) return null

  if (!onbtnClick) return null

  if (!isVisible) return null

  return (
    <div
      className={`
        mobile-dialog-box-container

        ${
          (isFillBeakerBoxOpen || showPowderBox)
            ? "mobile-dialog-z-index"
            : ""
        }

        ${
          isExplanationOpen
            ? "mobile-dialog-box-blurred"
            : ""
        }
      `}
    >

      <button
        type="button"
        className="mobile-result-btn"
        onClick={handleButtonClick}
        disabled={isExplanationOpen}
      >
        {button1Text}
      </button>

    </div>
  )
}

export default MobileDialogBox