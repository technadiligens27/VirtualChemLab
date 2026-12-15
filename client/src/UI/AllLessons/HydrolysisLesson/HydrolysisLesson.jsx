import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext.jsx";
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext.jsx";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview.jsx";
import {hydrolysisReactionData,guidelineData} from '../../Data/HydrolysisofHalogenoalkanes/HydrolysisofHalogenoalkanes.jsx'
import { useContext, useEffect } from "react";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx";
import {safetyInstructionData} from '../../Data/SafetyInstruction/SafetyInstruction.jsx'
import SafetyScreen from "../../SafetyScreen/SafetyScreen.jsx";
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext.jsx";
import HessGuidelines from "../../HessGuidelines/HessGuidelines.jsx";
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";
import HydrolysisLesson02 from "./HydrolysisLesson02.jsx";
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview.jsx";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";

const HydrolysisLesson = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,isTouchDevice,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,showApparatus,setShowApparatus} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef} = useContext(ModelContext)

        
useEffect(() => {
  const makeModelAndChildrenVisible = (modelRef) => {
    if (!modelRef?.current) {
      return
    }

    modelRef.current.traverse((child) => {
        child.visible = true
      }
    )
  }

  if (digitalBalanceRef.current) {
    digitalBalanceRef.current.visible = false
  }

  if (kettleRef.current) {
    kettleRef.current.visible = true
  }

  if (mainDropperRef.current) {
    mainDropperRef.current.visible = false
  }

  makeModelAndChildrenVisible(labelIodobutaneRef)
  makeModelAndChildrenVisible(labelBromobutaneRef)
  makeModelAndChildrenVisible(labelChlorobutaneRef)
}, [
  digitalBalanceRef,
  kettleRef,
  mainDropperRef,
  labelIodobutaneRef,
  labelBromobutaneRef,
  chlorobutaneBottleRef,
])

    return(
        <>
         {lessonStep===1 && !showApparatus && <EnthalpyLessonOverview reactionData={hydrolysisReactionData[0]} 
                   onStartLesson={() => {
            setShowApparatus(true)
          }}/>}

        {/* {lessonStep === 2 && (
        <SafetyScreen safetyData={safetyInstructionData} onContinue={() => {setLessonStep((previous) => previous + 1 )}}
            onBack={() => {setLessonStep((previous) => previous - 1)}}
        />)} */}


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
          id: "glass-beaker",

          name: "Glass Beaker",

          modelName:
            "main-normal-beaker",

          imagePath:
            "./main-normal-beaker.webp",

          description:
            "Used as a warm water bath to heat the reactant solutions to the same temperature before mixing.",
        },

        {
          id: "kettle",

          name: "Kettle",

          modelName:
            "kettle",

          imagePath:
            "./kettle.webp",

          description:
            "Used to supply warm water for preparing the water bath.",
        },

        {
          id: "test-tubes",

          name: "Test Tubes",

          modelName:
            "main-testube-01",

          imagePath:
            "./testube-apparatus.webp",

          description:
            "Used to hold the halogenoalkane solutions and silver nitrate solutions separately, and to observe precipitate formation after mixing.",
        },

        // {
        //   id: "test-tube-rack",

        //   name: "Test Tube Rack",

        //   modelName:
        //     "test-tube-rack",

        //   imagePath:
        //     "./test-tube-rack.webp",

        //   description:
        //     "Used to hold the test tubes upright and keep the labelled solutions organised throughout the experiment.",
        // },

        {
          id: "measuring-cylinder",

          name: "Measuring Cylinder",

          modelName:
            "main-graduated-cylinder",

          imagePath:
            "./measuring-cylinder-100.webp",

          description:
            "Used to measure 5 cm³ of ethanol and 5 cm³ of silver nitrate solution for each reaction.",
        },

        {
          id: "pipette",

          name: "Dropping Pipette",

          modelName:
            "pipette",

          imagePath:
            "./Pipette.webp",

          description:
            "Used to transfer small quantities of iodobutane, bromobutane and chlorobutane into their respective labelled test tubes.",
        },

        {
          id: "rubber-bung",

          name: "Rubber Bung",

          modelName:
            "testube-bung",

          imagePath:
            "./bung.webp",

          description:
            "Used to close the halogenoalkane test tubes and minimise evaporation before the solutions are mixed.",
        },

        {
          id: "stopwatch",

          name: "Stopwatch",

          modelName:
            "stopwatch",

          imagePath:
            "./stopwatch.webp",

          description:
            "Used to measure the time taken for a precipitate to appear, allowing the rates of hydrolysis to be compared.",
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

        {lessonStep >=3 && lessonStep <10 && <SulfamicGuidelines guidelineData={guidelineData[0]}/>}

        {lessonStep===3 && (<DialogBox text={<>
          Click the <strong>Glass beaker</strong> and select <strong>left hand</strong>.          
          </>}/>
        )}
 
        {lessonStep === 4 &&  (
          <DialogBox 
            text={ 
              <>
                Click the <strong>Kettle</strong> and select
                <strong> Right hand</strong>.
              </>
            }
          />
        )} 

        {lessonStep === 4 && (
          <DialogBox 
            text={ 
              <>
                Click the <strong>Kettle</strong> and select
                <strong> Right hand</strong>.
              </>
            }
          />
        )} 


        
        {lessonStep === 5 && !isTouchDevice && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to enter{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}

        {lessonStep === 5 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pour Mode</strong>.
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 5 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(6)
              }}
            />
      )}

        {lessonStep === 6 && !isTouchDevice && (
          <DialogBox
            text={
              <>
                Scroll <strong>down</strong> to pour
                water from the <strong>kettle</strong>.
              </>
            }
          />
        )}

        {lessonStep === 6 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Pour From Kettle</strong>.
              </>
            }
          />
        )}



        {lessonStep === 7 && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to exit{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}


      {lessonStep === 8 && (
        <DialogBox
          text={
            <>
              Click the held <strong>Beaker</strong> and
              select <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}       


      {lessonStep === 9 && (
        <DialogBox
          text={
            <>
              Click the held <strong>Kettle</strong> and
              select <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}

        {lessonStep >=10 && lessonStep <19 && <SulfamicGuidelines guidelineData={guidelineData[1]}/>}

        {lessonStep === 10 && <DialogBox text={'Select Testube and click Left Hand Option'}/>}
        {lessonStep === 11 && <DialogBox text={'Click the held Testube and select Label (Iodobutane)'}/>}
        {lessonStep === 12 && <DialogBox text={'Click the Second Testube in The Rack and select Right hand Option'}/>}
        {lessonStep === 13 && <DialogBox text={'Click the held Testube and select Label (Iodobutane)'}/>}
        {lessonStep === 14 && <DialogBox text={'Keep Left Hand Testube on the rack'}/>}
        {lessonStep === 15 && <DialogBox text={'Now select The Last Testube and select Left Hand Option'}/>}
        {lessonStep === 16 && <DialogBox text={'Now click Tetsube and select label'}/>}
        {lessonStep === 17 && <DialogBox text={'Now keep the right hand testube back in table'}/>}
        {lessonStep === 18 && <DialogBox text={'Now keep the Left hand testube back in table'}/>}

        {lessonStep >=19 && lessonStep <41 && <SulfamicGuidelines guidelineData={guidelineData[2]}/>}

        {lessonStep === 19 && (
          <DialogBox
            text={
              <>
                Pick Up<strong> Measuring Cylinder</strong> to the
                <strong> Right Hand</strong>
              </>
            }
          />
        )}

        {lessonStep === 20 && (
          <DialogBox
            text={
              <>
                Click the held <strong>Measuring Cylinder</strong>{" "}
                and select <strong>Add Liquid</strong>.
              </>
            }
          />
        )}

        {lessonStep === 20.5 && (
          <DialogBox
            text={
              <>
                Add <strong>5 cm³ of ethanol</strong>.
              </>
            }
          />
        )}


        {lessonStep === 21 && (
          <DialogBox
            text={
              <>
                Click the labelled <strong>Iodobutane test tube</strong>{" "}
                and select the <strong>Left Hand</strong> option.
              </>
            }
          />
        )}

        {lessonStep === 22 && !isTouchDevice &&(
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to enter{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}
        {lessonStep === 22 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pour Mode</strong>.
              </>
            }
          />
        )}

      {isTouchDevice &&
          lessonStep === 22 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(23)
              }}
            />
      )}



        {lessonStep === 23 && !isTouchDevice &&(
          <DialogBox
            text={
              <>
                <strong>Scroll Down</strong> to pour the{" "}
                <strong>Ethanol</strong> into the <strong>Testube</strong>.
              </>
            }
          />
        )}


        {lessonStep === 23 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Pour From Measuring Cylinder</strong>.
              </>
            }
          />
        )}


        {lessonStep === 24 && <DialogBox text={'Press P to exit Pour Mode'}/>}

      {lessonStep === 25 && (
        <DialogBox
          text={
            <>
              Click the held <strong>Test Tube</strong> and
              select <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}      

      {lessonStep === 26 && (
          <DialogBox
            text={
              <>
                Click the labelled <strong>Bromobutane Test Tube</strong>{" "}
                and select the <strong>Left Hand</strong>
              </>
            }
          />
        )}
        
        
        {lessonStep === 27 && (
          <DialogBox
            text={
              <>
                Click the held <strong>Measuring Cylinder</strong>{" "}
                and select <strong>Add Ethanol 5cm³</strong>.
              </>
            }
          />
        )} 
        
        {lessonStep === 28 && (
          <DialogBox
            text={
              <>
                Add <strong>5 cm³ of ethanol</strong>.
              </>
            }
          />
        )}
        
        {lessonStep === 29 && isTouchDevice && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to enter{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}

        {lessonStep === 29 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pour Mode</strong>.
              </>
            }
          />
        )}        
        
      {isTouchDevice &&
          lessonStep === 29 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(30)
              }}
            />
      )}        


        {lessonStep === 30 && (
          <DialogBox
            text={
              <>
               <strong> Scroll Down</strong> to pour.
              </>
            }
          />
        )}

        {lessonStep === 32 && (
          <DialogBox
            text={
              <>
                Click the held <strong>Test Tube</strong> and
                select <strong>Keep Back on Table</strong>.
              </>
            }
          />
        )}
      {lessonStep === 33 && (
          <DialogBox
            text={
              <>
                Click the labelled <strong>Chlorobutane Test Tube</strong>{" "}
                and select the <strong>Left Hand</strong>
              </>
            }
          />
        )}
        {lessonStep === 34 && (
          <DialogBox
            text={
              <>
                Click the held <strong>Measuring Cylinder</strong>{" "}
                and select <strong>Add Ethanol 5cm³</strong>.
              </>
            }
          />
        )} 
        
        {lessonStep === 35 && !isTouchDevice && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to enter{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}
        {lessonStep === 35 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pour Mode</strong>.
              </>
            }
          />
        )}        
      {isTouchDevice &&
          lessonStep === 35 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(36)
              }}
            />
      )}       

        {lessonStep === 36 && !isTouchDevice && (
          <DialogBox
            text={
              <>
               <strong> Scroll Down</strong> to pour.
              </>
            }
          />
        )}

        {lessonStep === 36 && isTouchDevice &&  (
          <DialogBox
            text={
              <>
               <strong>Pour From Measuring Cylinder</strong>
              </>
            }
          />
        )}


        {lessonStep === 39 && (
          <DialogBox
            text={
              <>
                Click the <strong>Held Test Tube</strong> and
                select <strong>Keep Back on Table</strong>.
              </>
            }
          />
        )}
        
        {lessonStep === 40 && (
          <DialogBox
            text={
              <>
                Keep the <strong>Held Measuring Cylinder</strong>
                 <strong> Back On The Table</strong>.
              </>
            }
          />
        )}
{lessonStep >=3 && 
<ExperimentTaskSidebar
  title="Hydrolysis of Halogenoalkanes"
  tasks={[
    // =============================================
    // LESSON 10 — PREPARATION AND ETHANOL
    // =============================================

    {
      id: 1,
      text: "Prepare the warm water bath",
      selectedLesson: 10,
      startStep: 3,
      completedStep: 10,
      completedInLessons: [10.2, 10.3, 10.4, 10.5],
    },


    {
      id: 3,
      text: "Add ethanol to the iodobutane test tube",
      selectedLesson: 10,
      startStep: 19,
      completedStep: 26,
      completedInLessons: [10.2, 10.3, 10.4, 10.5],
    },

    {
      id: 4,
      text: "Add ethanol to the bromobutane test tube",
      selectedLesson: 10,
      startStep: 26,
      completedStep: 33,
      completedInLessons: [10.2, 10.3, 10.4, 10.5],
    },

    {
      id: 5,
      text: "Add ethanol to the chlorobutane test tube",
      selectedLesson: 10,
      startStep: 33,
      completedStep: 41,
      completedInLessons: [10.2, 10.3, 10.4, 10.5],
    },

    // =============================================
    // LESSON 10.2 — ADD HALOGENOALKANES
    // =============================================

    {
      id: 6,
      text: "Transfer iodobutane using the pipette",
      selectedLesson: 10.2,
      startStep: 41,
      completedStep: 53,
      completedInLessons: [10.3, 10.4, 10.5],
    },

    {
      id: 7,
      text: "Transfer bromobutane using the pipette",
      selectedLesson: 10.2,
      startStep: 53,
      completedStep: 63,
      completedInLessons: [10.3, 10.4, 10.5],
    },

    {
      id: 8,
      text: "Transfer chlorobutane using the pipette",
      selectedLesson: 10.2,
      startStep: 63,
      completedStep: 74,
      completedInLessons: [10.3, 10.4, 10.5],
    },

    // =============================================
    // LESSON 10.3 — PREPARE TEST TUBES
    // =============================================

    {
      id: 9,
      text: "Place bungs on all three test tubes",
      selectedLesson: 10.3,
      startStep: 74,
      completedStep: 77,
      completedInLessons: [10.4, 10.5],
    },

    {
      id: 10,
      text: "Place the test tubes in the water bath",
      selectedLesson: 10.3,
      startStep: 77,
      completedStep: 80,
      completedInLessons: [10.4, 10.5],
    },

    // =============================================
    // LESSON 10.4 — PREPARE SILVER NITRATE
    // =============================================

    {
      id: 11,
      text: "Prepare three silver nitrate test tubes",
      selectedLesson: 10.4,
      startStep: 80,
      completedStep: 96,
      completedInLessons: [10.5],
    },

    // =============================================
    // LESSON 10.5 — HEATING AND REACTIONS
    // =============================================

    {
      id: 12,
      text: "Warm the reactant solutions in the water bath",
      selectedLesson: 10.5,
      startStep: 96,
      completedStep: 99,
    },

    {
      id: 13,
      text: "React iodobutane with silver nitrate and observe",
      selectedLesson: 10.5,
      startStep: 99,
      completedStep: 106,
    },

    {
      id: 14,
      text: "React bromobutane with silver nitrate and observe",
      selectedLesson: 10.5,
      startStep: 106,
      completedStep: 113,
    },

    {
      id: 15,
      text: "React chlorobutane with silver nitrate and observe",
      selectedLesson: 10.5,
      startStep: 113,
      completedStep: 120,
    },
    
  ]}
/>}
        {lessonStep > 40 && <HydrolysisLesson02/>}

        </>
    )
}

export default HydrolysisLesson