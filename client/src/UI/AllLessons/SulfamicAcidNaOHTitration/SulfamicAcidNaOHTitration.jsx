import { useContext, useEffect } from "react"

import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"

import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview"
import SafetyScreen from "../../SafetyScreen/SafetyScreen.jsx"
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx"
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx"

import {
  sulfamicAcidNaOHTitrationReactionData,
  guidelineData,
} from "../../Data/SulfamicNaOHTitrationData/SulfamicNaOHTitrationData.jsx"

import SulfamicAcidNaOHTitration02 from "./SulfamicAcidNaOHTitration02.jsx"

import { safetyInstructionData } from "../../Data/SafetyInstruction/SafetyInstruction.jsx"
import SulfamicTitrationLiveDataPanel from "./SulfamicTitrationLiveDataPanel/SulfamicTitrationLiveDataPanel.jsx"
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview.jsx"
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx"
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx"

const SulfamicAcidNaOHTitration = () => {
  const {
    isFillBeakerBoxOpen,
    hessGuidelineNumber,
    setHessGuidelineNumber,
    showEnthalyResultOne,
    setShowEnthalyResultOne,
    setIsVolumetricPipetteFilled,
    setIsBalancePlaced,
    setIsPourIntoTestube,
    isTouchDevice,
  } = useContext(InteractionContext)

  const {
    lessonStep,
    selectedLesson,
    setLessonStep,
    setShowNormalBeakerArrow,setShowApparatus,showApparatus
  } = useContext(
    MainGuidelineContext
  )

  const {
    digitalBalanceRef,
    kettleRef,
    chlorobutaneBottleRef,
    mainDropperRef,waterBottleRef,naohBottleRef
  } = useContext(ModelContext)

  useEffect(()=>{
    if(waterBottleRef.current){
      waterBottleRef.current.visible=false
    }

    if(naohBottleRef.current){
      naohBottleRef.current.visible = true
    }
    
  },[waterBottleRef,naohBottleRef])


  useEffect(()=>{
    if(lessonStep==5){
      setIsBalancePlaced(true)
    }
    if(lessonStep==12){
      setIsPourIntoTestube(false)
    }
    if(lessonStep==24.5){
      setIsStirMode(false)
    }
  },[lessonStep])

  return (
    <>
      {/* =====================================================
          LESSON OVERVIEW
      ===================================================== */}

      {lessonStep === 1 && !showApparatus && (
        <EnthalpyLessonOverview
          reactionData={
            sulfamicAcidNaOHTitrationReactionData[0]
          }
          onStartLesson={() =>
            setShowApparatus(true)
          }
        />
      )}

      {
        showApparatus && (
          <ApparatusOverview
            title="Apparatus Overview"
            onContinue={() => {
              setShowApparatus(false)
              setLessonStep(3)
            }}
            apparatusItems={[
              {
                id: "burette",

                name: "Burette",

                modelName:
                  "burette",

                imagePath:
                  "./burette.webp",

                description:
                  "Used to accurately deliver measured volumes of solution during titration.",
              },

              {
                id: "burette-stand-clamp",

                name: "Burette Stand and Clamp",

                modelName:
                  "burette-stand-clamp",

                imagePath:
                  "./burette-stand-clamp.webp",

                description:
                  "Used to hold the burette securely in a vertical position.",
              },

              {
                id: "conical-flask",

                name: "250 cm³ Conical Flask",

                modelName:
                  "main-conical-beaker",

                imagePath:
                  "./conical-flask.webp",

                description:
                  "Used to hold and swirl the solution during titration.",
              },

              {
                id: "volumetric-pipette",

                name: "25 cm³ Volumetric Pipette",

                modelName:
                  "volumetric-pipette",

                imagePath:
                  "./volumetric-pipette.webp",

                description:
                  "Used to accurately measure 25.0 cm³ of solution.",
              },



              {
                id: "beaker",

                name: "250 cm³ Beaker",

                modelName:
                  "main-normal-beaker",

                imagePath:
                  "./main-normal-beaker.webp",

                description:
                  "Used to dissolve and hold solutions before transfer.",
              },

              {
                id: "volumetric-flask",

                name: "250 cm³ Volumetric Flask",

                modelName:
                  "volumetric-flask",

                imagePath:
                  "./volumetricFlask.webp",

                description:
                  "Used to prepare a solution to an exact final volume.",
              },

              {
                id: "funnel",

                name: "Funnel",

                modelName:
                  "main-funnel",

                imagePath:
                  "./funnel.webp",

                description:
                  "Used to transfer solution without spilling.",
              },

              {
                id: "test-tube",

                name: "Test Tube",

                modelName:
                  "test-tube",

                imagePath:
                  "./testube-apparatus.webp",

                description:
                  "Used to hold sulfamic acid while it is weighed.",
              },

              {
                id: "mass-balance",

                name: "Mass Balance",

                modelName:
                  "mass-balance",

                imagePath:
                  "./weighTestube.webp",

                description:
                  "Used to accurately measure the mass of sulfamic acid.",
              },

              {
                id: "spatula",

                name: "Spatula",

                modelName:
                  "spatula",

                imagePath:
                  "./spatula.webp",

                description:
                  "Used to transfer sulfamic acid powder into the test tube.",
              },


              {
                id: "wash-bottle",

                name: "Distilled Water Bottle",

                modelName:
                  "water-bottle",

                imagePath:
                  "./water-bottle.webp",

                description:
                  "Used to rinse apparatus and make the solution up to the mark.",
              },

              {
                id: "methyl-orange",

                name: "Methyl Orange Dropper",

                modelName:
                  "methyl-orange-bottle",

                imagePath:
                  "./methyl-orange-bottle.webp",

                description:
                  "Used to add methyl orange indicator to the conical flask.",
              },
            ]}
            onSelectApparatus={(apparatus) => {
              console.log(
                "Selected apparatus:",
                apparatus.modelName
              )
            }}
          />
        )
      }


      <ExperimentTaskSidebar
        title="Sulfamic Acid–NaOH Titration"

        tasks={[
          // =========================================
          // PART 1 — SELECTED LESSON 12
          // =========================================

          {
            id: 1,
            text: "Weigh the empty test tube",
            selectedLesson: 12,
            startStep: 3,
            completedStep: 7,
            completedInLessons: [12.1, 12.2],
          },
          {
            id: 2,
            text: "Add and weigh the sulfamic acid",
            selectedLesson: 12,
            startStep: 7,
            completedStep: 15,
            completedInLessons: [12.1, 12.2],
          },
          {
            id: 3,
            text: "Transfer sulfamic acid into the beaker containing water",
            selectedLesson: 12,
            startStep: 15,
            completedStep: 22,
            completedInLessons: [12.1, 12.2],
          },

          // =========================================
          // PART 2 — SELECTED LESSON 12.1
          // =========================================

          {
            id: 4,
            text: "Stir and dissolve the sulfamic acid",
            selectedLesson: 12.1,
            startStep: 22,
            completedStep: 26,
            completedInLessons: [12.2],
          },
          {
            id: 5,
            text: "Transfer the solution into the volumetric flask",
            selectedLesson: 12.1,
            startStep: 26,
            completedStep: 30,
            completedInLessons: [12.2],
          },
          {
            id: 6,
            text: "Rinse the beaker and transfer the washings",
            selectedLesson: 12.1,
            startStep: 30,
            completedStep: 42,
            completedInLessons: [12.2],
          },
          {
            id: 7,
            text: "Fill the volumetric flask to the 250 cm³ mark",
            selectedLesson: 12.1,
            startStep: 42,
            completedStep: 43,
            completedInLessons: [12.2],
          },
          {
            id: 8,
            text: "Place the bung and mix the standard solution",
            selectedLesson: 12.1,
            startStep: 43,
            completedStep: 49.5,
            completedInLessons: [12.2],
          },

          // =========================================
          // PART 3 — SELECTED LESSON 12.2
          // =========================================

          {
            id: 9,
            text: "Fill and clamp the burette",
            selectedLesson: 12.2,
            startStep: 50,
            completedStep: 63,
          },
          {
            id: 10,
            text: "Measure the sodium hydroxide solution using the pipette",
            selectedLesson: 12.2,
            startStep: 63,
            completedStep: 72,
          },
          {
            id: 11,
            text: "Transfer sodium hydroxide into the conical flask",
            selectedLesson: 12.2,
            startStep: 72,
            completedStep: 77,
          },
          {
            id: 12,
            text: "Add methyl orange indicator",
            selectedLesson: 12.2,
            startStep: 77,
            completedStep: 82,
          },
          {
            id: 13,
            text: "Perform the first titration",
            selectedLesson: 12.2,
            startStep: 82,
            completedStep: 86,
          },
          {
            id: 14,
            text: "Clean the apparatus and prepare for the second titration",
            selectedLesson: 12.2,
            startStep: 86,
            completedStep: 101,
          },
          {
            id: 15,
            text: "Perform the second titration",
            selectedLesson: 12.2,
            startStep: 101,
            completedStep: 104,
          },
        ]}
      />



      {/* =====================================================
          SAFETY
      ===================================================== */}

      {lessonStep === 2 && (
        <SafetyScreen
          safetyData={
            safetyInstructionData
          }
          onContinue={() =>
            setLessonStep(
              (previous) =>
                previous + 1
            )
          }
          onBack={() =>
            setLessonStep(
              (previous) =>
                previous - 1
            )
          }
        />
      )}

      {/* =====================================================
          GUIDELINE 1
          STEPS 3 - 6
          WEIGH EMPTY TEST TUBE
      ===================================================== */}

      {lessonStep >= 3 && lessonStep <7 && (
        <SulfamicGuidelines
          guidelineData={
            guidelineData[0]
          }
        />
      )}

      {lessonStep === 3 && (
        <DialogBox
          text={
           <>
            Click the <strong>Test Tube</strong>, then select{" "}
            <strong>Left Hand</strong> to pick it up.
          </>
          }
        />
      )}

      {lessonStep === 4 && (
        <DialogBox
          text={
            <>
              Click the <strong>Digital Balance</strong> and select{" "}
              <strong>Place Balance</strong> to bring it to the centre.
            </>
          }
        />
      )}

    {lessonStep === 5 && (
      <DialogBox
        text={
          <>
            Select the held <strong>test tube</strong>, then choose{" "}
            <strong>Weigh Test Tube</strong>.
          </>
        }
      />
    )}

    {lessonStep === 6 && (
      <DialogBox
        text={
          <>
            Click the weighed <strong>test tube</strong> and select{" "}
            <strong>Remove Test Tube</strong>.
          </>
        }
      />
    )}

      {/* =====================================================
          GUIDELINE 2
          STEPS 7 - 14
          ADD + WEIGH SULFAMIC ACID
      ===================================================== */}

      {lessonStep >= 7 && lessonStep <15 && (
        <SulfamicGuidelines
          guidelineData={
            guidelineData[1]
          }
        />
      )}

      {lessonStep === 7 && (
        <DialogBox
          text={
            <>
              Click the <strong>Spatula</strong>, then select{" "}
              <strong>Right Hand</strong> to pick it up
            </>
          }
        />
      )}

      {lessonStep === 8 && (
        <DialogBox
          text={
            <>
              Click the <strong>sulfamic acid bottle</strong>, then select{" "}
              <strong>Take Sulfamic Acid</strong>.
            </>
          }
        />
      )}

      {lessonStep === 9 && !isTouchDevice && (
        <DialogBox
          text={
            <>
              Click the <strong>Held spoon</strong>, then select{" "}
              <strong>Pour into Test Tube</strong>.
            </>
          }
        />
      )}

      {lessonStep === 9 && isTouchDevice && (
        <DialogBox
          text={
            <>
             <strong>Enter Pour Mode</strong>
            </>
          }
        />
      )}

      {isTouchDevice && lessonStep === 9 &&
        (
          <MobileDialogBox
            button1Text="Pour Mode"
            onbtnClick={() => {
              setIsPourIntoTestube(true)
            }}
          />
      )}     



      {lessonStep === 10 && !isTouchDevice &&(
        <DialogBox
        text={
          <>
            <strong>Scroll Down</strong> to pour the{" "}
            <strong>sulfamic acid</strong> into the{" "}
            <strong>test tube</strong>.
          </>
        }
        />
      )}

      {lessonStep === 10 && isTouchDevice &&(
        <DialogBox
        text={
          <>
            <strong>Pour</strong> the{" "}
            <strong>Sulfamic Acid</strong> into the{" "}
            <strong>Test Tube</strong>.
          </>
        }
        />
      )}

      {lessonStep === 11 && (
        <DialogBox
          text={
            <>
              Click the <strong>Held Spatula</strong>, then select{" "}
              <strong>Disable Pour Mode</strong>.
            </>
          }
        />
      )}

    {lessonStep === 12 && (
      <DialogBox
        text={
          <>
            Select the  <strong>held test tube</strong>, then choose{" "}
            <strong>Weigh Test Tube</strong>.
          </>
        }
      />
    )}

      {lessonStep === 13 && (
        <DialogBox
          text={
            <>
              Click the <strong>Held Spatula </strong>, then select{" "}
              <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}

      {lessonStep === 14 && (
        <DialogBox
          text={
            <>
              Click the <strong>weighed test tube</strong>, then select{" "}
              <strong>Remove Test Tube</strong>
            </>
          }
        />
      )}

      {/* =====================================================
          GUIDELINE 3
          STEPS 15 - 21
          DISSOLVE SULFAMIC ACID
      ===================================================== */}

      {lessonStep >= 15 && lessonStep<22 && (
        <SulfamicGuidelines
          guidelineData={
            guidelineData[2]
          }
        />
      )}

      {lessonStep === 15 && (
        <DialogBox
          text={
        <>
          Now <strong>Pick up</strong> the <strong>Beaker</strong> on to your{" "}
          <strong>left hand</strong>.
        </>
          }
        />
      )}
      {lessonStep === 16 && (
        <DialogBox
          text={
           <>
            Click the <strong>Held Beaker</strong> and Select <strong>Add Liquid</strong> 

           </> 
          }
        />
      )}

      {lessonStep === 17 && (
        <DialogBox
          text={
            <>
              Fill the beaker with{" "}
              <strong>100 cm³ of water (H₂O)</strong>
            </>
          }
        />
      )}

      {lessonStep === 18 && !isTouchDevice &&(
        <DialogBox
          text={
            <>
              Press <strong>P</strong> to enter{" "}
              <strong>Pouring Mode</strong>
            </>
          }
        />
      )}

      {lessonStep === 18 && isTouchDevice &&(
        <DialogBox
          text={
            <>
              Enter <strong>Pour Mode</strong>
            </>
          }
        />
      )}

      {isTouchDevice && lessonStep === 18 &&
        (
          <MobileDialogBox
            button1Text="Pour Mode"
            onbtnClick={() => {
              setLessonStep(19)
            }}
          />
      )}      

      {lessonStep === 19 && !isTouchDevice &&(
        <DialogBox
          text={
            <>
              <strong>Scroll down</strong> to pour the sulfamic acid into the beaker
            </>
          }
        />
      )}

      {lessonStep === 19 && isTouchDevice &&(
        <DialogBox
          text={
            <>
              <strong>Pour</strong> the <strong>Sulfamic Acid</strong> into the beaker
            </>
          }
        />
      )}


      {lessonStep === 20 && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to exit{" "}
                <strong>Pouring Mode</strong>
              </>
            }
          />
        )}

      {lessonStep === 21 && (
        <DialogBox
          text={
            <>
              Keep the held <strong>test tube</strong> back on the table.
            </>
          }
        />
      )}

      {/* =====================================================
          PART 2
      ===================================================== */}

      {lessonStep === 22 && (
        <SulfamicAcidNaOHTitration02 />
      )}


      {/* {[12, 12.1, 12.2].includes(selectedLesson) && (
        <SulfamicTitrationLiveDataPanel
          emptyTestTubeMass={lessonStep >=6 ? 21.72 : null}
          testTubeWithSulfamicMass={lessonStep >= 13 ? 24.22 : null}
          sulfamicAcidMass={lessonStep >= 13 ? 2.50 : null}
          beakerWaterAmount={lessonStep >= 18 && lessonStep < 42 ? 100 : null}
          volumetricFlaskAmount={lessonStep >= 44 ? 250 : lessonStep >= 41 ? 190 : lessonStep >= 35 ? 160 : lessonStep >= 32 ? 130 : lessonStep >= 20 ? 100 : null}
          buretteSulfamicAmount={(lessonStep >= 50) ? 50 : null}
          conicalFlaskNaOHAmount={selectedLesson === 12.2 && lessonStep >= 74 ? 25 : null}
          indicatorStatus={selectedLesson === 12.2 && lessonStep >= 79 ? "Added" : null}
          initialBuretteReading={selectedLesson === 12.2 && lessonStep >= 82 ? 0 : null}
          currentBuretteReading={selectedLesson === 12.2 && lessonStep === 84 ? 24.80 : selectedLesson === 12.2 && lessonStep === 103 ? 24.70 : null}
          sulfamicAcidDelivered={selectedLesson === 12.2 && lessonStep === 84 ? 24.80 : selectedLesson === 12.2 && lessonStep === 103 ? 24.70 : null}
          endpointStatus={selectedLesson === 12.2 && [84, 103].includes(lessonStep) ? "Endpoint reached" : "Waiting"}
          roughTitre={selectedLesson === 12.2 && lessonStep >= 85 ? 24.75 : null}
          trialOne={selectedLesson === 12.2 && lessonStep >= 84 ? 24.70 : null}
          trialTwo={selectedLesson === 12.2 && lessonStep >= 104 ? 24.80 : null}
          meanTitre={selectedLesson === 12.2 && lessonStep >= 104 ? 24.75 : null}
          sulfamicAcidConcentration={null}
          naohConcentration={null}
          selectedLesson={selectedLesson}
          lessonStep={lessonStep}
          autoShowConditions={[
            { selectedLesson: 12, lessonStep: 6 },
            { selectedLesson: 12, lessonStep: 13 },
            { selectedLesson: 12.1, lessonStep: 42 },
            { selectedLesson: 12.2, lessonStep: 58 },
            { selectedLesson: 12.2, lessonStep: 76 },
            { selectedLesson: 12.2, lessonStep: 85 },
            { selectedLesson: 12.2, lessonStep: 103 },
          ]}
          autoHideConditions={[
            { selectedLesson: 12, lessonStep: 3 },
            { selectedLesson: 12.1, lessonStep: 22 },
            { selectedLesson: 12.2, lessonStep: 50 },
          ]}
        />
      )} */}
    </>
  )
}

export default SulfamicAcidNaOHTitration