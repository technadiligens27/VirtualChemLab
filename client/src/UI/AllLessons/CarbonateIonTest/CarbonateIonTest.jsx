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
import {bromineData,bromineWaterGuidelineData,carbonateIonData,carbonateIonGuidelineData,halogenData,halogenGuidelineData, silverNitrateData, silverNitrateGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"
import { useResetLesson } from "../../ResetLessonButton/ResetLessonButton.jsx";
import CarbonateIonSummary from "../../Summary/CarbonateIonSummary/CarbonateIonSummary.jsx";
import QuestionCard from "../../QuestionCard/QuestionCard.jsx";


const CarbonateIonTest = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,showQuestionCardNo,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,setShowQuestionCardNo,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,showSummary,
    setShowSummary
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube07Ref,boilingTube01Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,spoonRef,ammoniaBottleRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef,testube03bungRef} = useContext(ModelContext)
 
    useEffect(()=>{
      chlorobutanebottleCapRef.current.visible = !isPipetteMode
    },[isPipetteMode])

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
if(testube07Ref.current){
  testube07Ref.current.visible = true
}
},[])    

    useEffect(()=>{
      if(lessonStep==9){
        setIsPipetteMode(false)
      }
      if([11,12,13].includes(lessonStep)){
          setFillPipette(true)
          setIsPipetteFilled(true)
          setPipetteDroplet(false)
        }
    },[lessonStep])

    useEffect(()=>{
      setIsModelCentre(true)
    },[])
  useEffect(()=>{
      bromobutanebottleCapRef.current.visible=!isPipetteMode
  },[isPipetteMode])

  // useEffect(() => {
  //   const model = normalBeakerRef?.current

  //   if (!model) return

  //   model.traverse((child) => {
  //     const childName = child.name?.toLowerCase() || ""

  //     if (
  //       child.isMesh &&
  //       childName.includes("liquid") &&
  //       !childName.includes("bubble")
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
  // }, [])

useEffect(() => {
  const testubeConfigs = [
    { ref: testube01Ref, scaleY: 20.5239},
    { ref: testube02Ref, scaleY: 86.123 },
    { ref: testube03Ref, scaleY: 86.123 },
    { ref: testube07Ref, scaleY: 86.123}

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

        child.material.color.set("#FFFFFF")
        child.material.transparent = true
        child.material.opacity = 0.35
        child.material.needsUpdate = true

        child.updateMatrixWorld(true)
      }
    })
  })
}, [])

useEffect(()=>{
  if(isPipetteMode){
    iodobutanebottleCapRef.current.visible=!isPipetteMode
  }
},[isPipetteMode])

useEffect(()=>{
  if(lessonStep==12){
    testube03bungRef.current.visible = true
  }
},[lessonStep])


const resetLesson = useResetLesson()

    return(
        <>    
      
       {lessonStep===1 && !showApparatus && <EnthalpyLessonOverview reactionData={carbonateIonData[0]} onStartLesson={() => {
          setShowApparatus(true)
       }}/>}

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
          id: "test-tubes",

          name: "Test Tubes",

          modelName:
            "main-testube-01",

          imagePath:
            "./testube-apparatus.webp",

          description:
            "Used to hold the unknown inorganic solution and limewater while observing gas production and precipitate formation during the carbonate ion test.",
        },

        {
          id: "test-tube-rack",

          name: "Test Tube Rack",

          modelName:
            "testube-rack-01",

          imagePath:
            "./testube-rack.webp",

          description:
            "Used to hold the test tubes upright and securely while adding chemical reagents and observing the reactions.",
        },

        {
          id: "pipette",

          name: "Dropping Pipette",

          modelName:
            "pipette",

          imagePath:
            "./Pipette.webp",

          description:
            "Used to transfer small quantities of dilute hydrochloric acid into the test tube containing Unknown Z.",
        },

        {
          id: "hydrochloric-acid-bottle",

          name: "Dilute Hydrochloric Acid Bottle",

          modelName:
            "hydrochloric-acid-bottle",

          imagePath:
            "./hydrochloric-acid.webp",

          description:
            "Used to store dilute hydrochloric acid, which reacts with carbonate ions to release carbon dioxide gas.",
        },

        {
          id: "rubber-bung",

          name: "Rubber Bung",

          modelName:
            "rubber-bung",

          imagePath:
            "./bung.webp",

          description:
            "Used to seal the reaction test tube around the delivery tube, directing the carbon dioxide gas into the limewater.",
        },

        {
          id: "delivery-tube",

          name: "Delivery Tube",

          modelName:
            "delivery-tube-02",

          imagePath:
            "./delivery-tube.webp",

          description:
            "Used to transfer carbon dioxide gas from the reaction test tube into the test tube containing limewater.",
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

{lessonStep === 3 && (
    <ConfirmResetLesson
        text="During the previous experiments, we observed gas bubbles in the third test tube containing Unknown Z. A fresh sample has been prepared to test for carbonate ions using dilute hydrochloric acid and limewater to confirm the production of carbon dioxide gas."
        button1Text="Continue"
        onYesClick={() => {setLessonStep(4)}}
    />
)}

  

      {lessonStep>=4 && lessonStep < 9.5 && <SulfamicGuidelines guidelineData={carbonateIonGuidelineData[0]}/>}


        {lessonStep === 4 &&  (
          <DialogBox 
            text={ 
              <>
                Pick up the <strong>Pipette</strong> to your <strong>Right Hand</strong>
              </>
            }
          />
        )} 
        {lessonStep === 5 &&  (
          <DialogBox 
            text={ 
              <>
                Now <strong>Pick up </strong>the <strong>Dilute Hydrochloric Acid</strong>
              </>
            }
          />
        )}

        {lessonStep === 6 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Scroll Down</strong> to Squeeze the  <strong>Pipette Filler </strong>
              </>
            }
          />
        )} 

        {lessonStep === 6 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Squeeze the</strong> the <strong>Pipette Filler </strong> 
              </>
            }
          />
        )} 
        {isTouchDevice &&
          lessonStep === 6 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}


        {lessonStep === 7 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              Select <strong>Held Pipette</strong> Click  <strong>Pipette Mode </strong>
              </>
            }
          />
        )}    
        {lessonStep === 7 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
               <strong>Enter Pipette Mode </strong>
              </>
            }
          />
        )}   
        {isTouchDevice &&
          lessonStep === 7 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}


        {lessonStep === 8 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Scroll Up</strong> to draw <strong>Dilute Hydrochloric Acid </strong>
              </>
            }
          />
        )}  


        {lessonStep === 8 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Release Pipette Filler</strong>
              </>
            }
          />
        )}  
        {isTouchDevice &&
          lessonStep === 8 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}
      {lessonStep>=9.5 && lessonStep <=13 && <SulfamicGuidelines guidelineData={carbonateIonGuidelineData[1]}/>}


        {lessonStep === 9.5 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               Now Click the <strong>Pipette</strong> and select <strong>Pour Mode</strong>
              </>
            }
          />
        )}  

        {lessonStep === 9.5 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Enter Pour Mode</strong>
              </>
            }
          />
        )} 


        {isTouchDevice &&
          lessonStep === 9.5 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(10)
              }}
            />
      )}




        {lessonStep === 10 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Dilute Hydrochloric Acid</strong> 
              </>
            }
          />
        )}
        {lessonStep === 10 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Dilute Hydrochloric Acid</strong> 
              </>
            }
          />
        )}

        
        {isTouchDevice &&
          lessonStep === 10 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}




        {lessonStep === 11 &&   (
          <DialogBox 
            text={ 
              <>
               Click The<strong> Test Tube Rack </strong> and select <strong>Attach Bung and Delivery Tube</strong>
              </>
            }
          />
        )}


        {lessonStep === 12 &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Observe</strong>
              </>
            }
          />
        )}  
        {lessonStep === 13 &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Keep Held Test Tubes Back On The Table</strong>
              </>
            }
          />
        )} 
        {lessonStep === 14 &&  (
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

        <CarbonateIonSummary



          onQuestions={() => {

            setShowSummary(false)
            setShowQuestionCardNo(23.1)

          }}

          onEndLesson={() => {

            setShowSummary(false)

          }}

        />

      )}


{lessonStep>=4 && <ExperimentTaskSidebar
  title="Carbonate Ion Test"
  tasks={[
    // =============================================
    // LESSON 23 — ADD DILUTE HYDROCHLORIC ACID
    // =============================================

    {
      id: 1,
      text: "Draw dilute hydrochloric acid into the pipette",
      selectedLesson: 23,
      startStep: 4,
      completedStep: 9.5,
    },

    {
      id: 2,
      text: "Add dilute hydrochloric acid to Unknown Z in the third test tube",
      selectedLesson: 23,
      startStep: 9.5,
      completedStep: 11,
    },

    // =============================================
    // LESSON 23 — CONFIRM CARBON DIOXIDE
    // =============================================

    {
      id: 3,
      text: "Attach the rubber bung and delivery tube to transfer gas into the limewater",
      selectedLesson: 23,
      startStep: 11,
      completedStep: 12,
    },

    {
      id: 4,
      text: "Observe the limewater turning milky white to confirm the presence of carbonate ions",
      selectedLesson: 23,
      startStep: 12,
      completedStep: 13,
    },
  ]}
/> }



{showQuestionCardNo === 23.1 && (
  <QuestionCard
    questionSetTitle="Carbonate Ion Test"
    questionNumber="01"

    question="Which reagent is added to the unknown solution to test for carbonate ions?"

    answers={[
      { id: "A", text: "Silver nitrate solution" },
      { id: "B", text: "Dilute hydrochloric acid" },
      { id: "C", text: "Barium chloride solution" },
      { id: "D", text: "Concentrated ammonia solution" },
    ]}

    correctAnswer="B"

    hintText="Carbonate ions react with dilute acids to release a gas."

    correctMessage="Correct! Dilute hydrochloric acid reacts with carbonate ions to produce carbon dioxide gas."

    incorrectMessage="Recall which reagent was added to Unknown Z to produce effervescence."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(23.2)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 23.2 && (
  <QuestionCard
    questionSetTitle="Carbonate Ion Test"
    questionNumber="02"

    question="Which gas is released when carbonate ions react with dilute hydrochloric acid?"

    answers={[
      { id: "A", text: "Hydrogen" },
      { id: "B", text: "Oxygen" },
      { id: "C", text: "Carbon dioxide" },
      { id: "D", text: "Chlorine" },
    ]}

    correctAnswer="C"

    hintText="This gas can be identified by passing it through limewater."

    correctMessage="Correct! Carbon dioxide gas is released, causing effervescence in the reaction mixture."

    incorrectMessage="Recall the gas produced when carbonate ions react with dilute acids."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(23.3)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 23.3 && (
  <QuestionCard
    questionSetTitle="Carbonate Ion Test"
    questionNumber="03"

    question="What is the purpose of the delivery tube in the carbonate ion test?"

    answers={[
      { id: "A", text: "To transfer carbon dioxide gas into the limewater" },
      { id: "B", text: "To transfer hydrochloric acid into the limewater" },
      { id: "C", text: "To increase the temperature of the reaction mixture" },
      { id: "D", text: "To prevent carbon dioxide from being produced" },
    ]}

    correctAnswer="A"

    hintText="The delivery tube connects the reaction test tube to the test tube containing limewater."

    correctMessage="Correct! The delivery tube transfers carbon dioxide gas from the reaction mixture into the limewater for identification."

    incorrectMessage="Think about how the gas produced in the third test tube reaches the limewater."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(23.4)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 23.4 && (
  <QuestionCard
    questionSetTitle="Carbonate Ion Test"
    questionNumber="04"

    question="What happens when carbon dioxide gas is passed through limewater?"

    answers={[
      { id: "A", text: "The limewater turns orange" },
      { id: "B", text: "A cream precipitate forms" },
      { id: "C", text: "The limewater turns green" },
      { id: "D", text: "The limewater turns milky white" },
    ]}

    correctAnswer="D"

    hintText="Carbon dioxide reacts with calcium hydroxide to form an insoluble white substance."

    correctMessage="Correct! Limewater turns milky white due to the formation of insoluble calcium carbonate."

    incorrectMessage="Recall the colour change observed in the fourth test tube."

    submitButtonText="Submit Answer"
    continueButtonText="Continue"

    onContinue={() => {
      setShowQuestionCardNo(23.5)
    }}

    onExit={() => {
      setShowQuestionCardNo(null)
    }}
  />
)}

{showQuestionCardNo === 23.5 && (
  <QuestionCard
    questionSetTitle="Carbonate Ion Test"
    questionNumber="05"

    question="Which chemical compound causes limewater to become milky white?"

    answers={[
      { id: "A", text: "Calcium chloride (CaCl₂)" },
      { id: "B", text: "Calcium carbonate (CaCO₃)" },
      { id: "C", text: "Barium sulfate (BaSO₄)" },
      { id: "D", text: "Potassium carbonate (K₂CO₃)" },
    ]}

    correctAnswer="B"

    hintText="Carbon dioxide reacts with calcium hydroxide to form an insoluble carbonate and water."

    correctMessage="Correct! Calcium carbonate (CaCO₃) forms as a white precipitate, making the limewater appear milky."

    incorrectMessage="Identify the insoluble compound formed when carbon dioxide reacts with calcium hydroxide."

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

export default CarbonateIonTest