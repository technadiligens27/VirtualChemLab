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
import {bromineWaterGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"


const AnalysisUnknownLesson02 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,setShowQuestionCardNo,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,showQuestionCardNo,setMobileSwirl,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
    setShowResult,showResult,showSummary,setShowSummary
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef} = useContext(ModelContext)
 
    const resetLesson = useResetLesson()



    useEffect(()=>{
      gogglesRef.current.visible=false
      gloveleftRef.current.visible=false
      gloverightRef.current.visible=false

    },[])

    useEffect(()=>{
      setSafetyStep(4)
        if(selectedLesson!==17.1)return
        setLessonStep(15)
    },[])

    useEffect(()=>{
      setIsModelCentre(true)
    },[])


  // useEffect(() => {
  //   const model = normalBeakerRef?.current

  //   if (!model) return

  //   model.traverse((child) => {
  //     const childName = child.name?.toLowerCase() || ""

  //     if (
  //       child.isMesh &&
  //       childName.includes("liquid") 
  //     ) {
  //       // Clone material independently
  //       child.material = child.material.clone()

  //       child.visible = true
  //       child.scale.y = 0.6

  //       // Set liquid colour and opacity
  //       child.material.color.set("#0073a0")
  //       child.material.transparent = true
  //       child.material.opacity = 0.35
  //       child.material.needsUpdate = true

  //       child.updateMatrixWorld(true)
  //     }
  //   })
  // 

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
      
      {lessonStep>=15 && lessonStep <24 && <SulfamicGuidelines guidelineData={bromineWaterGuidelineData[3]}/>}

        {lessonStep === 15 &&  (
          <DialogBox 
            text={ 
              <>
               Click the  <strong>Test Tube Rack </strong> and Pick Up the <strong>First Test Tube </strong>
              </>
            }
          />
        )}

        {lessonStep === 16 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Continously Scroll Down</strong>  to <strong> Gently Swirl </strong> the <strong>Test Tube </strong>
              </>
            }
          />
        )}
        {lessonStep === 16 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong> Gently Swirl </strong> the <strong>Test Tube </strong>
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 16 &&
           (

            <MobileDialogBox
              button1Text="Swirl"
              onbtnClick={() => {
                setMobileSwirl(true)
              }}
            />
      )}

        {lessonStep === 17 &&  (
          <DialogBox 
            text={ 
              <>
              Click<strong> Held Test Tube </strong>  and <strong> Keep Back On Table</strong>
              </>
            }
          />
        )}

        {lessonStep === 18 &&  (
          <DialogBox 
            text={ 
              <>
              Now Click the  <strong>Test Tube Rack </strong> and Pick Up the <strong>Second Test Tube </strong>
              </>
            }
          />
        )}
        {lessonStep === 19 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Continously Scroll Down</strong>  to <strong> Gently Swirl </strong> the <strong>Test Tube </strong>
              </>
            }
          />
        )}

        {lessonStep === 19 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong> Gently Swirl </strong> the <strong>Test Tube </strong>
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 19 &&
           (

            <MobileDialogBox
              button1Text="Swirl"
              onbtnClick={() => {
                setMobileSwirl(true)
              }}
            />
      )}

        {lessonStep === 20 &&  (
          <DialogBox 
            text={ 
              <>
              Click<strong> Held Test Tube </strong>  and <strong> Keep Back On Table</strong>
              </>
            }
          />
        )}


        {lessonStep === 21 &&  (
          <DialogBox 
            text={ 
              <>
              Now Click the  <strong>Test Tube Rack </strong> and Pick Up the <strong>Third Test Tube </strong>
              </>
            }
          />
        )}

        {lessonStep === 22 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Continously Scroll Down</strong>  to <strong> Gently Swirl </strong> the <strong>Test Tube </strong>
              </>
            }
          />
        )}


        {lessonStep === 22 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong> Gently Swirl </strong> the <strong>Test Tube </strong>
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 22 &&
           (

            <MobileDialogBox
              button1Text="Swirl"
              onbtnClick={() => {
                setMobileSwirl(true)
              }}
            />
      )}


        {lessonStep === 23 &&  (
          <DialogBox 
            text={ 
              <>
              Click<strong> Held Test Tube </strong>  and <strong> Keep Back On Table</strong>
              </>
            }
          />
        )}

        {lessonStep >= 24 &&  <BromineWaterSummary onQuestions={()=>{setShowQuestionCardNo(17.1);setShowSummary(false)}} onEndLesson={()=>{resetLesson()}}/>}

        {lessonStep > 23 && (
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

{showQuestionCardNo === 17.1 && (
  <QuestionCard
    questionSetTitle="Question Set — Bromine Water Test"
    questionNumber={1}
    question="What is the initial colour of bromine water?"
    answers={[
      {
        id: "A",
        text: "Blue",
      },
      {
        id: "B",
        text: "Orange",
      },
      {
        id: "C",
        text: "Colourless",
      },
      {
        id: "D",
        text: "Green",
      },
    ]}
    correctAnswer="B"
    hintText="Recall the colour of the reagent before adding it to the unknown liquids."
    correctMessage="Correct! Bromine water has an orange colour before reacting with the unknown liquids."
    incorrectMessage="Incorrect. Bromine water is orange before the reaction takes place."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(17.2)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 17.2 && (
  <QuestionCard
    questionSetTitle="Question Set — Bromine Water Test"
    questionNumber={2}
    question="Which colour change indicates a positive bromine water test?"
    answers={[
      {
        id: "A",
        text: "Colourless to orange",
      },
      {
        id: "B",
        text: "Orange to blue",
      },
      {
        id: "C",
        text: "Orange to colourless",
      },
      {
        id: "D",
        text: "Orange remains unchanged",
      },
    ]}
    correctAnswer="C"
    hintText="Think about what happens to the colour when bromine is consumed during the reaction."
    correctMessage="Correct! Bromine water changes from orange to colourless in a positive test."
    incorrectMessage="Incorrect. A positive bromine water test is indicated by the disappearance of the orange colour."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(17.3)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 17.3 && (
  <QuestionCard
    questionSetTitle="Question Set — Bromine Water Test"
    questionNumber={3}
    question="Which functional group in alkenes reacts with bromine water?"
    answers={[
      {
        id: "A",
        text: "Carbon–carbon double bond (C=C)",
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
        text: "Carbon–carbon single bond (C–C)",
      },
    ]}
    correctAnswer="A"
    hintText="Consider the structural feature that makes alkenes unsaturated."
    correctMessage="Correct! The carbon–carbon double bond reacts with bromine through electrophilic addition."
    incorrectMessage="Incorrect. Alkenes contain a carbon–carbon double bond that reacts with bromine, causing decolourisation."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(17.4)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 17.4 && (
  <QuestionCard
    questionSetTitle="Question Set — Bromine Water Test"
    questionNumber={4}
    question="Why were the test tubes gently swirled after adding bromine water?"
    answers={[
      {
        id: "A",
        text: "To increase the temperature of the liquids",
      },
      {
        id: "B",
        text: "To evaporate the bromine water",
      },
      {
        id: "C",
        text: "To prevent the reaction from occurring",
      },
      {
        id: "D",
        text: "To ensure thorough mixing of the reactants",
      },
    ]}
    correctAnswer="D"
    hintText="Think about the importance of contact between the unknown liquid and bromine water."
    correctMessage="Correct! Gentle swirling ensures thorough mixing and sufficient contact between the reactants."
    incorrectMessage="Incorrect. Swirling helps the reactants mix thoroughly, allowing the colour change to be observed clearly."
    submitButtonText="Submit Answer"
    continueButtonText="Finish Questions"
    onContinue={() => {setShowQuestionCardNo(null)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}
        {lessonStep >=15 && <ExperimentTaskSidebar
  title="Bromine Water Test"
  tasks={[
    // =============================================
    // LESSON 17 — ADD BROMINE WATER
    // =============================================

    {
      id: 1,
      text: "Draw bromine water into the pipette",
      selectedLesson: 17,
      startStep: 4,
      completedStep: 9.5,
      completedInLessons: [17.1],
    },

    {
      id: 2,
      text: "Add bromine water to the first test tube",
      selectedLesson: 17,
      startStep: 9.5,
      completedStep: 11,
      completedInLessons: [17.1],
    },

    {
      id: 3,
      text: "Add bromine water to the second test tube",
      selectedLesson: 17,
      startStep: 11,
      completedStep: 12.5,
      completedInLessons: [17.1],
    },

    {
      id: 4,
      text: "Add bromine water to the third test tube",
      selectedLesson: 17,
      startStep: 12.5,
      completedStep: 15,
      completedInLessons: [17.1],
    },

    // =============================================
    // LESSON 17.1 — SWIRL AND OBSERVE
    // =============================================

    {
      id: 5,
      text: "Gently swirl the first test tube and observe the colour change",
      selectedLesson: 17.1,
      startStep: 15,
      completedStep: 18,
    },

    {
      id: 6,
      text: "Gently swirl the second test tube and observe the colour change",
      selectedLesson: 17.1,
      startStep: 18,
      completedStep: 21,
    },

    {
      id: 7,
      text: "Gently swirl the third test tube and observe the colour change",
      selectedLesson: 17.1,
      startStep: 21,
      completedStep: 24,
    },
  ]}
/>}
        </>
    )
}

export default AnalysisUnknownLesson02