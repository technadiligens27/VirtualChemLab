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
import {bromineWaterGuidelineData, chlorineWaterGuidelineData, silverNitrateGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"
import SilverNitrateSummary from "../../Summary/SilverNitrateSummary/SilverNitrateSummary.jsx";
import ChlorineWaterSummary from "../../Summary/ChlorineWaterSummary/ChlorineWaterSummary.jsx";


const ChlorineWaterLesson02 = ()=>{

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
        if(selectedLesson!==24.1)return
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
    { ref: testube01Ref, scaleY: 20.5239, color: "#D9822B", opacity: 0.35 },
    { ref: testube02Ref, scaleY: 86.123, color: "#D4E56A", opacity: 0.35 },
    { ref: testube03Ref, scaleY: 86.123, color: "#D4E56A", opacity: 0.35 },
  ]

  testubeConfigs.forEach(({ ref, scaleY, color, opacity }) => {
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

        child.material.color.set(color)
        child.material.transparent = true
        child.material.opacity = opacity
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
  if(isPipetteMode && lessonStep==18){
    iodobutanebottleCapRef.current.visible=!isPipetteMode
  }
},[isPipetteMode,lessonStep])


    return(
        <>    
      
      {lessonStep>=16 && lessonStep <20 && <SulfamicGuidelines guidelineData={chlorineWaterGuidelineData[3]}/>}

        {lessonStep === 16 &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Pick Up</strong> the <strong>Cyclohexane Bottle </strong>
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
              <strong>  Scroll Upwards </strong> to <strong> Draw Cyclohexane Solution</strong>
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


      {lessonStep>=20 && lessonStep <28 && <SulfamicGuidelines guidelineData={chlorineWaterGuidelineData[4]}/>}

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
              <strong>  Scroll Down </strong> to <strong> Pour Cyclohexane </strong>
              </>
            }
          />
        )}
        {lessonStep === 21 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Squeeze Pipette</strong> to <strong> Pour Cyclohexane </strong>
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
              <strong>  Scroll Down </strong> to <strong> Pour Cyclohexane </strong> to the second test tube
              </>
            }
          />
        )}
        {lessonStep === 23 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Squeeze Pipette</strong> to <strong> Pour Cyclohexane </strong> to the second test tube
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
              <strong>  Scroll Down </strong> to <strong> Pour Cyclohexane </strong> to the Third test tube
              </>
            }
          />
        )}

        {lessonStep === 25 && isTouchDevice && (
          <DialogBox 
          text={ 
              <>
              <strong>  Squeeze Pipette</strong> to <strong> Pour Cyclohexane </strong> to the third test tube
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

        {lessonStep === 26 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong> Scroll Down </strong> to <strong>Swirl</strong> all <strong>Three Test Tubes</strong>
              </>
            }
          />
        )}
        {lessonStep === 26 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Swirl</strong> all <strong>Three Test Tubes</strong>
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 26 &&
           (

            <MobileDialogBox
              button1Text="Swirl"
              onbtnClick={() => {
                setMobileSwirl(true)
              }}
            />
      )}

        {lessonStep === 27 &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Observe</strong>
              </>
            }
          />
        )}
        {lessonStep === 28 &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Keep Test Tube Rack</strong> Back On The <strong>Table</strong> 
              </>
            }
          />
        )}



        {lessonStep === 29 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Lesson Finished!!</strong>
              </>
            }
            button1Text="Summary"
            button2Text="End Lesson"
            onbtnClick={()=>{setShowSummary(true)}}
            onbtn2Click={()=>resetLesson()}
          />
        )}

{showSummary && (

  <ChlorineWaterSummary



    onQuestions={() => {

      setShowSummary(false)
      setShowQuestionCardNo(24.1)

    }}

    onEndLesson={() => {

      setShowSummary(false)

    }}

  />

)}

<ExperimentTaskSidebar
  title="Chlorine Water Test"
  tasks={[
    // =============================================
    // LESSON 24 — ADD CHLORINE WATER
    // =============================================

    {
      id: 1,
      text: "Draw chlorine water into the pipette",
      selectedLesson: 24,
      startStep: 4,
      completedStep: 9.5,
      completedInLessons: [24.1],
    },

    {
      id: 2,
      text: "Add chlorine water to the first test tube",
      selectedLesson: 24,
      startStep: 9.5,
      completedStep: 11,
      completedInLessons: [24.1],
    },

    {
      id: 3,
      text: "Add chlorine water to the second test tube",
      selectedLesson: 24,
      startStep: 11,
      completedStep: 13,
      completedInLessons: [24.1],
    },

    {
      id: 4,
      text: "Add chlorine water to the third test tube",
      selectedLesson: 24,
      startStep: 13,
      completedStep: 14,
      completedInLessons: [24.1],
    },

    {
      id: 5,
      text: "Observe the colour changes and return the test tube rack to the table",
      selectedLesson: 24,
      startStep: 14,
      completedStep: 16,
      completedInLessons: [24.1],
    },

    // =============================================
    // LESSON 24.1 — ADD CYCLOHEXANE
    // =============================================

    {
      id: 6,
      text: "Draw cyclohexane into the pipette",
      selectedLesson: 24.1,
      startStep: 16,
      completedStep: 20,
    },

    {
      id: 7,
      text: "Add cyclohexane to the first test tube",
      selectedLesson: 24.1,
      startStep: 20,
      completedStep: 22,
    },

    {
      id: 8,
      text: "Add cyclohexane to the second test tube",
      selectedLesson: 24.1,
      startStep: 22,
      completedStep: 24,
    },

    {
      id: 9,
      text: "Add cyclohexane to the third test tube",
      selectedLesson: 24.1,
      startStep: 24,
      completedStep: 26,
    },

    // =============================================
    // LESSON 24.1 — SWIRL AND OBSERVE
    // =============================================

    {
      id: 10,
      text: "Gently swirl all three test tubes to mix the liquid layers",
      selectedLesson: 24.1,
      startStep: 26,
      completedStep: 27,
    },

    {
      id: 11,
      text: "Observe the separated liquid layers and identify the presence of bromide ions",
      selectedLesson: 24.1,
      startStep: 27,
      completedStep: 28,
    },
  ]}
/>
{showQuestionCardNo === 24.1 && (
  <QuestionCard
    questionSetTitle="Chlorine Water Test"
    questionNumber="01"

    question="Why is chlorine water added to the unknown inorganic solutions?"

    answers={[
      { id: "A", text: "To produce a white precipitate" },
      { id: "B", text: "To displace bromide ions and produce bromine" },
      { id: "C", text: "To increase the solution temperature" },
      { id: "D", text: "To identify sulfate ions" },
    ]}

    correctAnswer="B"

    hintText="Chlorine is more reactive than bromine."

    correctMessage="Correct! Chlorine oxidises bromide ions to produce bromine through a halogen displacement reaction."

    incorrectMessage="Think about how a more reactive halogen displaces a less reactive halogen from its compounds."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(24.2)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 24.2 && (
  <QuestionCard
    questionSetTitle="Chlorine Water Test"
    questionNumber="02"

    question="Why is cyclohexane added to the reaction mixtures?"

    answers={[
      { id: "A", text: "To produce carbon dioxide gas" },
      { id: "B", text: "To increase the reactivity of chlorine" },
      { id: "C", text: "To dissolve bromine and make its colour easier to identify" },
      { id: "D", text: "To form an insoluble precipitate" },
    ]}

    correctAnswer="C"

    hintText="Cyclohexane is an organic solvent in which bromine dissolves readily."

    correctMessage="Correct! Bromine dissolves in cyclohexane, making its characteristic orange colour easier to observe."

    incorrectMessage="Recall the purpose of the separate organic liquid layer."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(24.3)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 24.3 && (
  <QuestionCard
    questionSetTitle="Chlorine Water Test"
    questionNumber="03"

    question="Why does cyclohexane form the upper liquid layer?"

    answers={[
      { id: "A", text: "It is immiscible with water and less dense than water" },
      { id: "B", text: "It is more dense than water" },
      { id: "C", text: "It reacts with water to produce a gas" },
      { id: "D", text: "It completely dissolves in water" },
    ]}

    correctAnswer="A"

    hintText="Consider the density and solubility of cyclohexane in water."

    correctMessage="Correct! Cyclohexane is immiscible with water and has a lower density, so it forms a separate upper organic layer."

    incorrectMessage="Think about why two separate liquid layers form and which liquid is less dense."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(24.4)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 24.4 && (
  <QuestionCard
    questionSetTitle="Chlorine Water Test"
    questionNumber="04"

    question="Which observation indicates a positive result for bromide ions?"

    answers={[
      { id: "A", text: "A white precipitate forms" },
      { id: "B", text: "The lower aqueous layer turns blue" },
      { id: "C", text: "Both liquid layers become colourless" },
      { id: "D", text: "The upper cyclohexane layer turns orange" },
    ]}

    correctAnswer="D"

    hintText="Bromine produces a characteristic orange colour when dissolved in cyclohexane."

    correctMessage="Correct! An orange upper cyclohexane layer indicates that bromine has been produced from bromide ions."

    incorrectMessage="Recall the final appearance of the upper liquid layer in the first test tube."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(24.5)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 24.5 && (
  <QuestionCard
    questionSetTitle="Chlorine Water Test"
    questionNumber="05"

    question="Which ionic equation represents the reaction between chlorine and bromide ions?"

    answers={[
      { id: "A", text: "Br₂ + 2Cl⁻ → Cl₂ + 2Br⁻" },
      { id: "B", text: "Cl₂ + 2Br⁻ → Br₂ + 2Cl⁻" },
      { id: "C", text: "Ag⁺ + Br⁻ → AgBr" },
      { id: "D", text: "Cl₂ + 2Br⁻ → 2Cl⁻ + 2Br⁻" },
    ]}

    correctAnswer="B"

    hintText="Chlorine gains electrons while bromide ions lose electrons to form bromine."

    correctMessage="Correct! Chlorine oxidises bromide ions to bromine and is itself reduced to chloride ions during the displacement reaction."

    incorrectMessage="Remember that chlorine is more reactive than bromine and displaces bromine from bromide solutions."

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

        </>
    )
}

export default ChlorineWaterLesson02