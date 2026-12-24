import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext.jsx";
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext.jsx";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview.jsx";
import { useContext, useEffect } from "react";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx";
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext.jsx";
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";
import {effectOfMolecularData,guidelineData} from "../../Data/effectOfMolecularData/effectOfMolecularData.jsx"
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview.jsx";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";
import ConfirmResetLesson from "../../ConfirmResetLesson/ConfirmResetLesson.jsx";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx";
import BromineWaterSummary from "../../Summary/BromineWaterSummary/BromineWaterSummary.jsx";
import QuestionCard from "../../QuestionCard/QuestionCard.jsx";
import { useResetLesson } from "../../ResetLessonButton/ResetLessonButton.jsx";
import {bromineWaterGuidelineData, fehlingGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"
import FehlingsTestSummary from "../../Summary/FehlingsTestSummary/FehlingsTestSummary.jsx";


const FehlingLessonOrganic02 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,setShowQuestionCardNo,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,showQuestionCardNo,setMobileSwirl,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
    setShowResult,showResult,showSummary,setShowSummary
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref, testube07Ref,boilingTube01Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,mainThermometerRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef} = useContext(ModelContext)
 
    const resetLesson = useResetLesson()



    useEffect(()=>{
      gogglesRef.current.visible=false
      gloveleftRef.current.visible=false
      gloverightRef.current.visible=false

    },[])

    useEffect(()=>{
      if(lessonStep==18){
        mainThermometerRef.current.visible = false
      }
    },[lessonStep])
useEffect(()=>{
  if(boilingTube01Ref.current){
    boilingTube01Ref.current.visible = false
  }
  if(testube07Ref.current){
    testube07Ref.current.visible = true
  }
},[])   
    useEffect(()=>{
      setSafetyStep(4)
        if(selectedLesson!==19.1)return
        setLessonStep(16)
    },[])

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
    { ref: testube07Ref, scaleY: 86.123 },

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

        child.material.color.set("#2878C8")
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
      
<ExperimentTaskSidebar
  title="Fehling's Test"
  tasks={[
    // =============================================
    // LESSON 19 — ADD FEHLING'S SOLUTION
    // =============================================

    {
      id: 1,
      text: "Draw Fehling's solution into the pipette",
      selectedLesson: 19,
      startStep: 4,
      completedStep: 9.5,
      completedInLessons: [19.1],
    },

    {
      id: 2,
      text: "Add Fehling's solution to the first test tube",
      selectedLesson: 19,
      startStep: 9.5,
      completedStep: 11,
      completedInLessons: [19.1],
    },

    {
      id: 3,
      text: "Add Fehling's solution to the second test tube",
      selectedLesson: 19,
      startStep: 11,
      completedStep: 12.5,
      completedInLessons: [19.1],
    },

    {
      id: 4,
      text: "Add Fehling's solution to the third test tube",
      selectedLesson: 19,
      startStep: 12.5,
      completedStep: 14.5,
      completedInLessons: [19.1],
    },

    {
      id: 5,
      text: "Add Fehling's solution to the positive control test tube",
      selectedLesson: 19,
      startStep: 14.5,
      completedStep: 16,
      completedInLessons: [19.1],
    },

    // =============================================
    // LESSON 19.1 — HEAT AND OBSERVE
    // =============================================

    {
      id: 6,
      text: "Place all four test tubes into the warm water bath",
      selectedLesson: 19.1,
      startStep: 16,
      completedStep: 17,
    },

    {
      id: 7,
      text: "Observe and compare the colour changes and precipitate formation",
      selectedLesson: 19.1,
      startStep: 17,
      completedStep: 24,
    },
  ]}
/>
  {lessonStep>=16 && lessonStep<19 &&<SulfamicGuidelines guidelineData={fehlingGuidelineData[2]} />}

        {lessonStep === 16 &&  (
          <DialogBox 
            text={ 
              <>
               Now <strong>Pick Up</strong> the <strong>Water Bath</strong>
              </>
            }
          />
        )}



        {lessonStep === 17 &&  (
          <DialogBox 
            text={ 
              <>
              Click<strong> Held Water Bath </strong>  and select <strong>Insert Tubes In Beaker</strong>
              </>
            }
          />
        )}

        {lessonStep === 18 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Observe</strong>
              </>
            }
          />
        )}
        {lessonStep === 19 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Keep Held Water Bath Back On The Table</strong>
              </>
            }
          />
        )}


        {lessonStep > 19 &&  <FehlingsTestSummary  onQuestions={()=>{setShowQuestionCardNo(19.1);setShowSummary(false)}} onEndLesson={()=>{resetLesson()}}/>}

        {lessonStep > 19 && (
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

{showQuestionCardNo === 19.1 && (
  <QuestionCard
    questionSetTitle="Question Set — Fehling's Test"
    questionNumber={1}
    question="What is the initial colour of Fehling's solution?"
    answers={[
      {
        id: "A",
        text: "Orange",
      },
      {
        id: "B",
        text: "Blue",
      },
      {
        id: "C",
        text: "Brick red",
      },
      {
        id: "D",
        text: "Green",
      },
    ]}
    correctAnswer="B"
    hintText="Recall the colour of the reagent before adding it to the unknown organic liquids."
    correctMessage="Correct! Fehling's solution has a blue colour due to the presence of copper(II) ions."
    incorrectMessage="Incorrect. Fehling's solution is blue before the reaction takes place."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(19.2)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 19.2 && (
  <QuestionCard
    questionSetTitle="Question Set — Fehling's Test"
    questionNumber={2}
    question="Which observation indicates a positive Fehling's test?"
    answers={[
      {
        id: "A",
        text: "Formation of a white precipitate",
      },
      {
        id: "B",
        text: "The solution remains blue",
      },
      {
        id: "C",
        text: "Formation of a brick-red precipitate",
      },
      {
        id: "D",
        text: "Formation of gas bubbles",
      },
    ]}
    correctAnswer="C"
    hintText="Think about the solid formed when copper(II) ions are reduced during the reaction."
    correctMessage="Correct! A positive Fehling's test produces a brick-red copper(I) oxide precipitate."
    incorrectMessage="Incorrect. A positive Fehling's test is indicated by the formation of a brick-red precipitate."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(19.3)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 19.3 && (
  <QuestionCard
    questionSetTitle="Question Set — Fehling's Test"
    questionNumber={3}
    question="Which functional group is Fehling's solution commonly used to identify?"
    answers={[
      {
        id: "A",
        text: "Aldehyde group (–CHO)",
      },
      {
        id: "B",
        text: "Hydroxyl group (–OH)",
      },
      {
        id: "C",
        text: "Carboxyl group (–COOH)",
      },
      {
        id: "D",
        text: "Carbon–carbon double bond (C=C)",
      },
    ]}
    correctAnswer="A"
    hintText="Consider the functional group that can be oxidised to a carboxylate ion during this reaction."
    correctMessage="Correct! Fehling's solution is commonly used to identify aldehydes, which reduce copper(II) ions to copper(I) oxide."
    incorrectMessage="Incorrect. Fehling's solution is commonly used to test for aldehyde functional groups."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(19.4)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 19.4 && (
  <QuestionCard
    questionSetTitle="Question Set — Fehling's Test"
    questionNumber={4}
    question="Why were the test tubes placed in a warm water bath?"
    answers={[
      {
        id: "A",
        text: "To evaporate Fehling's solution",
      },
      {
        id: "B",
        text: "To prevent precipitate formation",
      },
      {
        id: "C",
        text: "To dilute the reaction mixtures",
      },
      {
        id: "D",
        text: "To increase the rate of reaction",
      },
    ]}
    correctAnswer="D"
    hintText="Think about how increasing the temperature affects the rate of a chemical reaction."
    correctMessage="Correct! Warming the reaction mixtures increases the reaction rate and encourages precipitate formation in positive samples."
    incorrectMessage="Incorrect. The warm water bath increases the rate of reaction, allowing positive results to be observed more readily."
    submitButtonText="Submit Answer"
    continueButtonText="Finish Questions"
    onContinue={() => {setShowQuestionCardNo(null)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

        </>
    )
}

export default FehlingLessonOrganic02