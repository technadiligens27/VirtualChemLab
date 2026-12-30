import { useContext, useEffect } from "react"
import * as THREE from "three"

import {
  ModelContext,
} from "../../../Contexts/ModelContext/ModelContext"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

const InsertDeliveryTube02 = ({

  modelRef,
  otherModelRef,

  // ==========================================
  // DELIVERY TUBE SCALE
  // ==========================================

  deliveryTubeXScale = 1,
  deliveryTubeYScale = 1,
  deliveryTubeZScale = 1,

  // ==========================================
  // DELIVERY TUBE POSITION
  // ==========================================

  deliveryTubeXOffset = 0,
  deliveryTubeYOffset = 0,
  deliveryTubeZOffset = 0,

  // ==========================================
  // OTHER MODEL SCALE
  // ==========================================

  otherModelXScale = 1,
  otherModelYScale = 1,
  otherModelZScale = 1,

  // ==========================================
  // OTHER MODEL POSITION
  // ==========================================

  otherModelXOffset = 0,
  otherModelYOffset = 0,
  otherModelZOffset = 0,

}) => {

  const {
    deliveryTubeRef02,
  } = useContext(ModelContext)

  const {selectedLesson,lessonStep,setLessonStep} = useContext(MainGuidelineContext);

  useEffect(()=>{
    if(selectedLesson==23 && lessonStep==11){
        setLessonStep(12)
    }
  },[lessonStep,selectedLesson])
  // ==========================================
  // DEBUG HELPER
  // ==========================================

  const logTransform = (label, object) => {

    if (!object) return

    object.updateWorldMatrix(true, false)

    const worldPosition = object.getWorldPosition(
      new THREE.Vector3()
    )

    const worldScale = object.getWorldScale(
      new THREE.Vector3()
    )

    console.log(`[InsertDeliveryTube02] ${label}`, {

      name: object.name,

      uuid: object.uuid,

      parent: object.parent?.name,

      parentUUID: object.parent?.uuid,

      localPosition: object.position.toArray(),

      localScale: object.scale.toArray(),

      worldPosition: worldPosition.toArray(),

      worldScale: worldScale.toArray(),

      rotation: object.rotation.toArray(),

    })

  }

  // ==========================================
  // PARENTING AND ORIGINAL STATE MANAGEMENT
  // ==========================================

  useEffect(() => {

    const model = modelRef?.current

    const deliveryTube = deliveryTubeRef02?.current

    const otherModel = otherModelRef?.current

    if (!model || !deliveryTube || !otherModel) {

      console.warn("One or more model refs are missing", {
        model: !!model,
        deliveryTube: !!deliveryTube,
        otherModel: !!otherModel,
      })

      return
    }

    console.group("[InsertDeliveryTube02] PARENTING EFFECT")

    logTransform("Main model BEFORE parenting", model)

    logTransform("Delivery tube BEFORE parenting", deliveryTube)

    logTransform("Other model BEFORE parenting", otherModel)

    console.log("Reference check:", {
      mainIsDeliveryTube: model === deliveryTube,
      mainIsOtherModel: model === otherModel,
      deliveryTubeIsOtherModel: deliveryTube === otherModel,
    })

    // ==========================================
    // SAVE DELIVERY TUBE ORIGINAL STATE
    // ==========================================

    const originalDeliveryTubeState = {

      parent: deliveryTube.parent,

      position: deliveryTube.position.clone(),

      quaternion: deliveryTube.quaternion.clone(),

      scale: deliveryTube.scale.clone(),

      visible: deliveryTube.visible,

    }

    // ==========================================
    // SAVE OTHER MODEL ORIGINAL STATE
    // ==========================================

    const originalOtherModelState = {

      parent: otherModel.parent,

      position: otherModel.position.clone(),

      quaternion: otherModel.quaternion.clone(),

      scale: otherModel.scale.clone(),

      visible: otherModel.visible,

    }

    // ==========================================
    // SHOW DELIVERY TUBE
    // ==========================================

    deliveryTube.visible = true

    // ==========================================
    // PARENT DELIVERY TUBE TO MAIN MODEL
    // ==========================================

    deliveryTube.removeFromParent()

    model.add(deliveryTube)

    logTransform(
      "Main model AFTER attaching delivery tube",
      model
    )

    logTransform(
      "Delivery tube AFTER parenting",
      deliveryTube
    )

    // ==========================================
    // PARENT OTHER MODEL TO DELIVERY TUBE
    // ==========================================

    otherModel.removeFromParent()

    deliveryTube.add(otherModel)

    model.updateWorldMatrix(true, true)

    logTransform(
      "Main model AFTER attaching other model",
      model
    )

    logTransform(
      "Other model AFTER parenting",
      otherModel
    )

    console.groupEnd()

    // ==========================================
    // CLEANUP ON UNMOUNT
    // ==========================================

    return () => {

      console.group("[InsertDeliveryTube02] CLEANUP")

      logTransform(
        "Main model BEFORE cleanup",
        model
      )

      // ========================================
      // RESTORE OTHER MODEL
      // ========================================

      otherModel.removeFromParent()

      if (originalOtherModelState.parent) {

        originalOtherModelState.parent.add(
          otherModel
        )

      }

      otherModel.position.copy(
        originalOtherModelState.position
      )

      otherModel.quaternion.copy(
        originalOtherModelState.quaternion
      )

      otherModel.scale.copy(
        originalOtherModelState.scale
      )

      otherModel.visible =
        originalOtherModelState.visible

      // ========================================
      // RESTORE DELIVERY TUBE
      // ========================================

      deliveryTube.removeFromParent()

      if (originalDeliveryTubeState.parent) {

        originalDeliveryTubeState.parent.add(
          deliveryTube
        )

      }

      deliveryTube.position.copy(
        originalDeliveryTubeState.position
      )

      deliveryTube.quaternion.copy(
        originalDeliveryTubeState.quaternion
      )

      deliveryTube.scale.copy(
        originalDeliveryTubeState.scale
      )

      deliveryTube.visible =
        originalDeliveryTubeState.visible

      // ========================================
      // UPDATE WORLD MATRICES
      // ========================================

      deliveryTube.updateWorldMatrix(true, true)

      otherModel.updateWorldMatrix(true, true)

      logTransform(
        "Main model AFTER cleanup",
        model
      )

      logTransform(
        "Delivery tube AFTER cleanup",
        deliveryTube
      )

      logTransform(
        "Other model AFTER cleanup",
        otherModel
      )

      console.groupEnd()

    }

  }, [

    modelRef,
    otherModelRef,
    deliveryTubeRef02,

  ])

  // ==========================================
  // UPDATE POSITION AND SCALE
  // ==========================================

  useEffect(() => {

    const model = modelRef?.current

    const deliveryTube = deliveryTubeRef02?.current

    const otherModel = otherModelRef?.current

    if (!model || !deliveryTube || !otherModel) return

    console.group("[InsertDeliveryTube02] TRANSFORM EFFECT")

    console.log("Current parameters:", {

      deliveryTubeXOffset,
      deliveryTubeYOffset,
      deliveryTubeZOffset,

      deliveryTubeXScale,
      deliveryTubeYScale,
      deliveryTubeZScale,

      otherModelXOffset,
      otherModelYOffset,
      otherModelZOffset,

      otherModelXScale,
      otherModelYScale,
      otherModelZScale,

    })

    // Save main model scale for comparison

    const previousMainScale =
      model.scale.clone()

    const previousMainWorldScale =
      model.getWorldScale(new THREE.Vector3())

    logTransform(
      "Main model BEFORE transform updates",
      model
    )

    // ==========================================
    // UPDATE DELIVERY TUBE POSITION
    // ==========================================

    deliveryTube.position.set(
      deliveryTubeXOffset,
      deliveryTubeYOffset,
      deliveryTubeZOffset
    )

    logTransform(
      "Main model AFTER delivery tube position",
      model
    )

    logTransform(
      "Delivery tube AFTER position update",
      deliveryTube
    )

    // ==========================================
    // UPDATE DELIVERY TUBE SCALE
    // ==========================================

    deliveryTube.scale.set(
      deliveryTubeXScale,
      deliveryTubeYScale,
      deliveryTubeZScale
    )

    logTransform(
      "Main model AFTER delivery tube scale",
      model
    )

    // ==========================================
    // UPDATE OTHER MODEL POSITION
    // ==========================================

    otherModel.position.set(
      otherModelXOffset,
      otherModelYOffset,
      otherModelZOffset
    )

    logTransform(
      "Main model AFTER other model position",
      model
    )

    // ==========================================
    // UPDATE OTHER MODEL SCALE
    // ==========================================

    otherModel.scale.set(
      otherModelXScale,
      otherModelYScale,
      otherModelZScale
    )

    logTransform(
      "Main model AFTER other model scale",
      model
    )

    // ==========================================
    // UPDATE WORLD MATRICES
    // ==========================================

    model.updateWorldMatrix(true, true)

    logTransform(
      "Main model FINAL",
      model
    )

    logTransform(
      "Delivery tube FINAL",
      deliveryTube
    )

    logTransform(
      "Other model FINAL",
      otherModel
    )

    // ==========================================
    // CHECK MAIN MODEL LOCAL SCALE
    // ==========================================

    if (!previousMainScale.equals(model.scale)) {

      console.error("MAIN MODEL LOCAL SCALE CHANGED!", {

        before: previousMainScale.toArray(),

        after: model.scale.toArray(),

      })

    } else {

      console.log("Main model local scale unchanged.")

    }

    // ==========================================
    // CHECK MAIN MODEL WORLD SCALE
    // ==========================================

    const currentMainWorldScale =
      model.getWorldScale(new THREE.Vector3())

    if (
      previousMainWorldScale.distanceTo(
        currentMainWorldScale
      ) > 0.00001
    ) {

      console.error("MAIN MODEL WORLD SCALE CHANGED!", {

        before: previousMainWorldScale.toArray(),

        after: currentMainWorldScale.toArray(),

      })

    } else {

      console.log("Main model world scale unchanged.")

    }

    console.groupEnd()

    // ==========================================
    // CHECK NEXT ANIMATION FRAME
    // ==========================================

    const frameId = requestAnimationFrame(() => {

      console.group("[InsertDeliveryTube02] NEXT FRAME")

      logTransform("Main model NEXT FRAME", model)

      logTransform("Delivery tube NEXT FRAME", deliveryTube)

      logTransform("Other model NEXT FRAME", otherModel)

      if (!previousMainScale.equals(model.scale)) {

        console.error(
          "MAIN MODEL LOCAL SCALE DIFFERS ON NEXT FRAME!",
          {
            before: previousMainScale.toArray(),
            after: model.scale.toArray(),
          }
        )

      }

      const nextWorldScale =
        model.getWorldScale(new THREE.Vector3())

      if (
        previousMainWorldScale.distanceTo(
          nextWorldScale
        ) > 0.00001
      ) {

        console.error(
          "MAIN MODEL WORLD SCALE DIFFERS ON NEXT FRAME!",
          {
            before: previousMainWorldScale.toArray(),
            after: nextWorldScale.toArray(),
          }
        )

      }

      console.groupEnd()

    })

    return () => {
      cancelAnimationFrame(frameId)
    }

  }, [

    modelRef,
    otherModelRef,
    deliveryTubeRef02,

    deliveryTubeXScale,
    deliveryTubeYScale,
    deliveryTubeZScale,

    deliveryTubeXOffset,
    deliveryTubeYOffset,
    deliveryTubeZOffset,

    otherModelXScale,
    otherModelYScale,
    otherModelZScale,

    otherModelXOffset,
    otherModelYOffset,
    otherModelZOffset,

  ])

  return null
}

export default InsertDeliveryTube02