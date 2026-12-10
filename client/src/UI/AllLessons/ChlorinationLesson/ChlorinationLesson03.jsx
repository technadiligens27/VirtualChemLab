import {
  useContext,
  useEffect,
  useRef,
} from "react"

import {
  MainGuidelineContext,
} from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

import {
  InteractionContext,
} from "../../../Contexts/InteractionContext/InteractionContext"

import {
  ModelContext,
} from "../../../Contexts/ModelContext/ModelContext"
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox"
import ChlorinationLesson05 from "./ChlorinationLesson05"
import ChlorinationLesson04 from "./ChlorinationLesson04"
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines"
import {chlorinationGuidelineData} from "../../Data/chlorinationLessonData/chlorinationLessonData.jsx"
import ChlorinationLiveDataPanel from "./ChlorinationLiveDataPanel/ChlorinationLiveDataPanel.jsx"
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx"
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx"

const ChlorinationLesson03 = () => {
  const { selectedLesson,setLessonStep,setSafetyStep,lessonStep } = useContext(MainGuidelineContext)

  const {setSelectedRightHand,setSelectedLeftHand,selectedLeftHand,selectedRightHand,setIsClampTestube,setIsClampInCenter,
    setIsModelCentre,setIsPourModeDeliveryTube,isTouchDevice,setMobileSwirl,setIsPouring} = useContext(InteractionContext)

  const {
    graduatedBeakerRef,
    conicalBeakerRef02,
    conicalBeakerRef,

    seperatingFunnelRef,
    pipetteRef,

    gogglesRef,
    gloverightRef,graduatedBeaker50OriginalStateRef,
    gloveleftRef,potassiumHydrogenCarbonateRef
  } = useContext(ModelContext)

  // =============================================
  // INITIALIZE LESSON
  // =============================================

  useEffect(() => {
    if (selectedLesson !== 14.2) {
      return
    }

    setSafetyStep(4)
    setLessonStep(65)
    setIsClampTestube(true)
    setIsClampInCenter(true)
    setIsModelCentre(true)
  }, [
    selectedLesson,
    setSafetyStep,
    setLessonStep,
    setIsClampInCenter,
    setIsClampTestube,
  ])

  // =============================================
  // MODEL VISIBILITY
  // =============================================

  useEffect(() => {
    if (selectedLesson !== 14.2) {
      return
    }

    if (conicalBeakerRef02?.current) {
      conicalBeakerRef02.current.visible =
        true
    }

    if (conicalBeakerRef?.current) {
      conicalBeakerRef.current.visible =
        false
    }

    if (graduatedBeakerRef?.current) {
      graduatedBeakerRef.current.visible =
        true
    }

    if (seperatingFunnelRef?.current) {
      seperatingFunnelRef.current.visible =
        true
    }

    if (pipetteRef?.current) {
      pipetteRef.current.visible =
        false
    }

    if (gogglesRef?.current) {
      gogglesRef.current.visible =
        false
    }

    if (gloverightRef?.current) {
      gloverightRef.current.visible =
        false
    }

    if (gloveleftRef?.current) {
      gloveleftRef.current.visible =
        false
    }
  }, [
    selectedLesson,
    conicalBeakerRef02,
    conicalBeakerRef,
    graduatedBeakerRef,
    seperatingFunnelRef,
    pipetteRef,
    gogglesRef,
    gloverightRef,
    gloveleftRef,
  ])

  // =============================================
  // EMPTY CONICAL FLASK
  // =============================================

  useEffect(() => {
    if (
      selectedLesson !== 14.2 ||
      !conicalBeakerRef02?.current
    ) {
      return
    }

    const conicalBeaker02 =
      conicalBeakerRef02.current

    conicalBeaker02.visible = true

    conicalBeaker02.traverse(
      (child) => {
        const name =
          child.name?.toLowerCase() ||
          ""

        if (!name.includes("liquid")) {
          return
        }

        child.visible = false

        /*
         * Only reduce Y so the liquid can
         * be filled again later.
         */
        child.scale.y = 0

        child.updateMatrixWorld(true)
      }
    )

    conicalBeaker02.updateMatrixWorld(
      true
    )
  }, [
    selectedLesson,
    conicalBeakerRef02,
  ])

  // =============================================
  // GRADUATED CYLINDER LIQUID
  // =============================================

  useEffect(() => {
    if (selectedLesson !== 14.2 || !graduatedBeakerRef?.current ) {
      return
    }
    const graduatedBeaker = graduatedBeakerRef.current
    graduatedBeaker.visible = true

    graduatedBeaker.traverse(
      (child) => {
        if (!child.isMesh) {
          return
        }

        const name =
          child.name?.toLowerCase() ||
          ""

        if (!name.includes("liquid")) {
          return
        }

        child.visible = true
        child.frustumCulled = false

        child.scale.x = 1
        child.scale.y = 0.344131
        child.scale.z = 1

        const updateMaterial = (
          material
        ) => {
          if (!material) {
            return material
          }

          const clonedMaterial =
            material.clone()

          clonedMaterial.color?.set(
            "#f5fbff"
          )

          clonedMaterial.transparent =
            true

          clonedMaterial.opacity = 0.38
          clonedMaterial.depthWrite =
            false

          if (
            "roughness" in
            clonedMaterial
          ) {
            clonedMaterial.roughness =
              0.1
          }

          if (
            "metalness" in
            clonedMaterial
          ) {
            clonedMaterial.metalness =
              0
          }

          if (
            "transmission" in
            clonedMaterial
          ) {
            clonedMaterial.transmission =
              0.3
          }

          if (
            "thickness" in
            clonedMaterial
          ) {
            clonedMaterial.thickness =
              0.2
          }

          clonedMaterial.needsUpdate =
            true

          return clonedMaterial
        }

        if (
          Array.isArray(child.material)
        ) {
          child.material =
            child.material.map(
              updateMaterial
            )
        } else if (child.material) {
          child.material =
            updateMaterial(
              child.material
            )
        }

        child.updateMatrixWorld(true)
      }
    )

    graduatedBeaker.updateMatrixWorld(
      true
    )
  }, [
    selectedLesson,
    graduatedBeakerRef,
  ])

  // =============================================
  // SEPARATING FUNNEL LIQUIDS
  // =============================================

  useEffect(() => {
    if (
      selectedLesson !== 14.2 ||
      !seperatingFunnelRef?.current
    ) {
      return
    }

    const separatingFunnel =
      seperatingFunnelRef.current

    separatingFunnel.visible = true

    separatingFunnel.traverse(
      (child) => {
        if (!child.isMesh) {
          return
        }

        const normalizedName =
          (
            child.name?.toLowerCase() ||
            ""
          ).replace(/[-_\s]/g, "")

        const isUpperLiquid =
          normalizedName.includes(
            "separatingfunnelliquidupper"
          )

        const isBottomLiquid =
          normalizedName.includes(
            "separatingfunnelliquidbottom"
          )

        if (
          !isUpperLiquid &&
          !isBottomLiquid
        ) {
          return
        }

        child.visible = true
        child.frustumCulled = false
        child.scale.set(0.7, 0.7, 0.7)

        // Directly assign the layer colour.
        const liquidColor =
          isUpperLiquid
            ? "#F4D35E"
            : "#F4D35E"

        const updateMaterial = (
          material
        ) => {
          if (!material) {
            return material
          }

          const clonedMaterial =
            material.clone()

          clonedMaterial.color?.set(
            liquidColor
          )

          clonedMaterial.transparent =
            true

          clonedMaterial.opacity = 0.35
          clonedMaterial.depthWrite =
            false

          if (
            "roughness" in
            clonedMaterial
          ) {
            clonedMaterial.roughness =
              0.1
          }

          if (
            "metalness" in
            clonedMaterial
          ) {
            clonedMaterial.metalness =
              0
          }

          clonedMaterial.needsUpdate =
            true

          return clonedMaterial
        }

        if (
          Array.isArray(child.material)
        ) {
          child.material =
            child.material.map(
              updateMaterial
            )
        } else if (child.material) {
          child.material =
            updateMaterial(
              child.material
            )
        }

        /*
         * Ensure every group containing the
         * liquid is visible.
         */
        let currentParent =
          child.parent

        while (
          currentParent &&
          currentParent !==
            separatingFunnel
        ) {
          currentParent.visible = true

          currentParent =
            currentParent.parent
        }

        child.updateMatrixWorld(true)
      }
    )

    separatingFunnel.updateMatrixWorld(
      true
    )
  }, [
    selectedLesson,
    seperatingFunnelRef,
  ])

  // =============================================
  // CONICAL FLASK — LEFT HAND
  // =============================================

  useEffect(() => {
    if (
      selectedLesson !== 14.2 ||
      !conicalBeakerRef02?.current
    ) {
      return
    }

    if (
      selectedLeftHand?.name ===
      "main-Conical-Flask-02"
    ) {
      return
    }

    const conicalBeaker02 =
      conicalBeakerRef02.current

    setSelectedLeftHand({
      hand: "left",

      name:
        "main-Conical-Flask-02",

      ref: conicalBeakerRef02,

      originalParent:
        conicalBeaker02.parent,

      originalPosition:
        conicalBeaker02.position.clone(),

      originalRotation:
        conicalBeaker02.rotation.clone(),

      originalScale:
        conicalBeaker02.scale.clone(),
    })
  }, [
    selectedLesson,
    conicalBeakerRef02,
    setSelectedLeftHand,
  ])

// =============================================
// MEASURING CYLINDER — RIGHT HAND
// =============================================

useEffect(() => {
  if (selectedLesson !== 14.2) {
    return
  }

  if (
    !graduatedBeakerRef?.current ||
    !graduatedBeaker50OriginalStateRef?.current
  ) {
    return
  }

  const original =
    graduatedBeaker50OriginalStateRef.current

  setSelectedRightHand({
    hand: "right",

    name:
      "main-graduated-cylinder",

    ref:
      graduatedBeakerRef,

    originalParent:
      original.parent,

    originalPosition:
      original.position.clone(),

    originalRotation:
      original.rotation.clone(),

    originalScale:
      original.scale.clone(),
  })
}, [
  selectedLesson,
  graduatedBeakerRef,
  graduatedBeaker50OriginalStateRef,
  setSelectedRightHand,
])

      useEffect(()=>{
            if(potassiumHydrogenCarbonateRef.current){
                if(selectedLesson==14.2 && lessonStep>=64){
                    potassiumHydrogenCarbonateRef.current.visible=false
                }
            }
        },[potassiumHydrogenCarbonateRef,selectedLesson,lessonStep])

    useEffect(()=>{
      if(lessonStep==69){
        setIsPourModeDeliveryTube(false)
      }
   },[lessonStep])
  return (
        <>

            {lessonStep >=65 && lessonStep <80 && (<SulfamicGuidelines autoSlide={false} guidelineData={chlorinationGuidelineData[13]}/>)}


            {lessonStep ==65 && <DialogBox text={
                <>
                   Click the <strong>Clamp</strong> and select <strong>Add Funnel</strong>
                </>
            }   />}
            {lessonStep ==66 && <DialogBox text={
                <>
                   Now Click <strong>Held Measuring Cylinder</strong> and select <strong>Pour Mode</strong>
                </>
            }   />}

            {lessonStep ==67 && !isTouchDevice && <DialogBox text={
                <>
                   <strong>Scroll Down</strong> to <strong>Pour Sodium Hydrogencarbonate</strong>
                </>
            }   />}
        

            {lessonStep ==67 && isTouchDevice && <DialogBox text={
                <>
                 <strong>Pour Sodium Hydrogencarbonate</strong>
                </>
            }   />}

          {isTouchDevice && lessonStep === 43 &&
            (
              <MobileDialogBox
                button1Text="Pour"
                onbtnClick={() => {
                  setIsPouring(true)
                }}
              />
          )}


            {lessonStep ==68 && <DialogBox text={
                <>
                 Click the <strong>Measuring Cylinder </strong>and Select <strong>Exit Pour Mode</strong>
                </>
            }   />}




          {lessonStep ==69 && <DialogBox text={
              <>
                Keep <strong>Measuring Cylinder</strong> Back In <strong>Table</strong>
              </>
            }   />}
            
          {lessonStep ==70 && <DialogBox text={
                <>
                   Click the <strong>Clamp</strong> and Select <strong>Unclamp Separating Funnel</strong>
                </>
            }   />}
            {lessonStep ==71 && <DialogBox text={
                <>
           Click the Held <strong>Separating Funnel</strong>  and select <strong>Remove Funnel and Add Bung</strong> 
                </>
            }   />}

            {lessonStep ==72 && !isTouchDevice && <DialogBox text={
                <>
           <strong>Scroll Down</strong> to <strong>Swirl</strong> the <strong>Separating Funnel</strong>
                </>
            }   />}


            {lessonStep ==72 && isTouchDevice && <DialogBox text={
                <>
           <strong>Swirl</strong> the <strong>Separating Funnel</strong>
                </>
            }   />}

          {isTouchDevice && lessonStep === 72 &&
            (
              <MobileDialogBox
                button1Text="Swirl"
                onbtnClick={() => {
                  setMobileSwirl(true)
                }}
              />
          )}




            {lessonStep ==73 && <DialogBox text={
                <>
              Observe the CO₂ rising, but with less intensity than before.
                </>
            }   />}

            {lessonStep ==74 && <DialogBox text={
                <>
             <strong>Remove Bung</strong> of <strong>Separating Funnel</strong> to <strong>Release Pressure</strong>
                </>
            }   />}

            {lessonStep ==75 && <DialogBox text={
                <>
             <strong>Add Bung</strong> again to <strong>Separating Funnel</strong> 
                </>
            }   />}

            {lessonStep ==76 && !isTouchDevice && <DialogBox text={
                <>
           <strong>Scroll Down Continously</strong> to <strong>Swirl</strong> the <strong>Separating Funnel</strong> again
                </>
            }   />}

            {lessonStep ==76 && isTouchDevice && <DialogBox text={
                <>
           <strong>Swirl</strong> the <strong>Separating Funnel</strong> Once more
                </>
            }   />}


          {isTouchDevice && lessonStep === 76 &&
            (
              <MobileDialogBox
                button1Text="Swirl"
                onbtnClick={() => {
                  setMobileSwirl(true)
                }}
              />
          )}


            {lessonStep ==77 && <DialogBox text={
                <>
              Observe the CO₂ rising again.
                </>
            }   />}

            {lessonStep ==78 && <DialogBox text={
                <>
             <strong>Remove Bung</strong> of <strong>Separating Funnel</strong> to <strong>Release Pressure</strong>
                </>
            }   />}
            {lessonStep ==79 && <DialogBox text={
                <>
             <strong>Add Bung</strong> again to <strong>Separating Funnel</strong> 
                </>
            }   />}

            {lessonStep ==80 && <DialogBox text={
                <>
             Click the Held <strong>Separating Funnel</strong>  and select <strong>Clamp</strong> 
                </>
            }   />}


            {lessonStep >=80 && lessonStep <83 && (<SulfamicGuidelines  guidelineData={chlorinationGuidelineData[14]}/>)}


            {lessonStep ==81 && !isTouchDevice &&<DialogBox text={
                <>
             <strong>Scroll Down</strong> to <strong>Pour</strong> and Discard aqueous Layer
                </>
            }   />}


            {lessonStep ==81 && isTouchDevice && <DialogBox text={
                <>
             <strong>Pour</strong> and Discard aqueous Layer
                </>
            }   />}

            {isTouchDevice && lessonStep === 81 &&
              (
                <MobileDialogBox
                  button1Text="Pour"
                  onbtnClick={() => {
                    setIsPouring(true)
                  }}
                />
            )}



            {lessonStep ==82 && <DialogBox text={
                <>
             Click the <strong>Beaker</strong> under the Clamp and select <strong>Remove Beaker</strong>
                </>
            }   />}

            {lessonStep ==83 && <DialogBox text={
                <>
             Click the <strong>Held Conical Flask</strong> and Select <strong>Place Beaker Near Clamp</strong> 
                </>
            }   />}  

            {lessonStep >=83 && lessonStep <85 && (<SulfamicGuidelines  guidelineData={chlorinationGuidelineData[15]}/>)}


            {lessonStep ==84 && !isTouchDevice &&<DialogBox text={
                <>
             <strong>Scroll Down</strong> to <strong>Pour</strong> from  <strong>Separating Funnel</strong>
                </>
            }   />}


            {lessonStep ==84 && isTouchDevice &&<DialogBox text={
                <>
             <strong>Pour</strong> from  <strong>Separating Funnel</strong>
                </>
            }   />}

            {isTouchDevice && lessonStep === 84 &&
              (
                <MobileDialogBox
                  button1Text="Pour"
                  onbtnClick={() => {
                    setIsPouring(true)
                  }}
                />
            )}


            {lessonStep >84 && (<ChlorinationLesson04/>)}  

            <ExperimentTaskSidebar
  title="Chlorination of 2-methylpropan-2-ol"
  tasks={[
    // =============================================
    // LESSON 14 — PREPARE REACTION MIXTURE
    // =============================================

    {
      id: 1,
      text: "Measure and transfer 2-methylpropan-2-ol",
      selectedLesson: 14,
      startStep: 3,
      completedStep: 10,
      completedInLessons: [14.1, 14.2, 14.3, 14.4],
    },

    {
      id: 2,
      text: "Measure and add hydrochloric acid",
      selectedLesson: 14,
      startStep: 10,
      completedStep: 15,
      completedInLessons: [14.1, 14.2, 14.3, 14.4],
    },

    {
      id: 3,
      text: "Swirl the reaction mixture and release pressure",
      selectedLesson: 14,
      startStep: 15,
      completedStep: 26,
      completedInLessons: [14.1, 14.2, 14.3, 14.4],
    },

    // =============================================
    // LESSON 14.1 — SEPARATION AND FIRST WASH
    // =============================================

    {
      id: 4,
      text: "Add calcium chloride and swirl",
      selectedLesson: 14.1,
      startStep: 26,
      completedStep: 34,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 5,
      text: "Transfer mixture into the separating funnel",
      selectedLesson: 14.1,
      startStep: 34,
      completedStep: 41,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 6,
      text: "Separate and discard the aqueous layer",
      selectedLesson: 14.1,
      startStep: 41,
      completedStep: 44,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 7,
      text: "Add sodium hydrogencarbonate for the first wash",
      selectedLesson: 14.1,
      startStep: 44,
      completedStep: 51,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 8,
      text: "Swirl, release pressure and discard the aqueous layer",
      selectedLesson: 14.1,
      startStep: 51,
      completedStep: 62,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 9,
      text: "Prepare sodium hydrogencarbonate for the second wash",
      selectedLesson: 14.1,
      startStep: 62,
      completedStep: 65,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    // =============================================
    // LESSON 14.2 — SECOND WASH
    // =============================================

    {
      id: 10,
      text: "Add sodium hydrogencarbonate for the second wash",
      selectedLesson: 14.2,
      startStep: 65,
      completedStep: 70,
      completedInLessons: [14.3, 14.4],
    },

    {
      id: 11,
      text: "Swirl the separating funnel and release pressure",
      selectedLesson: 14.2,
      startStep: 70,
      completedStep: 80,
      completedInLessons: [14.3, 14.4],
    },

    {
      id: 12,
      text: "Discard aqueous layer and collect organic product",
      selectedLesson: 14.2,
      startStep: 80,
      completedStep: 85,
      completedInLessons: [14.3, 14.4],
    },

    // =============================================
    // LESSON 14.3 — DRYING AND DISTILLATION
    // =============================================

    {
      id: 13,
      text: "Dry the organic product using anhydrous sodium sulfate",
      selectedLesson: 14.3,
      startStep: 85,
      completedStep: 94,
      completedInLessons: [14.4],
    },

    {
      id: 14,
      text: "Transfer product into the round-bottomed flask",
      selectedLesson: 14.3,
      startStep: 94,
      completedStep: 98,
      completedInLessons: [14.4],
    },

    {
      id: 15,
      text: "Assemble the distillation apparatus",
      selectedLesson: 14.3,
      startStep: 98,
      completedStep: 107,
      completedInLessons: [14.4],
    },

    {
      id: 16,
      text: "Distil and collect the purified product",
      selectedLesson: 14.3,
      startStep: 107,
      completedStep: 110,
      completedInLessons: [14.4],
    },

    {
      id: 17,
      text: "Transfer purified product into test tubes",
      selectedLesson: 14.3,
      startStep: 110,
      completedStep: 127,
      completedInLessons: [14.4],
    },

    {
      id: 18,
      text: "Measure and add ethanol to the sample",
      selectedLesson: 14.3,
      startStep: 127,
      completedStep: 134,
      completedInLessons: [14.4],
    },

    // =============================================
    // LESSON 14.4 — PRODUCT IDENTIFICATION
    // =============================================

    {
      id: 19,
      text: "Add aqueous sodium hydroxide",
      selectedLesson: 14.4,
      startStep: 134,
      completedStep: 141,
    },

    {
      id: 20,
      text: "Heat the sample in a warm water bath",
      selectedLesson: 14.4,
      startStep: 141,
      completedStep: 147,
    },

    {
      id: 21,
      text: "Acidify the sample using nitric acid",
      selectedLesson: 14.4,
      startStep: 147,
      completedStep: 154,
    },

    {
      id: 22,
      text: "Add silver nitrate and confirm chloride ions",
      selectedLesson: 14.4,
      startStep: 154,
      completedStep: 158,
    },
  ]}
/>            

    {/* {[14,14.1,14.2,14.3,14.4].includes(selectedLesson) && (
      <ChlorinationLiveDataPanel
        alcoholAmount={ lessonStep >= 5 ? 10 : null }

        hydrochloricAcidAmount={lessonStep >= 11 ? 35 : null}

        mixingTime={lessonStep >= 23 ? 1200 : lessonStep >= 15 ? "In progress" : null}

        reactionStatus={lessonStep >= 23 ? "Complete" : lessonStep >= 15 ? "Reacting" : lessonStep >= 13 ? "Mixture prepared" : null}

        layerStatus={lessonStep >= 41 ? "Separated" : lessonStep >= 23 ? "Two layers formed" : null}

        calciumChlorideMass={lessonStep >= 30 ? 6 : null}

        sodiumHydrogencarbonateAmount={lessonStep >= 67 ? 40 : lessonStep >= 49 ? 20 : null}

        secondWashStatus={lessonStep >= 81 ? "Complete" : lessonStep >= 67 ? "In progress" : lessonStep >= 62 ? "Preparing" : null}

        funnelPressure={
          [53,53.1,56,56.1,72,73,76,77].includes(lessonStep) ? "Pressure building" : [54,57,74,78].includes(lessonStep)
              ? "Released" : lessonStep > 78 ? "Released" : null}

      aqueousLayerStatus={lessonStep >= 81 ? "Removed" : lessonStep >= 67 ? "Present" : lessonStep >= 61 ? "Removed" : lessonStep >= 49 ? "Present" : lessonStep >= 43 ? "Removed" : lessonStep >= 41 ? "Present" : null}

      organicLiquidStatus={lessonStep >= 93 ? "Clear and dry" : lessonStep >= 89 ? "Drying" : lessonStep >= 84 ? "Collected" : null}

      currentTemperature={selectedLesson === 14.3 && lessonStep >= 109 ? 51 : selectedLesson === 14.4 ? 51 : null}

      collectionRange="50–52°C"

        fractionStatus={
          selectedLesson === 14.3 &&
          lessonStep >= 110
            ? "Correct fraction collected"
            : selectedLesson === 14.3 &&
                lessonStep >= 109
              ? "Collecting product"
              : selectedLesson === 14.3 &&
                  lessonStep >= 108
                ? "Heating"
                : selectedLesson === 14.4
                  ? "Correct fraction collected"
                  : null
        }

        productCollectionStatus={
          selectedLesson === 14.3 &&
          lessonStep >= 110
            ? "Complete"
            : selectedLesson === 14.3 &&
                lessonStep >= 109
              ? "In progress"
              : selectedLesson === 14.4
                ? "Complete"
                : null
        }

        // =======================================================
        // PRODUCT ANALYSIS
        // =======================================================

        ethanolAmount={
          lessonStep >= 129
            ? 5
            : null
        }

        sodiumHydroxideAmount={
          lessonStep >= 135
            ? 1
            : null
        }

        nitricAcidAmount={
          lessonStep >= 149
            ? 2
            : null
        }

        silverNitrateStatus={
          lessonStep >= 157
            ? "2.0 cm³ added"
            : lessonStep >= 155
              ? "2.0 cm³ prepared"
              : null
        }

        observation={
          lessonStep >= 158
            ? "White precipitate"
            : lessonStep >= 157
              ? "Reaction occurring"
              : null
        }

        testConclusion={
          lessonStep >= 158
            ? "Chloride ions confirmed"
            : null
        }

        // =======================================================
        // LESSON CONTROL
        // =======================================================

        selectedLesson={
          selectedLesson
        }

        lessonStep={
          lessonStep
        }

        autoShowConditions={[
          // Initial reactants
          {
            selectedLesson: 14,
            lessonStep: 6,
          },
          {
            selectedLesson: 14,
            lessonStep: 12,
          },

          // Reaction complete and layers formed
          {
            selectedLesson: 14,
            lessonStep: 23,
          },

          // Calcium chloride added
          {
            selectedLesson: 14.1,
            lessonStep: 30,
          },

          // Layers separated
          {
            selectedLesson: 14.1,
            lessonStep: 41,
          },

          // First NaHCO₃ wash
          {
            selectedLesson: 14.1,
            lessonStep: 50,
          },

          // First wash pressure released
          {
            selectedLesson: 14.1,
            lessonStep: 57,
          },

          // Second wash added
          {
            selectedLesson: 14.2,
            lessonStep: 67,
          },

          // Second wash pressure released
          {
            selectedLesson: 14.2,
            lessonStep: 78,
          },

          // Aqueous layer removed
          {
            selectedLesson: 14.2,
            lessonStep: 81,
          },

          // Organic layer collected
          {
            selectedLesson: 14.2,
            lessonStep: 84,
          },

          // Organic product dried
          {
            selectedLesson: 14.3,
            lessonStep: 93,
          },

          // Distillation started
          {
            selectedLesson: 14.3,
            lessonStep: 109,
          },

          // Ethanol added
          {
            selectedLesson: 14.3,
            lessonStep: 131,
          },

          // Sodium hydroxide added
          {
            selectedLesson: 14.4,
            lessonStep: 137,
          },

          // Nitric acid added
          {
            selectedLesson: 14.4,
            lessonStep: 151,
          },

          // Silver nitrate added
          {
            selectedLesson: 14.4,
            lessonStep: 157,
          },

          // Final observation
          {
            selectedLesson: 14.4,
            lessonStep: 158,
          },
        ]}

        autoHideDelay={3000}
      />
    )} */}
        </>
  )
}

export default ChlorinationLesson03