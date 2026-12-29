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
import {bromineWaterGuidelineData, silverNitrateGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"
import SilverNitrateSummary from "../../Summary/SilverNitrateSummary/SilverNitrateSummary.jsx";


const SilverNitrateTestLesson02 = ()=>{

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
        if(selectedLesson!==21.1)return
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
      
      {lessonStep>=16 && lessonStep <20 && <SulfamicGuidelines guidelineData={silverNitrateGuidelineData[2]}/>}

        {lessonStep === 16 &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Pick Up</strong> the <strong>Silver Nitrate Solution </strong>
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
              <strong>  Scroll Upwards </strong> to <strong> Draw Silver Nitrate Solution</strong>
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


      {lessonStep>=20 && lessonStep <28 && <SulfamicGuidelines guidelineData={silverNitrateGuidelineData[3]}/>}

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
              <strong>  Scroll Down </strong> to <strong> Pour Silver Nitrate </strong>
              </>
            }
          />
        )}
        {lessonStep === 21 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Squeeze Pipette</strong> to <strong> Pour Silver Nitrate </strong>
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
              <strong>  Scroll Down </strong> to <strong> Pour Silver Nitrate </strong> to the second test tube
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
              <strong>  Scroll Down </strong> to <strong> Pour Silver Nitrate </strong> to the Third test tube
              </>
            }
          />
        )}

        {lessonStep === 25 && isTouchDevice && (
          <DialogBox 
          text={ 
              <>
              <strong>  Squeeze Pipette</strong> to <strong> Pour Silver Nitrate </strong> to the third test tube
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
               <strong>Pick Up</strong> The <strong>Dilute Ammonia Solution</strong> 
              </>
            }
          />
        )}

      {lessonStep>=28 && lessonStep < 34 && <SulfamicGuidelines guidelineData={silverNitrateGuidelineData[5]}/>}


        {lessonStep === 29 &&  (
          <DialogBox 
            text={ 
              <>
              Click <strong>Held Pipette</strong> and select <strong>Pipette Mode</strong> 
              </>
            }
          />
        )}
        {lessonStep === 30 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Scroll Upwards </strong> to <strong> Draw Dilute Ammonia Solution</strong>
              </>
            }
          />
        )}

        {lessonStep === 30 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Release Pipette</strong> to <strong> Draw Dilute Ammonia Solution</strong>
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 30 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}
        {lessonStep === 32 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              Click <strong>Held Pipette</strong> and select <strong>Pour Mode</strong> 
              </>
            }
          />
        )}

        {lessonStep === 32 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Enter Pour Mode</strong> 
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 32 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(33)
              }}
            />
      )}

        {lessonStep === 33 &&  !isTouchDevice &&(
          <DialogBox 
            text={ 
              <>
              <strong>  Scroll Down </strong> to <strong> Pour Dilute Ammonia Solution </strong>
              </>
            }
          />
        )}


        {lessonStep === 33 && isTouchDevice && (
          <DialogBox 
          text={ 
              <>
              <strong>  Squeeze Pipette</strong> to <strong>Pour Dilute Ammonia Solution </strong>
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 33 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}



      {lessonStep>=34 && lessonStep < 44 && <SulfamicGuidelines guidelineData={silverNitrateGuidelineData[6]}/>}


        {lessonStep === 34 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>  Pick Up </strong> the <strong> Concentrated Ammonia Solution </strong>
              </>
            }
          />
        )}

        {lessonStep === 35 &&  !isTouchDevice &&(
          <DialogBox 
            text={ 
              <>
              Click <strong>Held Pipette</strong> and select <strong>Pipette Mode</strong> 
              </>
            }
          />
        )}


        {lessonStep === 35 &&  isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Enter Pipette Mode</strong> 
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 35 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}

        {lessonStep === 36 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Scroll Upwards </strong> to <strong> Draw Concentrated Ammonia Solution</strong>
              </>
            }
          />
        )}

        {lessonStep === 36 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong> Release Pipette </strong> to <strong> Draw Concentrated Ammonia Solution</strong>
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 36 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}

        {lessonStep === 38 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              Click <strong>Held Pipette</strong> and select <strong>Pour Mode</strong> 
              </>
            }
          />
        )}
        {lessonStep === 38 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
             <strong>Enter Pour Mode</strong> 
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 38 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(39)
              }}
            />
      )}


        {lessonStep === 39 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>  Scroll Down </strong> to <strong> Pour Concentrated Ammonia Solution </strong>
              </>
            }
          />
        )}
        {lessonStep === 39 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
              <strong> Squeeze </strong> to <strong> Pour Concentrated Ammonia Solution </strong>
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 39 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}

        {lessonStep === 40 &&  (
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

  <SilverNitrateSummary



    onQuestions={() => {

      setShowSummary(false)
      setShowQuestionCardNo(21.1)

    }}

    onEndLesson={() => {

      setShowSummary(false)

    }}

  />

)}


{showQuestionCardNo === 21.1 && (
  <QuestionCard
    questionSetTitle="Silver Nitrate Test"
    questionNumber="01"

    question="Why is dilute nitric acid added before silver nitrate solution?"

    answers={[
      { id: "A", text: "To increase the reaction temperature" },
      { id: "B", text: "To remove interfering carbonate ions" },
      { id: "C", text: "To produce halide ions" },
      { id: "D", text: "To dissolve silver bromide" },
    ]}

    correctAnswer="B"

    hintText="Carbonate ions can also react with silver ions and form a precipitate."

    correctMessage="Correct! Dilute nitric acid removes carbonate ions that could interfere with the silver nitrate test."

    incorrectMessage="Think about which ions could produce an unwanted precipitate with silver nitrate."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(21.2)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 21.2 && (
  <QuestionCard
    questionSetTitle="Silver Nitrate Test"
    questionNumber="02"

    question="Which gas is produced when dilute nitric acid reacts with carbonate ions?"

    answers={[
      { id: "A", text: "Oxygen" },
      { id: "B", text: "Hydrogen" },
      { id: "C", text: "Carbon dioxide" },
      { id: "D", text: "Nitrogen" },
    ]}

    correctAnswer="C"

    hintText="Carbonate ions react with acids to produce a gas, water and a salt."

    correctMessage="Correct! Carbon dioxide gas is released, causing effervescence in the test tube."

    incorrectMessage="Remember the gas produced when carbonate ions react with dilute acids."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(21.3)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 21.3 && (
  <QuestionCard
    questionSetTitle="Silver Nitrate Test"
    questionNumber="03"

    question="Which halide ion produces a cream precipitate when silver nitrate solution is added?"

    answers={[
      { id: "A", text: "Bromide ions" },
      { id: "B", text: "Chloride ions" },
      { id: "C", text: "Iodide ions" },
      { id: "D", text: "Fluoride ions" },
    ]}

    correctAnswer="A"

    hintText="Silver chloride is white, while silver iodide is yellow."

    correctMessage="Correct! Bromide ions react with silver ions to form a cream precipitate of silver bromide (AgBr)."

    incorrectMessage="Recall the characteristic precipitate colours of silver halides."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(21.4)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 21.4 && (
  <QuestionCard
    questionSetTitle="Silver Nitrate Test"
    questionNumber="04"

    question="What happens to the silver bromide precipitate when dilute ammonia is added?"

    answers={[
      { id: "A", text: "It dissolves completely" },
      { id: "B", text: "It changes from cream to green" },
      { id: "C", text: "It produces carbon dioxide gas" },
      { id: "D", text: "It remains largely undissolved" },
    ]}

    correctAnswer="D"

    hintText="Silver bromide requires a higher concentration of ammonia to dissolve."

    correctMessage="Correct! Silver bromide remains largely undissolved in dilute ammonia."

    incorrectMessage="Recall whether the cream precipitate disappeared after adding dilute ammonia."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(21.5)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 21.5 && (
  <QuestionCard
    questionSetTitle="Silver Nitrate Test"
    questionNumber="05"

    question="What is observed when sufficient concentrated ammonia is added to silver bromide?"

    answers={[
      { id: "A", text: "A yellow precipitate forms" },
      { id: "B", text: "The precipitate dissolves, forming a colourless solution" },
      { id: "C", text: "The solution becomes orange" },
      { id: "D", text: "The precipitate remains unchanged" },
    ]}

    correctAnswer="B"

    hintText="Concentrated ammonia forms a soluble complex with silver ions."

    correctMessage="Correct! Silver bromide dissolves in concentrated ammonia, forming a clear and colourless solution."

    incorrectMessage="Recall the final appearance of the first test tube after adding concentrated ammonia."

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
  title="Silver Nitrate Test"
  tasks={[
    // =============================================
    // LESSON 21 — ADD DILUTE NITRIC ACID
    // =============================================

    {
      id: 1,
      text: "Draw dilute nitric acid into the pipette",
      selectedLesson: 21,
      startStep: 4,
      completedStep: 9.5,
      completedInLessons: [21.1],
    },

    {
      id: 2,
      text: "Add dilute nitric acid to the first test tube",
      selectedLesson: 21,
      startStep: 9.5,
      completedStep: 11,
      completedInLessons: [21.1],
    },

    {
      id: 3,
      text: "Add dilute nitric acid to the second test tube",
      selectedLesson: 21,
      startStep: 11,
      completedStep: 13,
      completedInLessons: [21.1],
    },

    {
      id: 4,
      text: "Add dilute nitric acid to the third test tube",
      selectedLesson: 21,
      startStep: 13,
      completedStep: 16,
      completedInLessons: [21.1],
    },

    // =============================================
    // LESSON 21.1 — ADD SILVER NITRATE
    // =============================================

    {
      id: 5,
      text: "Draw silver nitrate solution into the pipette",
      selectedLesson: 21.1,
      startStep: 16,
      completedStep: 20,
    },

    {
      id: 6,
      text: "Add silver nitrate solution to the first test tube",
      selectedLesson: 21.1,
      startStep: 20,
      completedStep: 22,
    },

    {
      id: 7,
      text: "Add silver nitrate solution to the second test tube",
      selectedLesson: 21.1,
      startStep: 22,
      completedStep: 24,
    },

    {
      id: 8,
      text: "Add silver nitrate solution to the third test tube",
      selectedLesson: 21.1,
      startStep: 24,
      completedStep: 26,
    },

    {
      id: 9,
      text: "Observe and compare the colours of the precipitates",
      selectedLesson: 21.1,
      startStep: 26,
      completedStep: 28,
    },

    // =============================================
    // LESSON 21.1 — DILUTE AMMONIA TEST
    // =============================================

    {
      id: 10,
      text: "Draw dilute ammonia solution into the pipette",
      selectedLesson: 21.1,
      startStep: 28,
      completedStep: 32,
    },

    {
      id: 11,
      text: "Add dilute ammonia and observe precipitate solubility",
      selectedLesson: 21.1,
      startStep: 32,
      completedStep: 34,
    },

    // =============================================
    // LESSON 21.1 — CONCENTRATED AMMONIA TEST
    // =============================================

    {
      id: 12,
      text: "Draw concentrated ammonia solution into the pipette",
      selectedLesson: 21.1,
      startStep: 34,
      completedStep: 38,
    },

    {
      id: 13,
      text: "Add concentrated ammonia and observe precipitate solubility",
      selectedLesson: 21.1,
      startStep: 38,
      completedStep: 40,
    },
  ]}
/>
        </>
    )
}

export default SilverNitrateTestLesson02