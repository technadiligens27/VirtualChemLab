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
import HydrolysisResult from "./HydrolysisResult.jsx";
import HydrolysisSummary from "./HydrolysisSummary/HydrolysisSummary.jsx";
import { useResetLesson } from "../../ResetLessonButton/ResetLessonButton.jsx";
import QuestionCard from "../../QuestionCard/QuestionCard.jsx";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";

const HydrolysisLesson05 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,setIsModelCentre,showQuestionCardNo,
    setFillPipette,setIsReactionTimerRunning,setPipetteDroplet,setIsPlaceModelInBeaker,showEnthalyResultOne,setSelectedLeftHand,isTouchDevice,
    setShowEnthalyResultOne,setShowQuestionCardNo} =
     useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showSummary,
        setShowSummary,showResult,setShowResult
} = useContext(MainGuidelineContext);

  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef,
testube04Ref,testube05Ref,testube06Ref} = useContext(ModelContext)

    useEffect(()=>{
      if(lessonStep==98){
        setIsReactionTimerRunning(true)
      }
      if(lessonStep==99){
        setIsModelCentre(true)
        setSelectedLeftHand(null)
      }
    },[lessonStep])

    useEffect(() => {

    const model = normalBeakerRef?.current
    if (!model) return
    model.traverse((child) => {
        const childName =
        child.name?.toLowerCase() || ""

        if (
        child.isMesh &&
        childName.includes("liquid")
        ) {

        child.visible = true
        // Set liquid level
        child.scale.y = 0.6
        // Clone material to avoid affecting other models
        child.material = child.material.clone()
        // Set liquid colour
        child.material.color.set("#0073a0")
        child.material.opacity=0.35
        child.material.needsUpdate = true
        child.updateMatrixWorld(true)
        }
    })

    }, [])

    useEffect(()=>{
        if(lessonStep===120){
            setShowResult(true)
        }
    },[lessonStep])
        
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

    useEffect(()=>{
        setIsPlaceModelInBeaker(true);
        if(selectedLesson!==10.5){
           return
        }
        setLessonStep(96)
    },[])

useEffect(() => {

  const testubes = [
    { ref: testube01Ref, hideStep: 102 },
    { ref: testube02Ref, hideStep: 109 },
    { ref: testube03Ref, hideStep: 116 },
  ]

  testubes.forEach(({ ref, hideStep }) => {

    const model = ref?.current

    if (!model) return

    model.traverse((child) => {

      const childName = child.name?.toLowerCase() || ""

      if (childName.includes("bung")) {

        child.visible = lessonStep !== hideStep

        child.updateMatrixWorld(true)

      }

    })

  })

}, [lessonStep])


useEffect(() => {
  const testubeConfigs = [
    { ref: testube01Ref, scaleY: 15 },
    { ref: testube02Ref, scaleY: 39 },
    { ref: testube03Ref, scaleY: 68.5576 },
    { ref: testube04Ref, scaleY: 35 },
    { ref: testube05Ref, scaleY: 35 },
    { ref: testube06Ref, scaleY: 35 },
  ]

  testubeConfigs.forEach(({ ref, scaleY }) => {
    const model = ref?.current

    if (!model) return

    model.traverse((child) => {
      const childName = child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes("liquid") &&
        !childName.includes("bubble")
      ) {
        child.visible = true

        // Create an independent material
        child.material = child.material.clone()

        // Reset liquid colour
        child.material.color.set("#FFFFFF")
        child.material.transparent = true
        child.material.opacity = 0.35
        child.material.needsUpdate = true

        child.scale.y = scaleY

        child.updateMatrixWorld(true)
      }
    })
  })
}, [])

    useEffect(()=>{
        setSafetyStep(4)
        // setShowBunsenFlame(false)

        gogglesRef.current.visible = false 
        gloverightRef.current.visible = false 
        gloveleftRef.current.visible = false 
    },[])

useEffect(() => {

  const testubeRefs = [
    testube01Ref,
    testube02Ref,
    testube03Ref,
  ]

  testubeRefs.forEach((ref) => {

    const model = ref?.current
    if (!model) return
    model.traverse((child) => {

    const childName = child.name?.toLowerCase() || ""
      if (childName.includes("bung")) {
        child.visible = true
        child.updateMatrixWorld(true)
      }
    })
  })
}, [])
useEffect(() => {

  const testubeRefs = [
    testube01Ref,
    testube02Ref,
    testube03Ref,
    testube04Ref,
    testube05Ref,
    testube06Ref,
  ]

  testubeRefs.forEach((ref) => {

    const model = ref?.current

    if (!model) return

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (childName.includes("bubble")) {

        child.visible = false

      }

    })

  })

}, [])

    const resetLesson = useResetLesson()


    return(
        <>

        {lessonStep >=96 && lessonStep<117 &&<SulfamicGuidelines guidelineData={guidelineData[8]}/>}

        {lessonStep === 96 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Beaker</strong> again with your
                <strong> Left Hand</strong>.
            </>
            }
        />
        )}

        {lessonStep === 97 && (
            <DialogBox
                text={
                <>
                    Click the <strong>Held Beaker</strong> and select
                    <strong> Insert Tubes In Beaker</strong>.
                </>
                }
            />
        )}

        {lessonStep === 98 && (
            <DialogBox
                text={
                <>
                    Allow The <strong>Test Tubes</strong> To <strong>Heat</strong>
                </>
                }
            />
        )}

        {lessonStep === 99 && (
            <DialogBox
                text={
                <>
                   Click The<strong> Glass Beaker </strong>and Take The <strong>Iodobutane Test Tube</strong>
                </>
                }
            />
        )}


        {lessonStep === 100 && (
            <DialogBox
                text={
                <>
                   Now  Click The <strong> Glass Beaker </strong>and Take a <strong>Silver Nitrate Test Tube</strong>
                </>
                }
            />
        )}
        {lessonStep === 101 && !isTouchDevice && (
            <DialogBox
            text={
            <>
                Press <strong>P</strong> to enter
                <strong> Pouring Mode</strong>.
            </>
            }
            />
        )}
        {lessonStep === 101 && isTouchDevice &&(
            <DialogBox
            text={
            <>
                <strong>Enter Pour Mode</strong>
            </>
            }
            />
        )}
        {isTouchDevice &&
          lessonStep === 101 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(102)
              }}
            />
      )}

        {lessonStep === 102 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Scroll Down</strong> to pour the
                <strong> Silver Nitrate</strong> into the
                <strong> Iodobutane Solution </strong>.
            </>
            }
        />
        )}
        {lessonStep === 102 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Pour Silver Nitrate</strong> 
            </>
            }
        />
        )}
        {lessonStep === 103 && (
        <DialogBox
            text={
            <>
                <strong>This Reaction May Take Around 40-50 seconds</strong>
            </>
            }
        />
        )}

        {lessonStep === 104 && (
        <DialogBox
            text={
            <>
                Keep The <strong>Iodobutane Test Tube</strong> back
                on the <strong>Table</strong>.
            </>
            }
        />
        )}


        {lessonStep === 106 && (
        <DialogBox
                text={
                <>
                 Now Click The<strong> Glass Beaker </strong>and Take The <strong>Bromobutane Test Tube</strong>
                </>
                }
        />
        )}

        {lessonStep === 107 && (
        <DialogBox
            text={
            <>
             Click Again The<strong> Glass Beaker </strong>and Now Take a<strong> Second Silver Nitrate Test Tube</strong>

            </>
            }
        />
        )}

        {lessonStep === 108 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                Press <strong>P</strong> to enter
                <strong> Pouring Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 108 && isTouchDevice &&(
            <DialogBox
            text={
            <>
                <strong>Enter Pour Mode</strong>
            </>
            }
            />
        )}
        {isTouchDevice &&
          lessonStep === 108 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(109)
              }}
            />
      )}

        {lessonStep === 109 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Scroll Down</strong> to pour the
                <strong> Silver Nitrate</strong> into the
                <strong> Bromobutane Solution</strong>.
            </>
            }
        />
        )}
        {lessonStep === 109 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Pour Silver Nitrate</strong> 
            </>
            }
        />
        )}
        {lessonStep === 110 && (
        <DialogBox
            text={
            <>
                <strong>This Reaction May Take Over 1 Minute</strong>
            </>
            }
        />
        )}

        {lessonStep === 111 && (
        <DialogBox
            text={
            <>
                Keep The <strong>Bromobutane Test Tube</strong> back
                on the <strong>Table</strong>.
            </>
            }
        />
        )}

        {lessonStep === 112 && (
        <DialogBox
            text={
            <>
                Press <strong>P</strong> to exit
                <strong> Pouring Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 113 && (
        <DialogBox
            text={
            <>
             Click The<strong> Glass Beaker </strong>and Now Take The<strong> Chlorobutane Test Tube</strong>

            </>
            }
        />
        )}

        {lessonStep === 114 && (
        <DialogBox
            text={
            <>
              Click Again The<strong> Glass Beaker </strong>and Now Take The<strong> Third Silver Nitrate Test Tube</strong>
            </>
            }
        />
        )}

        {lessonStep === 115 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                Press <strong>P</strong> to Enter
                <strong> Pouring Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 115 && isTouchDevice &&(
            <DialogBox
            text={
            <>
                <strong>Enter Pour Mode</strong>
            </>
            }
            />
        )}
        {isTouchDevice &&
          lessonStep === 115 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(116)
              }}
            />
      )}


        {lessonStep === 116 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Scroll Down</strong> to pour the
                <strong> Silver Nitrate</strong> into the
                <strong> Chlorobutane Solution</strong>.
            </>
            }
        />
        )}
        {lessonStep === 116 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Pour Silver Nitrate</strong> 
            </>
            }
        />
        )}
        {lessonStep === 117 && (
        <DialogBox
            text={
            <>
                <strong>This Reaction May Take Over 9 Minutes</strong>
            </>
            }
        />
        )}

        {lessonStep === 118 && (
        <DialogBox
            text={
            <>
                Keep The <strong>Chlorobutane Test Tube</strong> back
                on the <strong>Table</strong>.
            </>
            }
        />
        )}

        {lessonStep >118 && showResult && <HydrolysisResult/>}

        {lessonStep >= 120 && (
        <DialogBox
            text={
            <>
                <strong>Lesson Finished!!</strong>
            </>
            }
            button1Text={!showSummary ? "Summary" : "Result"}
            button2Text="End Lesson"

            onbtnClick={() => {
            if (!showSummary) {
                setShowSummary(true)
                setShowResult(false)
            } else {
                setShowSummary(false)
                setShowResult(true)
            }
            }}

            onbtn2Click={() => {
            resetLesson()
            }}
        />
        )}

        {showSummary && <HydrolysisSummary onResult={()=>{setShowResult(true);setShowSummary(false)}} onQuestions={()=>{setShowQuestionCardNo(10.1);setShowSummary(false)}} onEndLesson={()=>{resetLesson()}}/>}

{showQuestionCardNo === 10.1 && (
  <QuestionCard
    questionSetTitle="Question Set — Hydrolysis of Halogenoalkanes"
    questionNumber={1}
    question="Which halogenoalkane produced a precipitate in the shortest time?"
    answers={[
      {
        id: "A",
        text: "1-Chlorobutane",
      },
      {
        id: "B",
        text: "1-Bromobutane",
      },
      {
        id: "C",
        text: "1-Iodobutane",
      },
      {
        id: "D",
        text: "All reacted at the same rate",
      },
    ]}
    correctAnswer="C"
    hintText="Think about which test tube became cloudy first."
    correctMessage="Correct! 1-Iodobutane hydrolysed the fastest."
    incorrectMessage="Incorrect. 1-Iodobutane produced a precipitate in the shortest time."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(10.2)}}
    onExit={() => {setShowQuestionCardNo(null);setLessonStep(121)}}
  />
)}

{showQuestionCardNo === 10.2 && (
  <QuestionCard
    questionSetTitle="Question Set — Hydrolysis of Halogenoalkanes"
    questionNumber={2}
    question="What colour precipitate was formed during the hydrolysis of bromobutane?"
    answers={[
      {
        id: "A",
        text: "White",
      },
      {
        id: "B",
        text: "Cream",
      },
      {
        id: "C",
        text: "Yellow",
      },
      {
        id: "D",
        text: "Blue",
      },
    ]}
    correctAnswer="B"
    hintText="Think about the colour of silver bromide."
    correctMessage="Correct! Silver bromide (AgBr) forms a cream-coloured precipitate."
    incorrectMessage="Incorrect. Bromobutane releases bromide ions, which react with silver ions to form a cream precipitate."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(10.3)}}
    onExit={() => {setShowQuestionCardNo(null);setLessonStep(121)}}
  />
)}

{showQuestionCardNo === 10.3 && (
  <QuestionCard
    questionSetTitle="Question Set — Hydrolysis of Halogenoalkanes"
    questionNumber={3}
    question="Why does 1-iodobutane hydrolyse faster than 1-chlorobutane?"
    answers={[
      {
        id: "A",
        text: "The carbon–iodine bond is weaker than the carbon–chlorine bond",
      },
      {
        id: "B",
        text: "The carbon–iodine bond is stronger than the carbon–chlorine bond",
      },
      {
        id: "C",
        text: "Iodobutane contains more carbon atoms",
      },
      {
        id: "D",
        text: "Chlorobutane does not undergo hydrolysis",
      },
    ]}
    correctAnswer="A"
    hintText="Consider the energy required to break the carbon–halogen bond."
    correctMessage="Correct! The weaker carbon–iodine bond requires less energy to break."
    incorrectMessage="Incorrect. The carbon–iodine bond has a lower bond enthalpy than the carbon–chlorine bond."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(10.4)}}
    onExit={() => {setShowQuestionCardNo(null);setLessonStep(121)}}
  />
)}

{showQuestionCardNo === 10.4 && (
  <QuestionCard
    questionSetTitle="Question Set — Hydrolysis of Halogenoalkanes"
    questionNumber={4}
    question="Why were all the reactant solutions heated to the same temperature before mixing?"
    answers={[
      {
        id: "A",
        text: "To change the colour of silver nitrate",
      },
      {
        id: "B",
        text: "To evaporate all the ethanol",
      },
      {
        id: "C",
        text: "To prevent the formation of precipitates",
      },
      {
        id: "D",
        text: "To ensure a fair comparison of the reaction rates",
      },
    ]}
    correctAnswer="D"
    hintText="Temperature affects the rate of a chemical reaction."
    correctMessage="Correct! Keeping the temperature constant ensures that temperature differences do not affect the comparison."
    incorrectMessage="Incorrect. Temperature must be controlled because it affects the rate of hydrolysis."
    submitButtonText="Submit Answer"
    continueButtonText="Finish Questions"
    onContinue={() => {setShowQuestionCardNo(null);setLessonStep(120)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}            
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
/>
        </>
    )
}

export default HydrolysisLesson05