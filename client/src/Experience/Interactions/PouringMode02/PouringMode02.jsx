import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import {
  useFrame,
} from "@react-three/fiber"

import * as THREE from "three"

import PourFromModel from "../Pouring/PourFromModel/PourFromModel"

import {
  InteractionContext,
} from "../../../Contexts/InteractionContext/InteractionContext"

import {
  ModelContext,
} from "../../../Contexts/ModelContext/ModelContext"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import PourPowderFromTestube from "../PourPowderFromTestube/PourPowderFromTestube"
import PourFromGraduatedCylinder from "../Pouring/PourFromGraduatedCylinder/PourFromGraduatedCylinder"

const PouringMode02 = ({
pourModelRef,
  receiveModelRef,
  receiveModelBaseX = 0.7,
  hand,

  // Desktop pour model offse
  pourModelXOffset = 0,
  pourModelYOffset = 0,
  pourModelZOffset = 0,

  pourModelScale = 1,

  // Desktop pour model rotation
  pourModelXRotation = 0,
  pourModelYRotation = 0,
  pourModelZRotation = 0,

  // Desktop receiving model offsets
  receiveModelXOffset = 0,
  receiveModelYOffset = 0,
  receiveModelZOffset = 0,

  receiveModelScale = 1,

  // ==========================================
  // MOBILE PARAMETERS
  // ==========================================

  mobileReceiveModelBaseX = receiveModelBaseX,

  mobilePourModelXOffset = pourModelXOffset,
  mobilePourModelYOffset = pourModelYOffset,
  mobilePourModelZOffset = pourModelZOffset,

  mobilePourModelScale = pourModelScale,

  mobilePourModelXRotation = pourModelXRotation,
  mobilePourModelYRotation = pourModelYRotation,
  mobilePourModelZRotation = pourModelZRotation,

  mobileReceiveModelXOffset = receiveModelXOffset,
  mobileReceiveModelYOffset = receiveModelYOffset,
  mobileReceiveModelZOffset = receiveModelZOffset,

  mobileReceiveModelScale = receiveModelScale,

  // Existing scroll rotation settings
  maximumRotation = Math.PI / 5,
  rotationSpeed = 0.15,
}) => {
  const rotationZRef =
    useRef(0)

  const baseRotationRef =
    useRef(
      new THREE.Euler()
    )

  const isReadyRef =
    useRef(false)

  const [isPouring,setIsPouring] = useState(false)

  const {selectedLeftHand,selectedRightHand,isPottasiumCarobnateInTestube01,
      isTouchDevice,mobilePour,setMobilePour,setShowMobilePourButton
  } = useContext(InteractionContext)

  const {conicalBeakerRef02,graduatedBeakerRef,roundBeakerRef,testube01Ref,testube02Ref,testube04Ref,waterBottleRef,
    volumetricRef,testube05Ref,testube06Ref,normalBeakerRef,mainBuiretteRef,kettleRef,testube03Ref,boilingTube01Ref} = useContext(
    ModelContext
  )

  const {selectedLesson,lessonStep} = useContext(MainGuidelineContext)

  console.log("PouringMode02")
// ==========================================
// DEVICE SPECIFIC PARAMETERS
// ==========================================

const activeReceiveModelBaseX = isTouchDevice
  ? mobileReceiveModelBaseX
  : receiveModelBaseX

const activePourModelXOffset = isTouchDevice
  ? mobilePourModelXOffset
  : pourModelXOffset

const activePourModelYOffset = isTouchDevice
  ? mobilePourModelYOffset
  : pourModelYOffset

const activePourModelZOffset = isTouchDevice
  ? mobilePourModelZOffset
  : pourModelZOffset

const activePourModelScale = isTouchDevice
  ? mobilePourModelScale
  : pourModelScale

const activePourModelXRotation = isTouchDevice
  ? mobilePourModelXRotation
  : pourModelXRotation

const activePourModelYRotation = isTouchDevice
  ? mobilePourModelYRotation
  : pourModelYRotation

const activePourModelZRotation = isTouchDevice
  ? mobilePourModelZRotation
  : pourModelZRotation

const activeReceiveModelXOffset = isTouchDevice
  ? mobileReceiveModelXOffset
  : receiveModelXOffset

const activeReceiveModelYOffset = isTouchDevice
  ? mobileReceiveModelYOffset
  : receiveModelYOffset

const activeReceiveModelZOffset = isTouchDevice
  ? mobileReceiveModelZOffset
  : receiveModelZOffset

const activeReceiveModelScale = isTouchDevice
  ? mobileReceiveModelScale
  : receiveModelScale

  // ==========================================
  // POSITION AND SCALE MODELS
  // ==========================================

  useLayoutEffect(() => {
    const pourModel =
      pourModelRef?.current

    const receiveModel =
      receiveModelRef?.current

    if (!pourModel || !receiveModel) {
      console.log(
        "Pouring or receiving model was not found"
      )

      return
    }

    if (pourModel === receiveModel) {
      console.log(
        "Pouring and receiving models cannot be the same"
      )

      return
    }

    const pourParent =
      pourModel.parent

    const receiveParent =
      receiveModel.parent

    if (!pourParent || !receiveParent) {
      console.log(
        "Both models must have a parent"
      )

      return
    }

    // ========================================
    // SAVE POUR MODEL STATE
    // ========================================

    const originalPourState = {
      parent:
        pourParent,

      position:
        pourModel.position.clone(),

      quaternion:
        pourModel.quaternion.clone(),

      scale:
        pourModel.scale.clone(),

      visible:
        pourModel.visible,

      matrixAutoUpdate:
        pourModel.matrixAutoUpdate,
    }

    // ========================================
    // SAVE RECEIVE MODEL STATE
    // ========================================

    const originalReceiveState = {
      parent:
        receiveParent,

      position:
        receiveModel.position.clone(),

      quaternion:
        receiveModel.quaternion.clone(),

      scale:
        receiveModel.scale.clone(),

      visible:
        receiveModel.visible,

      matrixAutoUpdate:
        receiveModel.matrixAutoUpdate,
    }

    // ========================================
    // FIND AND HIDE POUR-MODEL BUNGS
    // ========================================

    const bungChildren = []

    pourModel.traverse((child) => {
      const childName =
        child.name?.toLowerCase() || ""

      if (
        childName.includes("bung")
      ) {
        bungChildren.push(child)

        child.visible = false

        console.log(
          "Hidden bung:",
          child.name
        )
      }
    })

    // ========================================
    // FIND RECEIVING MODEL MOUTH
    // ========================================

    let mouth = null

    receiveModel.traverse((child) => {
      if (mouth) return

      const childName =
        child.name?.toLowerCase() || ""

      if (
        childName.includes("mouth")
      ) {
        mouth = child
      }
    })

    if (!mouth) {
      console.log(
        "A child containing 'mouth' was not found"
      )

      // Restore bung visibility because
      // the effect cannot continue.
      bungChildren.forEach((child) => {
        child.visible = true
      })

      return
    }

    pourModel.matrixAutoUpdate = true
    receiveModel.matrixAutoUpdate = true

    // ========================================
    // POSITION AND SCALE RECEIVE MODEL
    // ========================================

// ========================================
// POSITION AND SCALE RECEIVE MODEL
// ========================================

receiveModel.position.set(
  activeReceiveModelBaseX +
    activeReceiveModelXOffset,

  originalReceiveState.position.y +
    activeReceiveModelYOffset,

  originalReceiveState.position.z +
    activeReceiveModelZOffset
)

receiveModel.scale.copy(
  originalReceiveState.scale
)

receiveModel.scale.multiplyScalar(
  activeReceiveModelScale
)

receiveModel.updateMatrix()
receiveModel.updateMatrixWorld(true)

mouth.updateMatrixWorld(true)

    // ========================================
    // COPY MOUTH POSITION
    // ========================================

    const mouthWorldPosition =
      new THREE.Vector3()

    mouth.getWorldPosition(
      mouthWorldPosition
    )

    pourParent.updateMatrixWorld(true)

    // Convert the mouth world position into
    // the pour model parent's local space.
    const mouthLocalPosition =
      pourParent.worldToLocal(
        mouthWorldPosition.clone()
      )

    // Keep the pour model's original parent.
    // It is not attached to the mouth.
    pourModel.position.set(
      mouthLocalPosition.x +
        activePourModelXOffset,

      mouthLocalPosition.y +
        activePourModelYOffset,

      mouthLocalPosition.z +
        activePourModelZOffset
    )

    // ========================================
    // SCALE POUR MODEL
    // ========================================

    pourModel.scale.copy(
      originalPourState.scale
    )

    pourModel.scale.multiplyScalar(
      activePourModelScale
    )

    // ========================================
    // APPLY FIXED ROTATION
    // ========================================
    pourModel.quaternion.copy(
      originalPourState.quaternion
    )

    pourModel.rotation.x +=
      activePourModelXRotation

    pourModel.rotation.y +=
      activePourModelYRotation

    pourModel.rotation.z +=
      activePourModelZRotation

    pourModel.updateMatrix()
    pourModel.updateMatrixWorld(true)

    // Save the rotation before applying
    // the scroll-controlled rotation.
    baseRotationRef.current.copy(
      pourModel.rotation
    )

    rotationZRef.current = 0
    isReadyRef.current = true

    setIsPouring(false)
    setMobilePour(false)
    setShowMobilePourButton(true)

    console.log(
      "Pour model moved to mouth position:",
      mouth.name
    )

    // ========================================
    // CLEANUP
    // ========================================

    return () => {
      isReadyRef.current = false
      rotationZRef.current = 0
      setShowMobilePourButton(false)
      setMobilePour(false)
        if (
          ![12, 12.1, 12.2].includes(
            selectedLesson
          )
        ) {
          bungChildren.forEach((child) => {
            child.visible = true

            console.log(
              "Restored bung:",
              child.name
            )
          })
        }

      // Restore pour model parent if another
      // component changed it.
      if (
        originalPourState.parent &&
        pourModel.parent !==
          originalPourState.parent
      ) {
        originalPourState.parent.add(
          pourModel
        )
      }

      // Restore receive model parent if another
      // component changed it.
      if (
        originalReceiveState.parent &&
        receiveModel.parent !==
          originalReceiveState.parent
      ) {
        originalReceiveState.parent.add(
          receiveModel
        )
      }

      // Restore pour model completely.
      pourModel.position.copy(
        originalPourState.position
      )

      pourModel.quaternion.copy(
        originalPourState.quaternion
      )

      pourModel.scale.copy(
        originalPourState.scale
      )

      pourModel.visible =
        originalPourState.visible

      pourModel.matrixAutoUpdate =
        originalPourState.matrixAutoUpdate

      // Restore receiving model completely.
      receiveModel.position.copy(
        originalReceiveState.position
      )

      receiveModel.quaternion.copy(
        originalReceiveState.quaternion
      )

      receiveModel.scale.copy(
        originalReceiveState.scale
      )

      receiveModel.visible =
        originalReceiveState.visible

      receiveModel.matrixAutoUpdate =
        originalReceiveState.matrixAutoUpdate

      pourModel.updateMatrix()
      pourModel.updateMatrixWorld(true)

      receiveModel.updateMatrix()
      receiveModel.updateMatrixWorld(true)
    }
  }, [
  pourModelRef,
  receiveModelRef,

  activeReceiveModelBaseX,

  activePourModelXOffset,
  activePourModelYOffset,
  activePourModelZOffset,
  activePourModelScale,

  activePourModelXRotation,
  activePourModelYRotation,
  activePourModelZRotation,

  activeReceiveModelXOffset,
  activeReceiveModelYOffset,
  activeReceiveModelZOffset,
  activeReceiveModelScale,
  ])

  // ==========================================
  // MOUSE-WHEEL ROTATION
  // ==========================================

  useEffect(() => {
      if (isTouchDevice) return

    const handleWheel = (event) => {
      if (
        !isReadyRef.current ||
        !pourModelRef?.current
      ) {
        return
      }

      event.preventDefault()

      if (event.deltaY > 0) {
        rotationZRef.current =
          Math.min(
            rotationZRef.current +
              rotationSpeed,

            maximumRotation
          )
      }

      if (event.deltaY < 0) {
        rotationZRef.current =
          Math.max(
            rotationZRef.current -
              rotationSpeed,

            0
          )
      }

      const isFullyRotated =
        rotationZRef.current >=
        maximumRotation - 0.001

      setIsPouring(
        isFullyRotated
      )
    }

    window.addEventListener(
      "wheel",
      handleWheel,
      {
        passive: false,
      }
    )

    return () => {
      window.removeEventListener(
        "wheel",
        handleWheel
      )
    }
  }, [
    pourModelRef,
    maximumRotation,
    rotationSpeed,isTouchDevice
  ])

  // ==========================================
  // APPLY SCROLL ROTATION
  // ==========================================

useFrame((_, delta) => {

  const pourModel =
    pourModelRef?.current

  if (
    !pourModel ||
    !isReadyRef.current
  ) {
    return
  }

  // ==========================================
  // MOBILE POURING ROTATION
  // ==========================================

  if (
    isTouchDevice &&
    mobilePour &&
    !isPouring
  ) {

    rotationZRef.current =
      Math.min(
        rotationZRef.current +
          rotationSpeed * delta * 10,

        maximumRotation
      )

    if (
      rotationZRef.current >=
      maximumRotation - 0.001
    ) {

      rotationZRef.current =
        maximumRotation

      setIsPouring(true)

      setShowMobilePourButton(false)

      setMobilePour(false)

    }

  }

  // ==========================================
  // APPLY ROTATION
  // ==========================================

  const handRotationDirection =
    hand?.toLowerCase() === "left"
      ? -1
      : 1

  pourModel.rotation.set(
    baseRotationRef.current.x,

    baseRotationRef.current.y,

    baseRotationRef.current.z +
      rotationZRef.current *
        handRotationDirection
  )

  pourModel.updateMatrixWorld(true)

})

  return (
    <>

      {selectedLesson === 16.2 &&
        [36, 42,48].includes(lessonStep) &&
        selectedLeftHand?.name === (lessonStep === 36 ? "main-testube-01" : lessonStep === 48 ? "main-testube-03" :"main-testube-02") &&
        selectedRightHand?.name === (lessonStep === 36 ? "main-testube-04" :lessonStep === 48 ? "main-testube-06"  : "main-testube-05") && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={lessonStep === 36 ?  testube04Ref :lessonStep === 48? testube06Ref  : testube05Ref}
            otherModelRef={lessonStep === 36 ? testube01Ref :lessonStep === 48? testube03Ref :  testube02Ref}
            modelLiquidEndScale={0}
            otherLiquidEndScale={lessonStep === 36 ? 25 : lessonStep === 48 ? 103 : 103}
            otherLiquidColor="#ffffff"
            speed={35}
            pourScale={10}
          />
      )}


      {selectedLesson === 10.5 &&
        [102, 109,116].includes(lessonStep) &&
        selectedLeftHand?.name === (lessonStep === 102 ? "main-testube-01" : lessonStep === 116 ? "main-testube-03" :"main-testube-02") &&
        selectedRightHand?.name === (lessonStep === 102 ? "main-testube-04" :lessonStep === 116 ? "main-testube-06"  : "main-testube-05") && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={lessonStep === 102 ?  testube04Ref :lessonStep === 116? testube06Ref  : testube05Ref}
            otherModelRef={lessonStep === 102 ? testube01Ref :lessonStep === 116? testube03Ref :  testube02Ref}
            modelLiquidEndScale={0}
            otherLiquidEndScale={lessonStep === 102 ? 25 : lessonStep === 116 ? 103 : 103}
            otherLiquidColor="#ffffff"
            speed={35}
            pourScale={10}
          />
      )}

      {selectedLeftHand?.name ===
        "main-Conical-Flask-02" &&
        selectedRightHand?.name ===
          "main-Round-bottom-flask" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
              conicalBeakerRef02
            }
            otherModelRef={
              roundBeakerRef
            }
            modelLiquidEndScale={0.1}
            otherLiquidEndScale={1}
            otherLiquidColor = {"#F4D35E"}
          />
        )}

      {selectedLeftHand?.name ===
        "main-Conical-Flask-02" &&
        selectedRightHand?.name ===
          "main-testube-01" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
              conicalBeakerRef02
            }
            otherModelRef={
              testube01Ref
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={11.4}
            otherLiquidColor = {"#ffffff"}
            speed={15}
          />
        )}

      {selectedLeftHand?.name ===
        "main-testube-02" &&
        selectedRightHand?.name ===
          "main-graduated-cylinder" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
              graduatedBeakerRef
            }
            otherModelRef={
              testube02Ref
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={39}
            otherLiquidColor = {"#ffffff"}
            speed={15}
             pourScale = {1}
          />
        )}

      {selectedLeftHand?.name ===
        "water-bottle" &&
        selectedRightHand?.name ===
          "volumetric-flask" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
              waterBottleRef
            }
            otherModelRef={
              volumetricRef
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={1}
            otherLiquidColor = {"#ffffff"}
            speed={15}
             pourScale = {1}
          />
        )}

      {selectedLesson==12.1 && lessonStep===28 &&selectedLeftHand?.name ===
        "main-normal-beaker" &&
        selectedRightHand?.name ===
          "volumetric-flask" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
              normalBeakerRef
            }
            otherModelRef={
              volumetricRef
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={0.4}
            otherLiquidColor = {"#ffffff"}
            speed={35}
             pourScale = {10}
          />
        )}

      {selectedLesson==12.1 && lessonStep===34 &&selectedLeftHand?.name ===
        "main-normal-beaker" &&
        selectedRightHand?.name ===
          "volumetric-flask" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
              normalBeakerRef
            }
            otherModelRef={
              volumetricRef
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={0.6}
            otherLiquidColor = {"#ffffff"}
            speed={35}
            pourScale = {10}
          />
        )}

      {selectedLesson==12.1 && lessonStep===40 &&selectedLeftHand?.name ===
        "main-normal-beaker" &&
        selectedRightHand?.name ===
          "volumetric-flask" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
              normalBeakerRef
            }
            otherModelRef={
              volumetricRef
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={0.8}
            otherLiquidColor = {"#ffffff"}
            speed={35}
            pourScale = {10}
          />
        )}


      {hand === "right" &&
        selectedRightHand?.name ===
          "main-testube-01" && ![14.3].includes(selectedLesson) &&
        isPottasiumCarobnateInTestube01 && (
          <PourPowderFromTestube
            isPouring={isPouring}
            model={
              testube01Ref.current
            }
          />
        )}  
        
      {selectedLesson ==14 && lessonStep===8 && hand === "right" &&
        selectedRightHand?.name ===
          "main-graduated-cylinder" && (
          <PourFromGraduatedCylinder
            isPouring={isPouring}
            otherModelRef={conicalBeakerRef02}
            otherModelAmount={0.3}
            speed={0.2}
            otherModelColor={"#f8fafc"}     
            otherModelOpacity={0.2}       
          />
        )}

      {selectedLesson ==14 &&  lessonStep===13 && hand === "right" &&
        selectedRightHand?.name ===
          "main-graduated-cylinder" && (
          <PourFromGraduatedCylinder
            isPouring={isPouring}
            otherModelRef={conicalBeakerRef02}
            otherModelAmount={0.6}
            speed={0.2}
            otherModelColor={"#f8fafc"}     
            otherModelOpacity={0.25}       
          />
        )}




      {selectedLesson==12.2 && lessonStep===57 &&selectedLeftHand?.name ===
        "main-buirette" &&
        selectedRightHand?.name ===
          "volumetric-flask" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
               volumetricRef
            }
            otherModelRef={
              mainBuiretteRef
            }
            modelLiquidEndScale={0.6}
            otherLiquidEndScale={1}
            otherLiquidColor = {"#ffffff"}
            speed={3}
            pourScale = {1}
            liquidSpeed={0.25}
          />
        )}


      {selectedLesson==15 && lessonStep===11 &&selectedLeftHand?.name ===
        "water-bottle" &&
        selectedRightHand?.name ===
          "main-normal-beaker" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
               waterBottleRef
            }
            otherModelRef={
              normalBeakerRef
            }
            modelLiquidEndScale={0.2}
            otherLiquidEndScale={0.6}
            otherLiquidColor = {"#ffffff"}
            speed={6}
            pourScale = {2.5}
            liquidSpeed={0.25}
          />
        )}

      {selectedLesson==10 && lessonStep===6 &&selectedLeftHand?.name ===
        "main-normal-beaker" &&
        selectedRightHand?.name ===
          "kettle" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
               kettleRef
            }
            otherModelRef={
              normalBeakerRef
            }
            modelLiquidEndScale={0.2}
            otherLiquidEndScale={0.6}
            otherLiquidColor = {"#0073a0"}
            speed={106}
            pourScale = {44.5}
            liquidSpeed={0.25}
            
          />
        )}

      {selectedLesson==10 && lessonStep===23 && selectedLeftHand?.name ===
        "main-testube-01" &&
        selectedRightHand?.name ===
          "main-graduated-cylinder" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
               graduatedBeakerRef
            }
            otherModelRef={
              testube01Ref
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={15.3099}
            otherLiquidColor = {"#f3f4f6"}
            speed={10}
            pourScale = {1}
            liquidSpeed={0.25}
            
          />
        )}  

      {selectedLesson==10 && lessonStep===36 && selectedLeftHand?.name ===
        "main-testube-03" &&
        selectedRightHand?.name ===
          "main-graduated-cylinder" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
               graduatedBeakerRef
            }
            otherModelRef={
              testube03Ref
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={68.5576}
            otherLiquidColor = {"#f3f4f6"}
            speed={10}
            pourScale = {1}
            liquidSpeed={0.25}
            
          />
        )} 
      {selectedLesson==10.4 && lessonStep===83 && selectedLeftHand?.name ===
        "main-testube-04" &&
        selectedRightHand?.name ===
          "main-graduated-cylinder" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
               graduatedBeakerRef
            }
            otherModelRef={
              testube04Ref
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={35.7747}
            otherLiquidColor = {"#f3f4f6"}
            speed={10}
            pourScale = {1}
            liquidSpeed={0.25}
            
          />
        )} 


      {selectedLesson==10.4 && lessonStep===88 && selectedLeftHand?.name ===
        "main-testube-05" &&
        selectedRightHand?.name ===
          "main-graduated-cylinder" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
               graduatedBeakerRef
            }
            otherModelRef={
              testube05Ref
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={35.7747}
            otherLiquidColor = {"#f3f4f6"}
            speed={10}
            pourScale = {1}
            liquidSpeed={0.25}
            
          />
        )} 

      {selectedLesson==10.4 && lessonStep===93 && selectedLeftHand?.name ===
        "main-testube-06" &&
        selectedRightHand?.name ===
          "main-graduated-cylinder" && (
          <PourFromModel
            isPouring={isPouring}
            modelRef={
               graduatedBeakerRef
            }
            otherModelRef={
              testube06Ref
            }
            modelLiquidEndScale={0}
            otherLiquidEndScale={35.7747}
            otherLiquidColor = {"#f3f4f6"}
            speed={10}
            pourScale = {1}
            liquidSpeed={0.25}
            
          />
        )} 

      {selectedLesson ==13 && hand === "right" &&
        selectedRightHand?.name ===
          "main-graduated-cylinder" && (
          <PourFromGraduatedCylinder
            isPouring={isPouring}
            otherModelRef={boilingTube01Ref}
            otherModelAmount={0.6}
            speed={0.2}
            otherModelColor={"#f8fafc"}     
            otherModelOpacity={0.25}       
          />
        )}



        
    </>
  )
}

export default PouringMode02