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
import {bromineWaterGuidelineData, halogenGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"
import HalogenTestSummary from "../../Summary/HalogenTestSummary/HalogenTestSummary.jsx";

const HalogenTestLesson03 = () => {

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,setShowQuestionCardNo,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,showQuestionCardNo,setMobileSwirl,
    showEnthalyResultOne,setShowEnthalyResultOne,setSelectedRightHand} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
    setShowResult,showResult,showSummary,setShowSummary
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,pipetteRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef,pipetteRefOriginalStateRef} = useContext(ModelContext)

    const resetLesson = useResetLesson()

    useEffect(()=>{
      gogglesRef.current.visible=false
      gloveleftRef.current.visible=false
      gloverightRef.current.visible=false

    },[])

    useEffect(()=>{
      if(lessonStep==37){
        setIsPipetteMode(false)
      }
    },[lessonStep])

    useEffect(()=>{
      setSafetyStep(4)
        if(selectedLesson!==20.2)return
        setLessonStep(34)
    },[])
    useEffect(()=>{

      if([40,42,44].includes(lessonStep)){
          setFillPipette(true)
          setIsPipetteFilled(true)
          setPipetteDroplet(false)
        }
    },[lessonStep])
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
      setIsModelCentre(true)
    },[])
    useEffect(()=>{
       setFillPipette(false)
       setIsPipetteFilled(false)
       setPipetteDroplet(false)
    },[])
    useEffect(()=>{
      bromobutanebottleCapRef.current.visible = !isPipetteMode
    },[isPipetteMode])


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

useEffect(() => {
  if (![44, 45].includes(lessonStep)) return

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
      const childName = child.name?.toLowerCase() || ""

      if (childName.includes("pour-powder")) {
        child.visible = false
      }
    })
  })
}, [lessonStep])

    return (
        <>
        {lessonStep>=34 && lessonStep <44 && <SulfamicGuidelines guidelineData={halogenGuidelineData[4]}/>}
        {lessonStep === 34 &&  (
          <DialogBox 
            text={ 
              <>
               Now <strong>Pick Up</strong> the <strong>Silver Nitrate Solution</strong>
              </>
            }
          />
        )}



        {lessonStep === 35 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              Click<strong> Held Pipette </strong>  and select <strong>Pipette Mode</strong>
              </>
            }
          />
        )}
        {lessonStep === 35 && isTouchDevice &&  (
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
              <strong>Scroll Upwards</strong> to draw <strong>Silver Nitrate Solution</strong>
              </>
            }
          />
        )}

        {lessonStep === 36 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
             <strong>Release Pipette Filler</strong>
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
              Click<strong> Held Pipette </strong>  and select <strong>Pour Mode</strong>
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
              <strong>Scroll Down</strong> to pour <strong>Silver Nitrate</strong>
              </>
            }
          />
        )}


        {lessonStep === 39 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Squeeze</strong> to pour <strong>Silver Nitrate</strong>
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



        {lessonStep === 41 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down</strong> to pour <strong>Silver Nitrate</strong> into the Second Test Tube
              </>
            }
          />
        )}
        {lessonStep === 41 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Squeeze</strong> to pour <strong>Silver Nitrate</strong> into the Second Test Tube
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 41 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}
        {lessonStep === 43 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down</strong> to pour <strong>Silver Nitrate</strong> into the Third Test Tube
              </>
            }
          />
        )}

        {lessonStep === 43 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Squeeze</strong> to pour <strong>Silver Nitrate</strong> into the Third Test Tube
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 43 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}



        {lessonStep === 44 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Observe</strong>
              </>
            }
          />
        )}
        {lessonStep === 45 &&  (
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

    {showSummary && <HalogenTestSummary onQuestions={()=>setShowQuestionCardNo(20.1)} onEndLesson={()=>{resetLesson()}}/>}
        <ExperimentTaskSidebar
  title="Halogen Test"
  tasks={[
    // =============================================
    // LESSON 20 — ADD ETHANOLIC SODIUM HYDROXIDE
    // =============================================

    {
      id: 1,
      text: "Draw ethanolic sodium hydroxide into the pipette",
      selectedLesson: 20,
      startStep: 4,
      completedStep: 9.5,
      completedInLessons: [20.1, 20.2],
    },

    {
      id: 2,
      text: "Add ethanolic sodium hydroxide to the first test tube",
      selectedLesson: 20,
      startStep: 9.5,
      completedStep: 11,
      completedInLessons: [20.1, 20.2],
    },

    {
      id: 3,
      text: "Add ethanolic sodium hydroxide to the second test tube",
      selectedLesson: 20,
      startStep: 11,
      completedStep: 13,
      completedInLessons: [20.1, 20.2],
    },

    {
      id: 4,
      text: "Add ethanolic sodium hydroxide to the third test tube",
      selectedLesson: 20,
      startStep: 13,
      completedStep: 15,
      completedInLessons: [20.1, 20.2],
    },

    // =============================================
    // LESSON 20.1 — HEAT AND COOL
    // =============================================

    {
      id: 5,
      text: "Place the three test tubes into the warm water bath",
      selectedLesson: 20.1,
      startStep: 15,
      completedStep: 17,
      completedInLessons: [20.2],
    },

    {
      id: 6,
      text: "Heat the test tubes to allow hydrolysis to occur",
      selectedLesson: 20.1,
      startStep: 17,
      completedStep: 18,
      completedInLessons: [20.2],
    },

    {
      id: 7,
      text: "Remove the test tubes and allow them to cool",
      selectedLesson: 20.1,
      startStep: 18,
      completedStep: 21,
      completedInLessons: [20.2],
    },

    // =============================================
    // LESSON 20.1 — ADD DILUTE NITRIC ACID
    // =============================================

    {
      id: 8,
      text: "Draw dilute nitric acid into the pipette",
      selectedLesson: 20.1,
      startStep: 21,
      completedStep: 27,
      completedInLessons: [20.2],
    },

    {
      id: 9,
      text: "Add dilute nitric acid to the first test tube",
      selectedLesson: 20.1,
      startStep: 27,
      completedStep: 29,
      completedInLessons: [20.2],
    },

    {
      id: 10,
      text: "Add dilute nitric acid to the second test tube",
      selectedLesson: 20.1,
      startStep: 29,
      completedStep: 31,
      completedInLessons: [20.2],
    },

    {
      id: 11,
      text: "Add dilute nitric acid to the third test tube",
      selectedLesson: 20.1,
      startStep: 31,
      completedStep: 34,
      completedInLessons: [20.2],
    },

    // =============================================
    // LESSON 20.2 — ADD SILVER NITRATE
    // =============================================

    {
      id: 12,
      text: "Draw silver nitrate solution into the pipette",
      selectedLesson: 20.2,
      startStep: 34,
      completedStep: 38,
    },

    {
      id: 13,
      text: "Add silver nitrate solution to the first test tube",
      selectedLesson: 20.2,
      startStep: 38,
      completedStep: 40,
    },

    {
      id: 14,
      text: "Add silver nitrate solution to the second test tube",
      selectedLesson: 20.2,
      startStep: 40,
      completedStep: 42,
    },

    {
      id: 15,
      text: "Add silver nitrate to the third test tube and observe precipitate formation",
      selectedLesson: 20.2,
      startStep: 42,
      completedStep: 44,
    },
  ]}
/>

{showQuestionCardNo === 20.1 && (
  <QuestionCard
    questionSetTitle="Question Set — Halogenoalkane Test"
    questionNumber={1}
    question="Why is aqueous sodium hydroxide added to the unknown organic liquids?"
    answers={[
      {
        id: "A",
        text: "To produce a cream precipitate",
      },
      {
        id: "B",
        text: "To hydrolyse halogenoalkanes and release halide ions",
      },
      {
        id: "C",
        text: "To make the solution acidic",
      },
      {
        id: "D",
        text: "To evaporate the organic liquids",
      },
    ]}
    correctAnswer="B"
    hintText="Think about how halide ions are released from halogenoalkanes before adding silver nitrate."
    correctMessage="Correct! Aqueous sodium hydroxide hydrolyses halogenoalkanes, releasing halide ions through nucleophilic substitution."
    incorrectMessage="Incorrect. Aqueous sodium hydroxide is used to hydrolyse halogenoalkanes and release halide ions into the solution."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(20.2)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 20.2 && (
  <QuestionCard
    questionSetTitle="Question Set — Halogenoalkane Test"
    questionNumber={2}
    question="Why are the test tubes heated in a water bath?"
    answers={[
      {
        id: "A",
        text: "To produce silver ions",
      },
      {
        id: "B",
        text: "To change the colour of the unknown liquids",
      },
      {
        id: "C",
        text: "To increase the rate of hydrolysis",
      },
      {
        id: "D",
        text: "To form a silver bromide precipitate immediately",
      },
    ]}
    correctAnswer="C"
    hintText="Think about how increasing temperature affects the rate of a chemical reaction."
    correctMessage="Correct! Heating in a water bath increases the rate of hydrolysis, allowing halide ions to be released more quickly."
    incorrectMessage="Incorrect. The water bath provides controlled heating to increase the rate of hydrolysis."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(20.3)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 20.3 && (
  <QuestionCard
    questionSetTitle="Question Set — Halogenoalkane Test"
    questionNumber={3}
    question="Why is dilute nitric acid added before silver nitrate solution?"
    answers={[
      {
        id: "A",
        text: "To neutralise excess hydroxide ions",
      },
      {
        id: "B",
        text: "To increase the rate of hydrolysis",
      },
      {
        id: "C",
        text: "To introduce bromide ions",
      },
      {
        id: "D",
        text: "To produce a cream precipitate",
      },
    ]}
    correctAnswer="A"
    hintText="Consider what might happen if excess hydroxide ions react with silver ions."
    correctMessage="Correct! Dilute nitric acid neutralises excess hydroxide ions, preventing the formation of an unwanted silver oxide precipitate."
    incorrectMessage="Incorrect. Dilute nitric acid removes excess hydroxide ions that could interfere with the silver nitrate test."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(20.4)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 20.4 && (
  <QuestionCard
    questionSetTitle="Question Set — Halogenoalkane Test"
    questionNumber={4}
    question="What does the formation of a cream precipitate after adding silver nitrate indicate?"
    answers={[
      {
        id: "A",
        text: "The presence of chloride ions",
      },
      {
        id: "B",
        text: "The presence of iodide ions",
      },
      {
        id: "C",
        text: "The presence of hydroxide ions",
      },
      {
        id: "D",
        text: "The presence of bromide ions",
      },
    ]}
    correctAnswer="D"
    hintText="Recall the characteristic colour of the precipitate formed in the third test tube."
    correctMessage="Correct! Bromide ions react with silver ions to form a cream silver bromide (AgBr) precipitate, providing evidence of a bromoalkane in the unknown sample."
    incorrectMessage="Incorrect. A cream precipitate indicates the formation of silver bromide (AgBr), which confirms the presence of bromide ions in the tested solution."
    submitButtonText="Submit Answer"
    continueButtonText="Finish Questions"
    onContinue={() => {setShowQuestionCardNo(null)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

        </>
    )
}

export default HalogenTestLesson03
