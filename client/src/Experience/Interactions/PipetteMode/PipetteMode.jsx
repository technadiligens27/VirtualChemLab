import {
  useContext,
  useEffect,
  useRef,
} from "react"

import { useThree } from "@react-three/fiber"

import * as THREE from "three"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

const PipetteMode = ({
  modelRef,
  pipetteModeRef,

  // =========================================
  // SCALE PARAMETERS
  // =========================================

  modelRefScale = 1,
  pipetteModeRefScale = 1,

  // =========================================
  // MODEL ROTATION PARAMETERS
  // =========================================

  modelRefXRotation = 0,
  modelRefYRotation = 0,
  modelRefZRotation = 0,

  // =========================================
  // PIPETTE POSITION OFFSETS
  // =========================================

  xOffset = 0,
  yOffset = 3,
  zOffset = 0,

}) => {

  const {
    selectedLesson,
    lessonStep,
    setLessonStep,
  } = useContext(
    MainGuidelineContext
  )

  const { camera } = useThree()

  const originalPipetteTransformRef =
    useRef(null)

  const originalModelTransformRef =
    useRef(null)

  // =========================================
  // LESSON STEP CONTROL
  // =========================================
  useEffect(()=>{
    if ( selectedLesson === 23 && lessonStep === 7) {
      setLessonStep(8)
    } 
    if ( selectedLesson === 24 && lessonStep === 7) {
      setLessonStep(8)
    } 
    if ( selectedLesson === 24.1 && lessonStep === 17) {
      setLessonStep(18)
    }                
  },[lessonStep,selectedLesson])

  useEffect(()=>{
    if ( selectedLesson === 22 && lessonStep === 7) {
      setLessonStep(8)
    }   
    if ( selectedLesson === 22.1 && lessonStep === 17) {
      setLessonStep(18)
    }      
  },[lessonStep,selectedLesson])
  useEffect(()=>{
    if ( selectedLesson === 21 && lessonStep === 7) {
      setLessonStep(8)
    }   
    if ( selectedLesson === 21.1 && lessonStep === 17) {
      setLessonStep(18)
    }  
    if ( selectedLesson === 21.1 && lessonStep === 29) {
      setLessonStep(30)
    }     
     if ( selectedLesson === 21.1 && lessonStep === 35) {
      setLessonStep(36)
    }      
  },[lessonStep,selectedLesson])

  useEffect(()=>{
    if ( selectedLesson === 20 && lessonStep === 7) {
      setLessonStep(8)
    }
    if ( selectedLesson === 20.1 && lessonStep === 24) {
      setLessonStep(25)
    }
    if ( selectedLesson === 20.2 && lessonStep === 35) {
      setLessonStep(36)
    }       
    
  },[lessonStep,selectedLesson])
  useEffect(()=>{
    if ( selectedLesson === 17 && lessonStep === 7) {
      setLessonStep(8)
    }
  },[lessonStep,selectedLesson])

  useEffect(()=>{
    if ( selectedLesson === 18 && lessonStep === 6) {
      setLessonStep(7)
    }
  },[lessonStep,selectedLesson])
  useEffect(()=>{
    if ( selectedLesson === 19 && lessonStep === 7) {
      setLessonStep(8)
    }
  },[lessonStep,selectedLesson])


  useEffect(()=>{
    if ( selectedLesson === 16 && lessonStep === 5) {
      setLessonStep(6)
    }
    if ( selectedLesson === 16 && lessonStep === 8) {
      setLessonStep(9)
    }
    if ( selectedLesson === 16 && lessonStep === 12) {
      setLessonStep(13)
    }
    if ( selectedLesson === 16 && lessonStep === 15) {
      setLessonStep(16)
    }
    if ( selectedLesson === 16 && lessonStep === 19) {
      setLessonStep(20)
    }
    if ( selectedLesson === 16 && lessonStep === 22) {
      setLessonStep(23)
    }
  },[lessonStep,selectedLesson])

  useEffect(() => {

    if (
      selectedLesson === 10.2 &&
      lessonStep === 44
    ) {
      setLessonStep(45)
    }

    if (
      selectedLesson === 10.2 &&
      lessonStep === 49
    ) {
      setLessonStep(50)
    }

    if (
      selectedLesson === 10.2 &&
      lessonStep === 54
    ) {
      setLessonStep(55)
    }

    if (
      selectedLesson === 10.2 &&
      lessonStep === 59
    ) {
      setLessonStep(60)
    }

    if (
      selectedLesson === 10.2 &&
      lessonStep === 64
    ) {
      setLessonStep(65)
    }

    if (
      selectedLesson === 10.2 &&
      lessonStep === 69
    ) {
      setLessonStep(70)
    }

    if (
      selectedLesson === 14.4 &&
      lessonStep === 136
    ) {
      setLessonStep(137)
    }

  }, [
    lessonStep,
    selectedLesson,
    setLessonStep,
  ])

  // =========================================
  // PIPETTE MODE
  // =========================================

  useEffect(() => {

    if (
      !modelRef?.current ||
      !pipetteModeRef?.current
    ) {
      return
    }

    const pipette =
      pipetteModeRef.current

    const model =
      modelRef.current

    let bottomPoint = null

    // =========================================
    // SAVE ORIGINAL MODEL TRANSFORM
    // =========================================

    if (
      !originalModelTransformRef.current
    ) {

      originalModelTransformRef.current = {

        position:
          model.position.clone(),

        rotation:
          model.rotation.clone(),

        scale:
          model.scale.clone(),

      }

    }

    // =========================================
    // POSITION MODEL
    // =========================================

    model.position.x = 0
    model.position.y = -1.5

    // =========================================
    // APPLY MODEL SCALE
    // =========================================

    model.scale.set(
      modelRefScale,
      modelRefScale,
      modelRefScale
    )

    // =========================================
    // APPLY MODEL XYZ ROTATION
    // =========================================

    const originalModelRotation =
      originalModelTransformRef.current.rotation

    model.rotation.set(

      originalModelRotation.x +
        modelRefXRotation,

      originalModelRotation.y +
        modelRefYRotation,

      originalModelRotation.z +
        modelRefZRotation,

      originalModelRotation.order

    )

    // =========================================
    // TEST TUBE SPECIAL SETTINGS
    // =========================================

    if (
      model.name ===
      "main-testube-01"
    ) {

      model.rotation.y +=
        Math.PI / 7

    }

    model.updateMatrixWorld(true)

    // =========================================
    // FIND BOTTOM POINT
    // =========================================

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (
        childName.includes("bottom")
      ) {

        bottomPoint = child

      }

    })

    if (!bottomPoint) {

      console.log(
        "Bottom point not found"
      )

      // Restore the model if bottom is missing
      const originalModel =
        originalModelTransformRef.current

      model.position.copy(
        originalModel.position
      )

      model.rotation.copy(
        originalModel.rotation
      )

      model.scale.copy(
        originalModel.scale
      )

      model.updateMatrixWorld(true)

      originalModelTransformRef.current =
        null

      return

    }

    // =========================================
    // SAVE ORIGINAL PIPETTE TRANSFORM
    // =========================================

    if (
      !originalPipetteTransformRef.current
    ) {

      originalPipetteTransformRef.current = {

        parent:
          pipette.parent,

        position:
          pipette.position.clone(),

        rotation:
          pipette.rotation.clone(),

        scale:
          pipette.scale.clone(),

      }

    }

    // =========================================
    // GET BOTTOM WORLD POSITION
    // =========================================

    const bottomWorldPosition =
      new THREE.Vector3()

    bottomPoint.getWorldPosition(
      bottomWorldPosition
    )

    // =========================================
    // CONVERT TO CAMERA LOCAL POSITION
    // =========================================

    const pipetteLocalPosition =
      camera.worldToLocal(
        bottomWorldPosition.clone()
      )

    pipetteLocalPosition.x +=
      xOffset

    pipetteLocalPosition.y +=
      yOffset

    pipetteLocalPosition.z +=
      zOffset

    // =========================================
    // ATTACH PIPETTE TO CAMERA
    // =========================================

    camera.add(pipette)

    // =========================================
    // APPLY PIPETTE SCALE
    // =========================================

    pipette.scale.set(
      pipetteModeRefScale,
      pipetteModeRefScale,
      pipetteModeRefScale
    )

    // =========================================
    // SET PIPETTE POSITION
    // =========================================

    pipette.position.copy(
      pipetteLocalPosition
    )

    pipette.updateMatrixWorld(true)

    // =========================================
    // CLEANUP
    // =========================================

    return () => {

      const originalPipette =
        originalPipetteTransformRef.current

      const originalModel =
        originalModelTransformRef.current

      // =========================================
      // RESTORE PIPETTE
      // =========================================

      if (originalPipette) {

        if (originalPipette.parent) {

          originalPipette.parent.add(
            pipette
          )

        } else {

          pipette.removeFromParent()

        }

        pipette.position.copy(
          originalPipette.position
        )

        pipette.rotation.copy(
          originalPipette.rotation
        )

        pipette.scale.copy(
          originalPipette.scale
        )

        pipette.updateMatrixWorld(true)

      }

      // =========================================
      // RESTORE MODEL
      // =========================================

      if (originalModel) {

        model.position.copy(
          originalModel.position
        )

        model.rotation.copy(
          originalModel.rotation
        )

        model.scale.copy(
          originalModel.scale
        )

        model.updateMatrixWorld(true)

      }

      // =========================================
      // RESET SAVED VALUES
      // =========================================

      originalPipetteTransformRef.current =
        null

      originalModelTransformRef.current =
        null

    }

  }, [
    modelRef,
    pipetteModeRef,

    modelRefScale,
    pipetteModeRefScale,

    modelRefXRotation,
    modelRefYRotation,
    modelRefZRotation,

    camera,

    xOffset,
    yOffset,
    zOffset,
  ])

  return null
}

export default PipetteMode