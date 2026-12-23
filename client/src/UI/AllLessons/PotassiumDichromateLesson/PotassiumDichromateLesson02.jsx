import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext.jsx";
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext.jsx";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview.jsx";
import { useContext, useEffect } from "react";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx";
import SafetyScreen from "../../SafetyScreen/SafetyScreen.jsx";
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext.jsx";

import { useResetLesson } from "../../ResetLessonButton/ResetLessonButton.jsx";
import QuestionCard from "../../QuestionCard/QuestionCard.jsx";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";
import {potassiumDichromateData,potassiumDichromateGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview.jsx";
import PotassiumDichromateSummary from "../../Summary/PotassiumDichromateSummary/PotassiumDichromateSummary.jsx";
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";


const PotassiumDichromateLesson02 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,setIsModelCentre,showQuestionCardNo,
    setFillPipette,setIsReactionTimerRunning,setPipetteDroplet,setIsPlaceModelInBeaker,showEnthalyResultOne,setSelectedLeftHand,isTouchDevice,
    setShowEnthalyResultOne,setShowQuestionCardNo,} =
     useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showSummary,
        setShowSummary,showResult,setShowResult,showApparatus,setShowApparatus
} = useContext(MainGuidelineContext);

  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef,mainThermometerRef,
testube04Ref,testube05Ref,testube06Ref} = useContext(ModelContext)

useEffect(()=>{
  if(selectedLesson!=18.1)return
    setLessonStep(15)
},[])
    useEffect(()=>{
        setSafetyStep(4)

      gogglesRef.current.visible=false
      gloveleftRef.current.visible=false
      gloverightRef.current.visible=false

    },[])
useEffect(()=>{
    setIsModelCentre(true)
},[])


  useEffect(()=>{
    if(lessonStep==17){
      mainThermometerRef.current.visible=false;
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


 const resetLesson = useResetLesson();

    useEffect(()=>{
      setIsModelCentre(true)
    },[])


  useEffect(() => {
    const model = normalBeakerRef?.current

    if (!model) return

    model.traverse((child) => {
      const childName = child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes("liquid") &&
        !childName.includes("bubble")
      ) {
        // Clone material independently
        child.material = child.material.clone()

        child.visible = true
        child.scale.y = 0.6

        // Set liquid colour and opacity
        child.material.color.set("#0073a0")
        child.material.transparent = true
        child.material.opacity = 0.35
        child.material.needsUpdate = true

        child.updateMatrixWorld(true)
      }
    })
  }, [])

useEffect(() => {
  const testubeConfigs = [
    { ref: testube01Ref, scaleY: 20.5239},
    { ref: testube02Ref, scaleY: 86.123 },
    { ref: testube03Ref, scaleY: 86.123 },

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
        // Clone material and colour independently
        child.material = child.material.clone()
        child.material.color = child.material.color.clone()

        child.visible = true
        child.scale.y = scaleY

        child.material.color.set("#D9822B")
        child.material.transparent = true
        child.material.opacity = 0.35
        child.material.needsUpdate = true

        child.updateMatrixWorld(true)
      }
    })
  })
}, [])



    return(
        <>
        {lessonStep>=15 && lessonStep<17.5 && <SulfamicGuidelines guidelineData={potassiumDichromateGuidelineData[2]}/>}
        {lessonStep === 15  &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Pick Up</strong> The <strong>Water Bath </strong>
              </>
            }
          />
        )}
        {lessonStep === 16  &&  (
          <DialogBox 
            text={ 
              <>
               Click the <strong>Held Glass Beaker</strong> and select <strong>Insert Tubes</strong>
              </>
            }
          />
        )}

        {lessonStep === 17  &&  (
          <DialogBox 
            text={ 
              <>
                <strong>Observe The Colour Change</strong>
              </>
            }
          />
        )}
        {lessonStep === 17.5  &&  (
          <DialogBox 
            text={ 
              <>
                <strong>Keep Water Bath Back In Table</strong>
              </>
            }
          />
        )}

      {lessonStep>17.5 && <PotassiumDichromateSummary onQuestions={()=>setShowQuestionCardNo(18.1)} onEndLesson={()=>{resetLesson}}/>}

        {lessonStep > 17.5 && (
        <DialogBox
            text={
            <>
                <strong>Lesson Finished!!</strong>
            </>
            }
            button2Text="End Lesson"



            onbtn2Click={() => {
            resetLesson()
            }}
        />
        )}


{showQuestionCardNo === 18.1 && (
  <QuestionCard
    questionSetTitle="Question Set — Acidified Potassium Dichromate Test"
    questionNumber={1}
    question="Which colour change indicates a positive acidified potassium dichromate(VI) test?"
    answers={[
      {
        id: "A",
        text: "Green to orange",
      },
      {
        id: "B",
        text: "Orange to green",
      },
      {
        id: "C",
        text: "Orange to colourless",
      },
      {
        id: "D",
        text: "Blue to green",
      },
    ]}
    correctAnswer="B"
    hintText="Recall the colour change observed in the first test tube after heating."
    correctMessage="Correct! Acidified potassium dichromate(VI) changes from orange to green when it is reduced during the oxidation reaction."
    incorrectMessage="Incorrect. A positive acidified potassium dichromate(VI) test is indicated by a colour change from orange to green."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(18.2)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 18.2 && (
  <QuestionCard
    questionSetTitle="Question Set — Acidified Potassium Dichromate Test"
    questionNumber={2}
    question="Which types of alcohol can be oxidised by acidified potassium dichromate(VI) under these conditions?"
    answers={[
      {
        id: "A",
        text: "Only tertiary alcohols",
      },
      {
        id: "B",
        text: "Only secondary alcohols",
      },
      {
        id: "C",
        text: "Primary and secondary alcohols",
      },
      {
        id: "D",
        text: "All types of alcohols",
      },
    ]}
    correctAnswer="C"
    hintText="Consider which types of alcohol can undergo oxidation under normal laboratory conditions."
    correctMessage="Correct! Primary and secondary alcohols can be oxidised by acidified potassium dichromate(VI), whereas tertiary alcohols generally resist oxidation under these conditions."
    incorrectMessage="Incorrect. Primary and secondary alcohols undergo oxidation, while tertiary alcohols generally do not react under these conditions."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(18.3)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 18.3 && (
  <QuestionCard
    questionSetTitle="Question Set — Acidified Potassium Dichromate Test"
    questionNumber={3}
    question="Why were the test tubes placed in a warm water bath?"
    answers={[
      {
        id: "A",
        text: "To increase the rate of the oxidation reaction",
      },
      {
        id: "B",
        text: "To prevent oxidation from occurring",
      },
      {
        id: "C",
        text: "To evaporate all the unknown liquids",
      },
      {
        id: "D",
        text: "To dilute the potassium dichromate solution",
      },
    ]}
    correctAnswer="A"
    hintText="Think about how increasing temperature affects the rate of a chemical reaction."
    correctMessage="Correct! The warm water bath provides controlled heating and increases the rate of the oxidation reaction."
    incorrectMessage="Incorrect. The warm water bath increases the rate of oxidation while providing controlled heating."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(18.4)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 18.4 && (
  <QuestionCard
    questionSetTitle="Question Set — Acidified Potassium Dichromate Test"
    questionNumber={4}
    question="Which ions are responsible for the green colour observed after a positive reaction?"
    answers={[
      {
        id: "A",
        text: "Dichromate(VI) ions",
      },
      {
        id: "B",
        text: "Potassium ions",
      },
      {
        id: "C",
        text: "Hydrogen ions",
      },
      {
        id: "D",
        text: "Chromium(III) ions",
      },
    ]}
    correctAnswer="D"
    hintText="Consider which chromium ions are formed when dichromate(VI) ions gain electrons."
    correctMessage="Correct! Orange dichromate(VI) ions are reduced to green chromium(III) ions during the oxidation reaction."
    incorrectMessage="Incorrect. The green colour is caused by chromium(III) ions formed when dichromate(VI) ions are reduced."
    submitButtonText="Submit Answer"
    continueButtonText="Finish Questions"
    onContinue={() => {setShowQuestionCardNo(null)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}


<ExperimentTaskSidebar
  title="Potassium Dichromate(VI) Test"
  tasks={[
    // =============================================
    // LESSON 18 — ADD POTASSIUM DICHROMATE
    // =============================================

    {
      id: 1,
      text: "Draw acidified potassium dichromate(VI) into the pipette",
      selectedLesson: 18,
      startStep: 3,
      completedStep: 8,
      completedInLessons: [18.1],
    },

    {
      id: 2,
      text: "Add potassium dichromate(VI) to the first test tube",
      selectedLesson: 18,
      startStep: 8,
      completedStep: 11,
      completedInLessons: [18.1],
    },

    {
      id: 3,
      text: "Add potassium dichromate(VI) to the second test tube",
      selectedLesson: 18,
      startStep: 11,
      completedStep: 13,
      completedInLessons: [18.1],
    },

    {
      id: 4,
      text: "Add potassium dichromate(VI) to the third test tube",
      selectedLesson: 18,
      startStep: 13,
      completedStep: 15,
      completedInLessons: [18.1],
    },

    // =============================================
    // LESSON 18.1 — HEAT AND OBSERVE
    // =============================================

    {
      id: 5,
      text: "Place the three test tubes into the warm water bath",
      selectedLesson: 18.1,
      startStep: 15,
      completedStep: 17,
    },

    {
      id: 6,
      text: "Observe and compare the colour changes in the three test tubes",
      selectedLesson: 18.1,
      startStep: 17,
      completedStep: 18,
    },
  ]}
/>
        </>
    )
}

export default PotassiumDichromateLesson02