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
import {bariumChlorideGuidelineData, bromineWaterGuidelineData, silverNitrateGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"
import BariumChlorideSummary from "../../Summary/BariumChlorideSummary/BariumChlorideSummary.jsx";


const BariumChlorideLesson02 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,setShowQuestionCardNo,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,showQuestionCardNo,setMobileSwirl,setSelectedRightHand,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
    setShowResult,showResult,showSummary,setShowSummary
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref,ammoniaBottleRef,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,pipetteRef,pipetteRefOriginalStateRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef,boilingTube01Ref,spoonRef} = useContext(ModelContext)
 
    const resetLesson = useResetLesson()

useEffect(()=>{
  if(boilingTube01Ref.current){
    boilingTube01Ref.current.visible = false
  }
  if(spoonRef.current){
    spoonRef.current.visible = false
  }
  if(ammoniaBottleRef.current){
  ammoniaBottleRef.current.visible = true
}
},[])  

    useEffect(()=>{
      gogglesRef.current.visible=false
      gloveleftRef.current.visible=false
      gloverightRef.current.visible=false

    },[])

    useEffect(()=>{
      setSafetyStep(4)
        if(selectedLesson!==22.1)return
        setLessonStep(16)
    },[])

    useEffect(()=>{
      setIsModelCentre(true)
    },[])
useEffect(() => {

  const pipette = pipetteRef.current

  if (!pipette || !pipetteRefOriginalStateRef.current) return

  setSelectedRightHand({
    hand: "right",
    name: "pipette",
    ref: pipetteRef,
    originalParent: pipetteRefOriginalStateRef.current.parent,
    originalPosition: pipetteRefOriginalStateRef.current.position.clone(),
    originalRotation: pipetteRefOriginalStateRef.current.rotation.clone(),
  })

}, [])
    useEffect(()=>{
      if([31,37].includes(lessonStep)){
        setIsPipetteMode(false)
      }

      if([16,29,34].includes(lessonStep)){
          setFillPipette(false)
          setIsPipetteFilled(false)
          setPipetteDroplet(false)
        }
    },[lessonStep])
 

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

        child.material.color.set("#ffffff")
        child.material.transparent = true
        child.material.opacity = 0.35
        child.material.needsUpdate = true

        child.updateMatrixWorld(true)
      }
    })
  })
}, [])

useEffect(()=>{
    if(lessonStep==19){
        setIsPipetteMode(false)
    }
},[lessonStep])
    useEffect(()=>{

      if([16,29,34].includes(lessonStep)){
          setFillPipette(false)
          setIsPipetteFilled(false)
          setPipetteDroplet(false)
        }
    },[lessonStep])
 

useEffect(()=>{
  if(isPipetteMode && lessonStep==18){
    bromobutanebottleCapRef.current.visible=!isPipetteMode
  }
},[isPipetteMode,lessonStep])

useEffect(()=>{
  if(isPipetteMode && lessonStep==30){
    bromobutanebottleCapRef.current.visible=!isPipetteMode
  }
},[isPipetteMode,lessonStep])
useEffect(()=>{
  if(isPipetteMode && lessonStep==36){
    chlorobutanebottleCapRef.current.visible=!isPipetteMode
  }
},[isPipetteMode,lessonStep])
    return(
        <>    
      
      {lessonStep>=16 && lessonStep <20 && <SulfamicGuidelines guidelineData={bariumChlorideGuidelineData[2]}/>}

        {lessonStep === 16 &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Pick Up</strong> the <strong>Barium Chloride Solution </strong>
              </>
            }
          />
        )}

        {lessonStep === 17 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              Click<strong> Held Pipette</strong> and select <strong>Pipette Mode</strong>
              </>
            }
          />
        )}
        {lessonStep === 17 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Enter Pipette Mode</strong>
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 17 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}

        {lessonStep === 18 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
              <strong>  Scroll Upwards </strong> to <strong> Draw Barium Chloride Solution</strong>
              </>
            }
          />
        )}


        {lessonStep === 18 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Release Pipette Filler</strong>
              </>
            }
          />
        )}  
        {isTouchDevice &&
          lessonStep === 18 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}


      {lessonStep>=20 && lessonStep <28 && <SulfamicGuidelines guidelineData={bariumChlorideGuidelineData[3]}/>}

        {lessonStep === 20 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              Click<strong> Held Pipette</strong> and select <strong>Pour Mode</strong>
              </>
            }
          />
        )}
        {lessonStep === 20 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
             <strong>Enter Pour Mode</strong>
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 20 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(21)
              }}
            />
      )}

        {lessonStep === 21 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Scroll Down </strong> to <strong> Pour Barium Chloride Solution </strong>
              </>
            }
          />
        )}
        {lessonStep === 21 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Squeeze Pipette</strong> to <strong> Pour Barium Chloride Solution </strong>
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 21 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}

        {lessonStep === 23 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Scroll Down </strong> to <strong> Pour Barium Chloride </strong> to the second test tube
              </>
            }
          />
        )}
        {lessonStep === 23 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Squeeze Pipette</strong> to <strong> Pour Silver Nitrate </strong> to the second test tube
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 23 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}
        {lessonStep === 25 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Scroll Down </strong> to <strong> Pour Barium Chloride </strong> to the Third test tube
              </>
            }
          />
        )}

        {lessonStep === 25 && isTouchDevice && (
          <DialogBox 
          text={ 
              <>
              <strong>  Squeeze Pipette</strong> to <strong> Pour Barium Chloride </strong> to the third test tube
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 25 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}

        {lessonStep === 26 &&  (
          <DialogBox 
            text={ 
              <>
              <strong> Observe </strong>
              </>
            }
          />
        )}

        {lessonStep === 27 &&  (
          <DialogBox 
            text={ 
              <>
               Keep <strong>Held Test Tube Rack</strong> Back On <strong>Table </strong>
              </>
            }
          />
        )}



        {lessonStep === 28 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Lesson Finished!!</strong>
              </>
            }
      button1Text={!showSummary ? "Summary" : null}
      button2Text="End Lesson"
      onbtnClick={!showSummary ? () => {setShowSummary(true)} : null}
      onbtn2Click={() => resetLesson()}
          />
        )}

{showSummary && (

  <BariumChlorideSummary



    onQuestions={() => {

      setShowSummary(false)
      setShowQuestionCardNo(22.1)

    }}

    onEndLesson={() => {

      setShowSummary(false)

    }}

  />

)}


{showQuestionCardNo === 22.1 && (
  <QuestionCard
    questionSetTitle="Barium Chloride Test"
    questionNumber="01"

    question="Why is dilute hydrochloric acid added before barium chloride solution?"

    answers={[
      { id: "A", text: "To increase the reaction temperature" },
      { id: "B", text: "To remove interfering carbonate ions" },
      { id: "C", text: "To produce sulfate ions" },
      { id: "D", text: "To dissolve barium sulfate" },
    ]}

    correctAnswer="B"

    hintText="Carbonate ions can also react with barium ions to form a white precipitate."

    correctMessage="Correct! Dilute hydrochloric acid removes carbonate ions that could interfere with the barium chloride test."

    incorrectMessage="Think about which ions could produce an unwanted white precipitate with barium chloride."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(22.2)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 22.2 && (
  <QuestionCard
    questionSetTitle="Barium Chloride Test"
    questionNumber="02"

    question="Which gas is produced when dilute hydrochloric acid reacts with carbonate ions?"

    answers={[
      { id: "A", text: "Hydrogen" },
      { id: "B", text: "Oxygen" },
      { id: "C", text: "Carbon dioxide" },
      { id: "D", text: "Chlorine" },
    ]}

    correctAnswer="C"

    hintText="Carbonate ions react with dilute acids to produce a gas, water and a salt."

    correctMessage="Correct! Carbon dioxide gas is released, causing effervescence in the test tube."

    incorrectMessage="Recall the gas produced when carbonate ions react with dilute acids."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(22.3)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 22.3 && (
  <QuestionCard
    questionSetTitle="Barium Chloride Test"
    questionNumber="03"

    question="What observation indicates the presence of sulfate ions after adding barium chloride solution to an acidified sample?"

    answers={[
      { id: "A", text: "A white precipitate forms" },
      { id: "B", text: "A cream precipitate forms" },
      { id: "C", text: "The solution turns green" },
      { id: "D", text: "Carbon dioxide gas is released" },
    ]}

    correctAnswer="A"

    hintText="Barium ions react with sulfate ions to form an insoluble solid."

    correctMessage="Correct! Sulfate ions react with barium ions to form a white precipitate of barium sulfate (BaSO₄)."

    incorrectMessage="Recall the colour of the precipitate formed during the barium chloride test."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(22.4)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 22.4 && (
  <QuestionCard
    questionSetTitle="Barium Chloride Test"
    questionNumber="04"

    question="Why should sulfuric acid not be used to acidify the unknown solutions in this test?"

    answers={[
      { id: "A", text: "It changes the solution to orange" },
      { id: "B", text: "It prevents all precipitation reactions" },
      { id: "C", text: "It removes barium ions from the reagent bottle" },
      { id: "D", text: "It introduces sulfate ions and may produce a false positive result" },
    ]}

    correctAnswer="D"

    hintText="Consider which ions sulfuric acid introduces into the reaction mixture."

    correctMessage="Correct! Sulfuric acid introduces sulfate ions, which react with barium ions to form a white precipitate even if the original sample contains no sulfate ions."

    incorrectMessage="Think about how sulfate ions from the acid could interfere with the test results."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(22.5)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 22.5 && (
  <QuestionCard
    questionSetTitle="Barium Chloride Test"
    questionNumber="05"

    question="Which ionic equation correctly represents the formation of barium sulfate?"

    answers={[
      { id: "A", text: "Ba²⁺ + 2Cl⁻ → BaCl₂" },
      { id: "B", text: "Ba²⁺ + SO₄²⁻ → BaSO₄(s)" },
      { id: "C", text: "Ag⁺ + Br⁻ → AgBr(s)" },
      { id: "D", text: "Ba²⁺ + CO₃²⁻ → BaCO₃(s)" },
    ]}

    correctAnswer="B"

    hintText="The white precipitate is formed when barium ions combine with sulfate ions."

    correctMessage="Correct! Barium ions (Ba²⁺) react with sulfate ions (SO₄²⁻) in a 1:1 ratio to form insoluble barium sulfate (BaSO₄)."

    incorrectMessage="Identify the two ions responsible for forming the white barium sulfate precipitate."

    submitButtonText="Submit Answer"
    continueButtonText="Finish Questions"

    onContinue={() => {
      setShowQuestionCardNo(null)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

<ExperimentTaskSidebar
  title="Barium Chloride Test"
  tasks={[
    // =============================================
    // LESSON 22 — ADD DILUTE HYDROCHLORIC ACID
    // =============================================

    {
      id: 1,
      text: "Draw dilute hydrochloric acid into the pipette",
      selectedLesson: 22,
      startStep: 4,
      completedStep: 9.5,
      completedInLessons: [22.1],
    },

    {
      id: 2,
      text: "Add dilute hydrochloric acid to the first test tube",
      selectedLesson: 22,
      startStep: 9.5,
      completedStep: 11,
      completedInLessons: [22.1],
    },

    {
      id: 3,
      text: "Add dilute hydrochloric acid to the second test tube",
      selectedLesson: 22,
      startStep: 11,
      completedStep: 13,
      completedInLessons: [22.1],
    },

    {
      id: 4,
      text: "Add dilute hydrochloric acid to the third test tube",
      selectedLesson: 22,
      startStep: 13,
      completedStep: 14,
      completedInLessons: [22.1],
    },

    {
      id: 5,
      text: "Observe the reactions and return the test tube rack to the table",
      selectedLesson: 22,
      startStep: 14,
      completedStep: 16,
      completedInLessons: [22.1],
    },

    // =============================================
    // LESSON 22.1 — ADD BARIUM CHLORIDE
    // =============================================

    {
      id: 6,
      text: "Draw barium chloride solution into the pipette",
      selectedLesson: 22.1,
      startStep: 16,
      completedStep: 20,
    },

    {
      id: 7,
      text: "Add barium chloride solution to the first test tube",
      selectedLesson: 22.1,
      startStep: 20,
      completedStep: 22,
    },

    {
      id: 8,
      text: "Add barium chloride solution to the second test tube",
      selectedLesson: 22.1,
      startStep: 22,
      completedStep: 24,
    },

    {
      id: 9,
      text: "Add barium chloride solution to the third test tube",
      selectedLesson: 22.1,
      startStep: 24,
      completedStep: 26,
    },

    {
      id: 10,
      text: "Observe white precipitate formation and compare the results",
      selectedLesson: 22.1,
      startStep: 26,
      completedStep: 28,
    },
  ]}
/>
        </>
    )
}

export default BariumChlorideLesson02