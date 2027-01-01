import { useContext, useEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"

import { ModelContext } from "../../../../Contexts/ModelContext/ModelContext"

import { InteractionContext } from "../../../../Contexts/InteractionContext/InteractionContext"

import { MainGuidelineContext } from "../../../../Contexts/MainGuidelineContext/MainGuidelineContext"

const FillPipette = ({
  amount = 19,
  fillSpeed = 9.9,

  color = "#FFFFFF",
  opacity = 1,
}) => {

  const { pipetteRef } = useContext(ModelContext)

  const {
    setIsPipetteFilled,
  } = useContext(InteractionContext)

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)

  const liquidRef = useRef(null)

  const isFinishedRef = useRef(false)

  // ==========================================
  // FIND LIQUID CHILD AND SET MATERIAL
  // ==========================================

  useEffect(() => {

    if (!pipetteRef?.current) return

    pipetteRef.current.traverse((child) => {

      if (
        child.isMesh &&
        child.name?.toLowerCase().includes("liquid")
      ) {

        liquidRef.current = child

        // Clone material independently
        child.material = child.material.clone()

        // Set liquid colour
        child.material.color.set(color)

        // Set liquid opacity
        child.material.transparent = true
        child.material.opacity = opacity

        child.material.needsUpdate = true

      }

    })

  }, [pipetteRef, color, opacity])

  // ==========================================
  // HANDLE FILLING COMPLETION
  // ==========================================

  const handleFillingComplete = () => {

    if (isFinishedRef.current) return

    isFinishedRef.current = true

    setIsPipetteFilled(true)
    if (selectedLesson === 24.1 && lessonStep === 18) {
      setLessonStep(19)
    }
    if (selectedLesson === 24 && lessonStep === 8) {
      setLessonStep(9)
    }
    if (selectedLesson === 23 && lessonStep === 8) {
      setLessonStep(9)
    }
    if (selectedLesson === 22.1 && lessonStep === 18) {
      setLessonStep(19)
    }
    if (selectedLesson === 22 && lessonStep === 8) {
      setLessonStep(9)
    }
    if (selectedLesson === 21.1 && lessonStep === 36) {
      setLessonStep(37)
    } 

    if (selectedLesson === 21.1 && lessonStep === 30) {
      setLessonStep(31)
    }    
    if (selectedLesson === 21.1 && lessonStep === 18) {
      setLessonStep(19)
    }
    if (selectedLesson === 21 && lessonStep === 8) {
      setLessonStep(9)
    }
    if (selectedLesson === 20.2 && lessonStep === 36) {
      setLessonStep(37)
    }

    if (selectedLesson === 20.1 && lessonStep === 25) {
      setLessonStep(26)
    }
    if (selectedLesson === 20 && lessonStep === 8) {
      setLessonStep(9)
    }

    if (selectedLesson === 18 && lessonStep === 7) {
      setLessonStep(7.5)
    }
    if (selectedLesson === 17 && lessonStep === 8) {
      setLessonStep(9)
    }

    if (selectedLesson === 16 && lessonStep === 6) {
      setLessonStep(6.5)
    }

    if (selectedLesson === 16 && lessonStep === 13) {
      setLessonStep(13.5)
    }

    if (selectedLesson === 16 && lessonStep === 20) {
      setLessonStep(20.5)
    }

    // LESSON 10.2

    if (selectedLesson === 10.2 && lessonStep === 45) {
      setLessonStep(47)
    }

    if (selectedLesson === 10.2 && lessonStep === 55) {
      setLessonStep(57)
    }

    if (selectedLesson === 10.2 && lessonStep === 65) {
      setLessonStep(67)
    }
    if (selectedLesson === 19 && lessonStep === 8) {
      setLessonStep(9)
    }
  }

  // ==========================================
  // LIQUID FILLING ANIMATION
  // ==========================================

  useFrame((_, delta) => {

    if (
      !liquidRef.current ||
      isFinishedRef.current
    ) {
      return
    }

    const currentScaleY =
      liquidRef.current.scale.y

    const targetScaleY = amount

    // ========================================
    // ALREADY FILLED
    // ========================================

    if (targetScaleY <= currentScaleY) {

      handleFillingComplete()

      return

    }

    // ========================================
    // INCREASE LIQUID LEVEL
    // ========================================

    liquidRef.current.visible = true

    liquidRef.current.scale.y +=
      fillSpeed * delta

    // ========================================
    // FILLING COMPLETED
    // ========================================

    if (
      liquidRef.current.scale.y >= targetScaleY
    ) {

      liquidRef.current.scale.y = targetScaleY

      handleFillingComplete()

    }

  })

  return null
}

export default FillPipette