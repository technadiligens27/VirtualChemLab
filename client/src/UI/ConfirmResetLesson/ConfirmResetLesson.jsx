import { useContext, useId } from "react"
import "./ConfirmResetLesson.css"
import { useResetLesson } from "../ResetLessonButton/ResetLessonButton"
import { InteractionContext } from "../../Contexts/InteractionContext/InteractionContext"

const ConfirmResetLesson = ({
  text = "Do you want to choose another lesson?",
  button1Text,
  button2Text,
  onYesClick,
  onNoClick,
}) => {
  const questionId = useId()
  const resetLesson = useResetLesson()

  const { setShowConfirmAnotherLesson } = useContext(InteractionContext)

  return (
    <div
      className="confirm-reset-lesson"
      role="dialog"
      aria-labelledby={questionId}
    >
      <div className="confirm-reset-lesson__content">
        <div className="confirm-reset-lesson__icon">
          <img src="./info.webp" alt="" />
        </div>

        <p id={questionId} className="confirm-reset-lesson__question">
          {text}
        </p>
      </div>

      {(button1Text || button2Text) && (
        <div className="confirm-reset-lesson__actions">

          {button1Text && (
            <button
              type="button"
              className="confirm-reset-lesson__button confirm-reset-lesson__button--yes"
              onClick={() => {
                if (onYesClick) {
                  onYesClick()
                } else {
                  resetLesson()
                }
              }}
            >
              {button1Text}
            </button>
          )}

          {button2Text && (
            <button
              type="button"
              className="confirm-reset-lesson__button confirm-reset-lesson__button--no"
              onClick={() => {
                if (onNoClick) {
                  onNoClick()
                } else {
                  setShowConfirmAnotherLesson(false)
                }
              }}
            >
              {button2Text}
            </button>
          )}

        </div>
      )}
    </div>
  )
}

export default ConfirmResetLesson