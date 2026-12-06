import { useContext, useEffect } from "react"

import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"

import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx"
import HessGuidelines from "../../HessGuidelines/HessGuidelines.jsx"
import ResultsSheet from "../../ResultSheet/ResultSheet.jsx"
import {hclTitrationResultsData} from '../../Data/HCLTitrationData/HCLTitrationData.jsx'
import HCLTitrationLiveDataPanel from "../../HCLTitrationLiveDataPanel/HCLTitrationLiveDataPanel.jsx"
import TitreValueRecorded from "../../../Experience/Interactions/TitreValueRecorded/TitreValueRecorded.jsx"
import SulfamicAcidResult from "../../SulfamicAcidResult/SulfamicAcidResult.jsx"
import QuestionCard from "../../QuestionCard/QuestionCard.jsx"
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";
import {useResetLesson} from "../../../UI/ResetLessonButton/ResetLessonButton.jsx"
import HCLTitrationSummary from "../../Summary/HCLTitrationSummary/HCLTitrationSummary.jsx"
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx"
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx"

const HCLTitration2 = () => {
  const {
    setIsVolumetricPipetteFilled,
    setIsBuiretteClamped,isTouchDevice,setMobilePhenopthalinePour,setShowSwirlModel,setMobileStartTitration,
    setSelectedRightHand,showQuestionCardNo,setShowQuestionCardNo,setIsPhenopthalinePourMode
  } = useContext(InteractionContext)

  const {
    lessonStep,
    selectedLesson,
    setSafetyStep,setLessonStep,setShowSummary,showSummary,setShowResult,showResult
  } = useContext(MainGuidelineContext)

  const {
    conicalBeakerRef,
    mainBuiretteRef,
    gogglesRef,
    gloverightRef,
    gloveleftRef,
    volumetricBung,
    volumetricRef,
  } = useContext(ModelContext)


  useEffect(()=>{
    if(lessonStep==71){
      setShowResult(true)
    }
  },[lessonStep])

  const guidelineData = [
  {
    id: 1,

    title: "Prepare the Hydrochloric Acid",

    description:
      "Transfer hydrochloric acid into a clean beaker so that an accurate 25.0 cm³ portion can be measured using a volumetric pipette.",

    implementationSteps: [
      "Pick up the normal beaker.",
      "Select Add Liquid.",
      "Add 25 cm³ of hydrochloric acid to the beaker.",
      "Pick up the volumetric pipette with the other hand.",
      "Prepare to measure the hydrochloric acid accurately.",
    ],

    image: "./BeakerHcl.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 2,

    title: "Measure the Hydrochloric Acid",

    description:
      "Use the volumetric pipette and safety filler to accurately measure the hydrochloric acid before transferring it into the volumetric flask.",

    implementationSteps: [
      "Position the volumetric pipette in the hydrochloric acid.",
      "Squeeze the pipette filler.",
      "Enter Pipette Mode.",
      "Release the filler slowly to draw hydrochloric acid into the pipette.",
      "Fill the pipette to the required calibration level.",
      "Exit Pipette Mode.",
    ],

    image: "./measureHCLWithPipette.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 3,

    title: "Transfer the Acid to the Volumetric Flask",

    description:
      "Transfer the measured hydrochloric acid from the volumetric pipette into the volumetric flask so that the acid can be diluted accurately.",

    implementationSteps: [
      "Place the beaker back on the table.",
      "Pick up the volumetric flask.",
      "Position the filled volumetric pipette above the flask.",
      "Enter Pipette Mode.",
      "Release the hydrochloric acid into the volumetric flask.",
      "Exit Pipette Mode when the pipette is empty.",
    ],

    image: "./transferHCLToVolumetricFlask.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 4,

    title: "Dilute the Hydrochloric Acid",

    description:
      "Add distilled water to the hydrochloric acid in the volumetric flask. Dilution produces the solution that will later be used for the titration.",

    implementationSteps: [
      "Pick up the normal beaker.",
      "Add approximately 30 cm³ of distilled water.",
      "Enter Pour Mode.",
      "Pour the water into the volumetric flask.",
      "Exit Pour Mode.",
      "Place the beaker back on the table.",
    ],

    image: "./diluteHCL.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 5,

    title: "Mix the Diluted Hydrochloric Acid",

    description:
      "Seal the volumetric flask and mix the contents thoroughly so that the hydrochloric acid is evenly distributed throughout the solution.",

    implementationSteps: [
      "Fit the bung securely into the volumetric flask.",
      "Hold the volumetric flask upright.",
      "Invert the flask.",
      "Return it upright.",
      "Repeat the inversion several times.",
      "Make sure the solution is thoroughly mixed.",
    ],

    image: "./mixVolumetricFlask.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 6,

    title: "Prepare the Burette",

    description:
      "Prepare the burette with standardised sodium hydroxide solution. The sodium hydroxide will be added gradually to the hydrochloric acid during the titration.",

    implementationSteps: [
      "Pick up the burette.",
      "Select Add Liquid.",
      "Add sodium hydroxide solution to the burette.",
      "Clamp the burette securely.",
      "Make sure the burette is positioned vertically.",
    ],

    image: "./prepareBuretteNaOH.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 7,

    title: "Prepare the Conical Flask",

    description:
      "Use the volumetric pipette to transfer an accurate portion of the diluted hydrochloric acid into the conical flask.",

    implementationSteps: [
      "Pick up the volumetric pipette.",
      "Position it in the diluted hydrochloric acid.",
      "Squeeze the pipette filler.",
      "Enter Pipette Mode.",
      "Draw the diluted acid into the pipette.",
      "Transfer the measured acid into the conical flask.",
      "Return the pipette to the table.",
    ],

    image: "./prepareConicalFlaskHCL.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 8,

    title: "Add Phenolphthalein Indicator",

    description:
      "Add a small amount of phenolphthalein indicator to the hydrochloric acid. The indicator allows the endpoint of the titration to be identified by a permanent pale-pink colour.",

    implementationSteps: [
      "Pick up the phenolphthalein dropper bottle.",
      "Position the dropper above the conical flask.",
      "Add 2–3 drops of phenolphthalein.",
      "Return the phenolphthalein bottle to the table.",
    ],

    image: "./addPhenolphthalein.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 9,

    title: "Perform the Titration",

    description:
      "Place the conical flask beneath the burette and gradually add sodium hydroxide. The rough titration provides an approximate volume needed to reach the endpoint.",

    implementationSteps: [
      "Position the conical flask beneath the burette.",
      "Open the burette and begin adding sodium hydroxide.",
      "Observe the colour of the solution while titrating.",
      "Continue until a pale-pink endpoint is reached.",
      "Remove the conical flask from beneath the burette.",
    ],

    image: "./roughTitration.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 10,

    title: "Clean The Conical Flask",

    description:
      "After completing the rough titration, clean the conical flask and prepare a fresh portion of hydrochloric acid for a more accurate titration.",

    implementationSteps: [
      "Select the conical flask.",
      "Clean the flask to remove the previous reaction mixture.",
      "Select Add Liquid.",
      "Add a fresh portion of hydrochloric acid.",
      "Prepare the flask for another titration.",
    ],

    image: "./cleanConicalFlask.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 11,

    title: "Add Indicator for the Accurate Titration",

    description:
      "Add fresh phenolphthalein to the new hydrochloric acid sample before carrying out the accurate titration.",

    implementationSteps: [
      "Pick up the phenolphthalein dropper bottle.",
      "Position it above the conical flask.",
      "Enter Pour Mode.",
      "Add 2–3 drops of phenolphthalein.",
      "Exit Pour Mode.",
      "Return the dropper bottle to the table.",
    ],

    image: "./addPhenolphthalein.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 12,

    title: "Prepare the Burette Again",

    description:
      "Prepare the burette with sufficient sodium hydroxide solution before beginning the accurate titration.",

    implementationSteps: [
      "Remove the burette from the centre if necessary.",
      "Pick up the burette.",
      "Select Add Liquid.",
      "Add sodium hydroxide solution.",
      "Clamp the burette securely.",
      "Place the burette and clamp back in the centre.",
    ],

    image: "./prepareBuretteNaOH.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 13,

    title: "Perform  Titration",

    description:
      "Carry out the titration carefully, adding sodium hydroxide gradually as the endpoint approaches. The correct endpoint is reached when a very pale pink colour remains in the flask.",

    implementationSteps: [
      "Place the conical flask beneath the burette.",
      "Begin adding sodium hydroxide.",
      "Observe the reaction mixture carefully.",
      "Continue until a permanent pale-pink colour appears.",
      "Stop adding sodium hydroxide immediately.",
    ],

    image: "./roughTitration.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 14,

    title: "Record the Titration Result",

    description:
      "Use the burette readings to determine the volume of sodium hydroxide required to neutralise the hydrochloric acid.",

    implementationSteps: [
      "Record the initial burette reading.",
      "Record the final burette reading.",
      "Calculate the titre from the difference between the readings.",
      "Record the result.",
      "Repeat the titration if another concordant result is required.",
    ],

    image: "./titrationResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]

  // =========================================================
  // INITIALIZE HCL TITRATION PART 2 SHORTCUT STATE
  // =========================================================
const resetLesson = useResetLesson()
  useEffect(() => {
    if (selectedLesson !== 11.1) return

    console.log("Initializing HCl Titration Part 2 shortcut...")

    // -------------------------
    // SAFETY STATE
    // -------------------------

    setSafetyStep(4)

    if (gogglesRef?.current) {
      gogglesRef.current.visible = false
    }

    if (gloverightRef?.current) {
      gloverightRef.current.visible = false
    }

    if (gloveleftRef?.current) {
      gloveleftRef.current.visible = false
    }

    // -------------------------
    // BURETTE STATE
    // -------------------------

    setIsBuiretteClamped(true)

    // -------------------------
    // VOLUMETRIC FLASK BUNG
    // -------------------------

    if (volumetricBung?.current) {
      volumetricBung.current.visible = true
    }

    // -------------------------
    // CONICAL FLASK -> RIGHT HAND
    // -------------------------

    if (conicalBeakerRef?.current) {
      const conicalFlask = conicalBeakerRef.current

      setSelectedRightHand({
        hand: "right",
        name: "main-Conical-Flask",
        ref: conicalBeakerRef,

        originalParent: conicalFlask.parent,
        originalPosition: conicalFlask.position.clone(),
        originalRotation: conicalFlask.rotation.clone(),
      })

      console.log(
        "✅ Shortcut State: Conical Flask moved to right hand"
      )
    } else {
      console.log(
        "❌ Shortcut State: Conical Flask ref not found"
      )
    }
  }, [selectedLesson])

  // =========================================================
  // INITIALIZE LIQUID LEVELS
  // =========================================================

  useEffect(() => {
    if (selectedLesson !== 11.1) return

    const interval = setInterval(() => {
      if (
        !conicalBeakerRef?.current ||
        !mainBuiretteRef?.current ||
        !volumetricRef?.current
      ) {
        console.log(
          "Waiting for HCl Titration Part 2 models..."
        )

        return
      }

      let conicalLiquidFound = false
      let buretteLiquidFound = false
      let volumetricLiquidFound = false

      // =====================================================
      // CONICAL FLASK LIQUID
      // =====================================================

      conicalBeakerRef.current.traverse(
        (child) => {
          const childName =
            child.name?.toLowerCase() || ""

          if (childName.includes("liquid")) {
            child.visible = true

            child.scale.y = 0.3

            // Set liquid opacity
            if (child.material) {
              child.material =
                child.material.clone()

              child.material.transparent =
                true

              child.material.opacity =
                0.3

              child.material.needsUpdate =
                true
            }

            child.updateMatrixWorld(true)

            conicalLiquidFound = true

          }
        }
      )

      // =====================================================
      // BURETTE LIQUID
      // =====================================================

      mainBuiretteRef.current.traverse(
        (child) => {
          const childName =
            child.name?.toLowerCase() || ""

          if (childName.includes("liquid")) {
            child.visible = true

            child.scale.y = 0.650918

            child.updateMatrixWorld(true)

            buretteLiquidFound = true

            console.log(
              "✅ Burette liquid initialized"
            )
          }
        }
      )

      // =====================================================
      // VOLUMETRIC FLASK LIQUID
      // =====================================================

      volumetricRef.current.traverse(
        (child) => {
          const childName =
            child.name?.toLowerCase() || ""

          if (childName.includes("liquid")) {
            child.visible = true

            child.scale.y = 0.8

            child.updateMatrixWorld(true)

            volumetricLiquidFound = true

            console.log(
              "✅ Volumetric Flask liquid initialized"
            )
          }
        }
      )

      // =====================================================
      // EVERYTHING READY
      // =====================================================

      if (
        conicalLiquidFound &&
        buretteLiquidFound &&
        volumetricLiquidFound
      ) {
        setIsVolumetricPipetteFilled(false)

        console.log(
          "✅ HCl Titration Part 2 shortcut fully initialized"
        )

        clearInterval(interval)
      }
    }, 100)

    return () => {
      clearInterval(interval)
    }
  }, [
    selectedLesson,
    conicalBeakerRef,
    mainBuiretteRef,
    volumetricRef,
    setIsVolumetricPipetteFilled,
  ])


  useEffect(()=>{
    if(lessonStep==54){
      setMobileStartTitration(false)
    }
  },[lessonStep])

  // =========================================================
  // GUIDELINES
  // =========================================================
  return (
    <>

      <ExperimentTaskSidebar
        title="Hydrochloric Acid Titration"

        tasks={[
          // ==========================================
          // PART 1 — PREPARATION
          // ==========================================

          {
            id: 1,
            text: "Prepare the hydrochloric acid",
            selectedLesson: 11,
            startStep: 3,
            completedStep: 6,
            completedInLessons: [11.1],
          },

          {
            id: 2,
            text: "Measure hydrochloric acid using the volumetric pipette",
            selectedLesson: 11,
            startStep: 6,
            completedStep: 12,
            completedInLessons: [11.1],
          },

          {
            id: 3,
            text: "Transfer the acid into the volumetric flask",
            selectedLesson: 11,
            startStep: 12,
            completedStep: 17,
            completedInLessons: [11.1],
          },

          {
            id: 4,
            text: "Dilute the hydrochloric acid with distilled water",
            selectedLesson: 11,
            startStep: 17,
            completedStep: 23.5,
            completedInLessons: [11.1],
          },

          {
            id: 5,
            text: "Mix the diluted hydrochloric acid",
            selectedLesson: 11,
            startStep: 23.5,
            completedStep: 30,
            completedInLessons: [11.1],
          },

          {
            id: 6,
            text: "Fill and clamp the burette",
            selectedLesson: 11,
            startStep: 30,
            completedStep: 34,
            completedInLessons: [11.1],
          },

          {
            id: 7,
            text: "Transfer diluted hydrochloric acid into the conical flask",
            selectedLesson: 11,
            startStep: 34,
            completedStep: 45,
            completedInLessons: [11.1],
          },

          // ==========================================
          // PART 2 — TITRATION
          // ==========================================

          {
            id: 8,
            text: "Add phenolphthalein indicator",
            selectedLesson: 11.1,
            startStep: 45,
            completedStep: 50,
          },

          {
            id: 9,
            text: "Perform the first titration",
            selectedLesson: 11.1,
            startStep: 50,
            completedStep: 54,
          },

          {
            id: 10,
            text: "Clean and prepare the conical flask",
            selectedLesson: 11.1,
            startStep: 54,
            completedStep: 58,
          },

          {
            id: 11,
            text: "Add fresh phenolphthalein indicator",
            selectedLesson: 11.1,
            startStep: 58,
            completedStep: 63,
          },

          {
            id: 12,
            text: "Refill and prepare the burette",
            selectedLesson: 11.1,
            startStep: 63,
            completedStep: 68,
          },

          {
            id: 13,
            text: "Perform the second titration",
            selectedLesson: 11.1,
            startStep: 68,
            completedStep: 71,
          },
        ]}
      />


          {/* <HCLTitrationLiveDataPanel
            normalBeakerAmount={lessonStep >= 10 ? 0 : lessonStep >= 6 ? 25 : null}

            volumetricFlaskAmount={ lessonStep >=38 ? 225 : lessonStep >= 22 ? 250 : lessonStep >= 15 ? 25 :  null}

            conicalFlaskAmount={lessonStep >= 70 ? 49.70 : lessonStep >=57 ?30 : lessonStep>= 55 ? 0 : lessonStep>= 53  ? 49.80 : lessonStep >= 43 ? 25 : null}


            initialBuretteReading={
              lessonStep >= 52
                ? 30
                : null
            }

            currentBuretteReading={
            lessonStep >= 70
                ? 5.3
                :  

            lessonStep >= 66
                ? 30
                :
             lessonStep >= 53
                ? 5.2
                :
              lessonStep >= 32
                ? 30
                : null

            }


            naohDelivered={
              lessonStep >=70 
              ? 24.7 :
              lessonStep >= 52
                ? 24.8
                : null
            }

            endpointStatus={
              lessonStep >= 53
                ? "Reached"
                : null
            }

            trialOne={
              lessonStep >= 53
                ? 24.8
                : null
            }

            trialTwo={
              lessonStep >= 70
                ? 24.7
                : null
            }

            meanTitre={
              lessonStep >= 70
                ? 24.75
                : null
            }

            selectedLesson={
              selectedLesson
            }

            lessonStep={
              lessonStep
            }

            autoShowConditions={[
              {
                selectedLesson: 11,
                lessonStep: 15,
              },
              {
                selectedLesson: 11,
                lessonStep: 22,
              },  
              {
                selectedLesson: 11,
                lessonStep: 38,
              },  
              {
                selectedLesson: 11,
                lessonStep: 43,
              },                                        
              {
                selectedLesson: 11.1,
                lessonStep: 53,
              },   
              {
                selectedLesson: 11.1,
                lessonStep: 55,
              }, 
              {
                selectedLesson: 11.1,
                lessonStep:66,
              },              
              {
                selectedLesson: 11.1,
                lessonStep: 70,
              }, 
              
            ]}

            showDuration={
              3000
            }
          /> */}

     {lessonStep >= 45 && lessonStep <= 49 && (
        <SulfamicGuidelines guidelineData={guidelineData[7]} />
      )}

    {lessonStep === 45 && (
      <DialogBox
        text={
          <>
            Take the <strong>Phenolphthalein Dropper Bottle</strong> to your <strong>Left hand</strong>.
          </>
        }
      />
    )}

    {lessonStep === 46 && !isTouchDevice && (
      <DialogBox
        text={
          <>
            Click the <strong>Phenolphthalein Dropper</strong> and select <strong>Pour Mode</strong>.
          </>
        }
      />
    )}
    {lessonStep === 46 && isTouchDevice && (
      <DialogBox
        text={
          <>
            Select <strong>Pour Mode</strong>.
          </>
        }
      />
    )}


          {isTouchDevice && lessonStep === 46  && (
            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setIsPhenopthalinePourMode(true)
              }}
              />
            )}

    {lessonStep === 47 && !isTouchDevice &&(
      <DialogBox
        text={
          <>
            <strong>Scroll Down</strong> to Squeeze the dropper to add <strong>2–3 drops</strong> of <strong>Phenolphthalein</strong>.
          </>
        }
      />
    )}

    {lessonStep === 47 && isTouchDevice &&(
      <DialogBox
        text={
          <>
            <strong>Squeeze</strong> the dropper to add <strong>2–3 drops</strong> of <strong>Phenolphthalein</strong>.
          </>
        }
      />
    )}

    {isTouchDevice && lessonStep === 47  && (
      <MobileDialogBox
        button1Text="Squeeze"
        onbtnClick={() => {
        setMobilePhenopthalinePour(true)
        }}
      />
   )}
    {lessonStep === 48 && (
      <DialogBox
        text={
          <>
            Click the <strong>Phenolphthalein Dropper</strong> and <strong>Exit Pour Mode</strong>.
          </>
        }
      />
    )}

    {lessonStep === 49 && (
      <DialogBox
        text={
          <>
            Place the <strong>Phenolphthalein Dropper</strong> back on the <strong>table</strong>.
          </>
        }
      />
    )}

      {lessonStep >= 50 && lessonStep <= 53 && (
        <SulfamicGuidelines guidelineData={guidelineData[8]} />
      )}


      {lessonStep === 50 && (
        <DialogBox
          text={
            <>
              Click the <strong>Clamp</strong> and select <strong>Place In Centre</strong>.
            </>
          }
        />
      )}

      {lessonStep === 51 && (
        <DialogBox
          text={
            <>
              Place the <strong>Held Conical Flask</strong> near the <strong>Clamp</strong>.
            </>
          }
        />
      )}

      {lessonStep === 52 && !isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Scroll Down Continously</strong> to <strong>Pour</strong> and <strong>Swirl the Conical Flask</strong>.
            </>
          }
        />
      )}
      {lessonStep === 52 && isTouchDevice &&(
        <DialogBox
          text={
            <>
             <strong>Pour</strong> and <strong>Swirl the Conical Flask</strong>.
            </>
          }
        />
      )}

    {isTouchDevice && lessonStep === 52  && (
      <MobileDialogBox
        button1Text="Pour & Swirl"
        onbtnClick={() => {
        setMobileStartTitration(true)
        }}
      />
   )}



      {lessonStep === 53 && (
        <DialogBox
          text={
            <>
              Select the <strong>Conical Flask</strong> and click <strong>Pick Up</strong>
            </>
          }
        />
      )}

      {/* {lessonStep === 53 && (<TitreValueRecorded
       titreValue ={24.8}
       imageSrc={'./buretteTitre03.webp'}
       initialReading = {5.2}
       finalReading ={ 30.0}
       explanationText="The titre is the volume of sodium hydroxide delivered from the burette during the titration."
       />)
       
       
       } */}

      {lessonStep >= 54 && lessonStep <= 57 && (
        <SulfamicGuidelines guidelineData={guidelineData[9]} />
      )}


      {lessonStep === 54 && (
        <DialogBox
          text={
            <>
              Click the <strong>Conical Flask</strong> and select <strong>Clean Flask</strong>.
            </>
          }
        />
      )}

      {lessonStep === 55 && (
        <DialogBox
          text={
            <>
              Click <strong> Held Conical Flask</strong> and select <strong>Add Liquid</strong>
            </>
          }
        />
      )}

      {lessonStep === 56 && (
        <DialogBox
          text={
            <>
              Add <strong>30 cm³</strong> of <strong>hydrochloric acid</strong>.
            </>
          }
        />
      )}

      {lessonStep === 57 && (
        <DialogBox
          text={
            <>
             Click the <strong>Clamp</strong> and select <strong>Remove From Center</strong>.
            </>
          }
        />
      )}

      {lessonStep >= 58 && lessonStep <= 62 && (
        <SulfamicGuidelines guidelineData={guidelineData[10]} />
      )}


      {lessonStep === 58 && (
        <DialogBox
          text={
            <>
              Take the <strong>Phenolphthalein Dropper Bottle</strong> in your <strong>Left hand</strong>.
            </>
          }
        />
      )}

      {lessonStep === 59 && !isTouchDevice && (
        <DialogBox
          text={
            <>
            Click the <strong>Phenolphthalein Dropper</strong> and Select <strong>Pour Mode</strong>.
            </>
          }
        />
      )}
    {lessonStep === 59 && isTouchDevice && (
      <DialogBox
        text={
          <>
            Select <strong>Pour Mode</strong>.
          </>
        }
      />
    )}


          {isTouchDevice && lessonStep === 59  && (
            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setIsPhenopthalinePourMode(true)
              }}
              />
            )}

      {lessonStep === 60 && !isTouchDevice && (
        <DialogBox
          text={
            <>
          <strong>Scroll Down</strong> to Squeeze the dropper to add <strong>2–3 drops</strong> of <strong>Phenolphthalein</strong>
          </>
          }
        />
      )}
    {lessonStep === 60 && isTouchDevice &&(
      <DialogBox
        text={
          <>
            <strong>Squeeze</strong> the dropper to add <strong>2–3 drops</strong> of <strong>Phenolphthalein</strong>.
          </>
        }
      />
    )}

    {isTouchDevice && lessonStep === 60  && (
      <MobileDialogBox
        button1Text="Squeeze"
        onbtnClick={() => {
        setMobilePhenopthalinePour(true)
        }}
      />
   )}
      {lessonStep === 61 && (
        <DialogBox
          text={
            <>
              Click the <strong>Phenolphthalein Dropper</strong> and exit <strong>Pour Mode</strong>.
            </>
          }
        />
      )}

      {lessonStep === 62 && (
        <DialogBox
          text={
            <>
              Place the <strong>Phenolphthalein Dropper</strong> back on the <strong>table</strong>.
            </>
          }
        />
      )}
          
      {lessonStep >= 63 && lessonStep <= 67 && (
        <SulfamicGuidelines guidelineData={guidelineData[11]} />
      )}


      {lessonStep === 63 && (
        <DialogBox
          text={
            <>
              Click the <strong>Clamp</strong> and select <strong>Unclamp</strong>.
            </>
          }
        />
      )}

      {lessonStep === 64 && (
        <DialogBox
          text={
            <>
              Click the <strong>Held Burette and </strong>Select <strong>Add Liquid</strong>.
            </>
          }
        />
      )}

      {lessonStep === 65 && (
        <DialogBox
          text={
            <>
              Add <strong>30 cm³</strong> of <strong>sodium hydroxide solution</strong> to the <strong>burette</strong>.
            </>
          }
        />
      )}

      {lessonStep === 66 && (
        <DialogBox
          text={
            <>
              Click the <strong>Held Burette and </strong>Select <strong>Clamp</strong>.
            </>
          }
        />
      )}

      {lessonStep === 67 && (
        <DialogBox
          text={
            <>
             Click the <strong>Clamp</strong> and select <strong>Place In Center</strong>.
            </>
          }
        />
      )}

      {lessonStep === 68 && (
        <DialogBox
          text={
            <>
              Click the <strong>Conical Flask</strong> and select <strong>Place Near Clamp</strong>.
            </>
          }
        />
      )}

      {lessonStep >= 68 && lessonStep <= 70 && (
        <SulfamicGuidelines guidelineData={guidelineData[12]} />
      )}


      {lessonStep === 69 && !isTouchDevice && (
        <DialogBox
          text={
            <>
            <strong>Scroll Down Continously</strong> to <strong>Pour</strong> and <strong>Swirl the Conical Flask</strong>.
            </>
          }
        />
      )}              

      {lessonStep === 69 && isTouchDevice &&(
        <DialogBox
          text={
            <>
             <strong>Pour</strong> and <strong>Swirl the Conical Flask</strong>.
            </>
          }
        />
      )}

    {isTouchDevice && lessonStep === 69  && (
      <MobileDialogBox
        button1Text="Pour & Swirl"
        onbtnClick={() => {
        setMobileStartTitration(true)
        }}
      />
   )}


      {/* {lessonStep === 70 && (<TitreValueRecorded
        titreValue ={24.7}
        imageSrc={'./buretteTitre04.webp'}
        initialReading = {5.3}
        finalReading ={ 30.0}
        explanationText="The titre is the volume of sodium hydroxide delivered from the burette during the titration."
        />)
       
       } */}

      {lessonStep == 70 && (
        <DialogBox
          text={
            <>
              Pick Up the <strong>Conical Flask</strong>.
            </>
          }
        />
      )}

      {showSummary && <HCLTitrationSummary onResult={()=>{setShowResult(true);setShowSummary(false)}} onEndLesson={resetLesson} onQuestions={()=>{setShowQuestionCardNo(11.1);setShowSummary(false)}}/>}

      {lessonStep >= 71 && (
        <DialogBox
                  text={
                    "Reaction  is complete. Review the Results."
                  }
                  button1Text="Summary"

                  button2Text="End Lesson"

                  onbtnClick={() => {
                    setShowSummary(true);setShowResult(false)
                  }}

                  onbtn2Click={
                    resetLesson
                  }

                  
                />
      )}


      {(showResult) && (
        <SulfamicAcidResult
            // sulfamicAcidMass={2.5}
            volumetricFlaskVolume={250}
            aliquotVolume={25}
            // roughTitre={24.8}
            trialOne={24.80}
            trialTwo={24.70}
            showExperimentalData={false}
            // topLabelText="Titration Results"
            // mainTitleText="Hydrochloric Acid – Sodium Hydroxide"
            // subtitleText="Final experimental results"
            // sulfamicAcidLabelText="Hydrochloric acid"
            // concentrationLabelText="Concentration of HCl"
            // molesSulfamicAcidLabelText="Moles of HCl"
            // sulfamicAcidConcentrationLabelText="HCl concentration"
            // imageSrc="./buretteTitre.webp"
          />
      )}



        {showQuestionCardNo === 11.1 && (
          <QuestionCard
            questionSetTitle="Question Set 2 — Titration Setup"

            questionNumber={1}

            question="Which solution is placed in the burette during this titration?"

            answers={[
              {
                id: "A",
                text: "Hydrochloric acid",
              },
              {
                id: "B",
                text: "Sodium hydroxide",
              },
              {
                id: "C",
                text: "Phenolphthalein",
              },
              {
                id: "D",
                text: "Distilled water",
              },
            ]}

            correctAnswer="B"

            hintText="Think about which standardised solution is delivered from the burette during the titration."

            correctMessage="Correct! The standardised sodium hydroxide solution is placed in the burette."

            incorrectMessage="Incorrect. The standardised sodium hydroxide solution is placed in the burette."

            submitButtonText="Submit Answer"

            continueButtonText="Continue"

            onContinue={() => {
              setShowQuestionCardNo(11.2)
            }}

            onExit={()=>{setShowQuestionCardNo(null)}}
          />
        )}

        {showQuestionCardNo === 11.2 && (
  <QuestionCard
    questionSetTitle="Question Set 2 — Titration Setup"

    questionNumber={2}

    question="Which indicator is used in this titration?"

    answers={[
      {
        id: "A",
        text: "Methyl orange",
      },
      {
        id: "B",
        text: "Litmus",
      },
      {
        id: "C",
        text: "Phenolphthalein",
      },
      {
        id: "D",
        text: "Universal indicator",
      },
    ]}

    correctAnswer="C"

    hintText="Think about the indicator added to the solution in the conical flask."

    correctMessage="Correct! Phenolphthalein is the indicator used in this titration."

    incorrectMessage="Incorrect. Phenolphthalein is the indicator used in this titration."

    submitButtonText="Submit Answer"

    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(11.3)
    }}
    onExit={()=>{setShowQuestionCardNo(null)}}


  />
)}

{showQuestionCardNo === 11.3 && (
  <QuestionCard
    questionSetTitle="Question Set — Titration Endpoint"

    questionNumber={3}

    question="What colour is the solution before the endpoint is reached?"

    answers={[
      {
        id: "A",
        text: "Pink",
      },
      {
        id: "B",
        text: "Blue",
      },
      {
        id: "C",
        text: "Colourless",
      },
      {
        id: "D",
        text: "Yellow",
      },
    ]}

    correctAnswer="C"

    hintText="Think about the colour of phenolphthalein before the endpoint is reached."

    correctMessage="Correct! The solution is colourless before the endpoint is reached."

    incorrectMessage="Incorrect. Before the endpoint is reached, the solution is colourless."

    submitButtonText="Submit Answer"

    continueButtonText="Continue"

    onContinue={() => {
     setShowQuestionCardNo(null)
    }}
    onExit={()=>{setShowQuestionCardNo(null)}}


  />
)}
    </>
  )
}

export default HCLTitration2