import {
  useContext,
  useEffect,
  useRef,
} from "react"

import {
  ModelContext,
} from "../../../Contexts/ModelContext/ModelContext"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"


const PlaceModelInBeaker = ({
  modelRef,

  beakerRef = null,

  xOffset = 0,
  yOffset = 0,
  zOffset = 0,

  modelScale = 1,

  modelXRotation = 0,
  modelYRotation = 0,
  modelZRotation = 0,
}) => {

  const {
    normalBeakerRef,
  } = useContext(ModelContext)

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(MainGuidelineContext)


  const originalModelTransformRef = useRef(null)


  // =========================================
  // LESSON STEP
  // =========================================
  useEffect(()=>{
    if(selectedLesson==16.2 && lessonStep ==30){
      setLessonStep(31)
    }


  },[selectedLesson,lessonStep])

  useEffect(() => {
    if (selectedLesson === 14.4 && lessonStep === 143) {
      setLessonStep(144)
    }
  }, [selectedLesson,lessonStep,setLessonStep])


  useEffect(() => {
    if (selectedLesson === 10.3 &&lessonStep === 78) {
      setLessonStep(79)
    }
  }, [selectedLesson,lessonStep,setLessonStep])

  // =========================================
  // PLACE MODEL IN BEAKER
  // =========================================

  useEffect(() => {

    const model = modelRef?.current

    const targetBeakerRef =
      beakerRef || normalBeakerRef

    const beaker = targetBeakerRef?.current

    if (!model || !beaker) return


    // =========================================
    // SAVE ORIGINAL MODEL TRANSFORM
    // =========================================

    originalModelTransformRef.current = {
      parent: model.parent,
      position: model.position.clone(),
      rotation: model.rotation.clone(),
      scale: model.scale.clone(),
      visible: model.visible,
    }


    // =========================================
    // MAKE MODEL A CHILD OF THE BEAKER
    // =========================================

    beaker.add(model)


    // =========================================
    // SET LOCAL POSITION INSIDE BEAKER
    // =========================================

    model.position.set(
      xOffset,
      yOffset,
      zOffset
    )


    // =========================================
    // SET ROTATION
    // =========================================

    model.rotation.set(
      modelXRotation,
      modelYRotation,
      modelZRotation
    )


    // =========================================
    // SET SCALE AND VISIBILITY
    // =========================================

    model.scale.setScalar(modelScale)

    model.visible = true

    beaker.updateMatrixWorld(true)


    // =========================================
    // CLEANUP
    // =========================================

    return () => {

      const original =
        originalModelTransformRef.current

      if (!original) return

      if (original.parent) {
        original.parent.add(model)
      } else {
        model.removeFromParent()
      }

      model.position.copy(original.position)

      model.rotation.copy(original.rotation)

      model.scale.copy(original.scale)

      model.visible = original.visible

      model.updateMatrixWorld(true)

      originalModelTransformRef.current = null

    }

  }, [
    modelRef,
    beakerRef,
    normalBeakerRef,

    xOffset,
    yOffset,
    zOffset,

    modelScale,

    modelXRotation,
    modelYRotation,
    modelZRotation,
  ])


  return null
}

export default PlaceModelInBeaker