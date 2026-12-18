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
import EffectOfMolecularStructureResult from "./EffectOfMolecularStructureResult/EffectOfMolecularStructureResult.jsx";
import EffectOfMolecularSummary from "./EffectOfMolecularSummary/EffectOfMolecularSummary.jsx";
import QuestionCard from "../../QuestionCard/QuestionCard.jsx";
import { useResetLesson } from "../../ResetLessonButton/ResetLessonButton.jsx";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx";

const EffectOfMolecularLesson02 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,setSelectedLeftHand,showQuestionCardNo,setShowQuestionCardNo,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
    setSelectedLesson,showSummary,setShowSummary,setShowResult,showResult,
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef,

} = useContext(ModelContext)

const resetLesson = useResetLesson()
 
useEffect(()=>{
    if(lessonStep==33){
        setIsModelCentre(true)
        setSelectedLeftHand(null)
    }
},[lessonStep])
 
  useEffect(()=>{
    if(iodobutanebottleCapRef.current){
      iodobutanebottleCapRef.current.visible = !isPipetteMode
    }
   if(bromobutanebottleCapRef.current){
      bromobutanebottleCapRef.current.visible = !isPipetteMode
    }
   if(chlorobutanebottleCapRef.current){
      chlorobutanebottleCapRef.current.visible = !isPipetteMode
    }

  },[isPipetteMode])  

  useEffect(()=>{
    if(lessonStep==51){
    setShowResult(true)

    }
  },[lessonStep])

    useEffect(()=>{
        setSafetyStep(4)
        // setShowBunsenFlame(false)

        gogglesRef.current.visible = false 
        gloverightRef.current.visible = false 
        gloveleftRef.current.visible = false 
    },[])

    useEffect(()=>{
    if(selectedLesson!==16.2) return
    },[])

    useEffect(()=>{
        setSelectedLesson(16.2)
        setLessonStep(26)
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

useEffect(() => {
  const testubes = [
    { ref: testube01Ref, hideStep: 36 },
    { ref: testube02Ref, hideStep: 42 },
    { ref: testube03Ref, hideStep: 48 },
  ]

  testubes.forEach(({ ref, hideStep }) => {
    const model = ref?.current

    if (!model) return

    model.traverse((child) => {
      const childName = child.name?.toLowerCase() || ""

      if (childName.includes("bung")) {

        if (lessonStep === hideStep) {
          child.visible = false
        }

        if (lessonStep > hideStep) {
          child.visible = true
        }

        child.updateMatrixWorld(true)
      }
    })
  })
}, [lessonStep])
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

      if (childName.includes("label2")) {
        child.visible = true

        // Make all children of label2 visible
        child.traverse((labelChild) => {
          labelChild.visible = true
        })
      }
    })

    model.updateMatrixWorld(true)
  })
}, [])
    return(
        <>
        {lessonStep>=26 && lessonStep<29 && <SulfamicGuidelines guidelineData={guidelineData[4]}/>}

          {lessonStep===26 && (<DialogBox text={<>
          Click the <strong>1-bromobutane test tube </strong> and select <strong>Add Bung</strong>.          
          </>}/>
        )}
 
        {lessonStep === 27 &&  (
          <DialogBox 
            text={ 
              <>
          Click the <strong>2-bromobutane test tube </strong> and select <strong>Add Bung</strong>.          
              </>
            }
          />
        )} 

        {lessonStep === 28 &&  (
          <DialogBox 
            text={ 
              <>
          Click the <strong>2-Bromo-2-methylpropane Test Tube </strong> and select <strong>Add Bung</strong>.          
              </>
            }
          />
        )} 

        {lessonStep>=29 && lessonStep<33 && <SulfamicGuidelines guidelineData={guidelineData[5]}/>}

        {lessonStep === 29  && (
          <DialogBox 
            text={ 
              <>
                Pick Up The <strong>Water Bath</strong> to your <strong>Left Hand</strong>
              </>
            }
          />
        )} 

        {lessonStep === 30  && (
          <DialogBox 
            text={ 
              <>
                Click The <strong>Held Beaker</strong> and Select  <strong>Insert Tubes In Beaker</strong>
              </>
            }
          />
        )} 

        {lessonStep === 30  && (
          <DialogBox 
            text={ 
              <>
                Click The <strong>Held Beaker</strong> and Select  <strong>Insert Tubes In Beaker</strong>
              </>
            }
          />
        )} 

        {lessonStep === 31  && (
          <DialogBox 
            text={ 
              <>
                Click The <strong>Held Beaker Again</strong> and Select  <strong>Insert Tubes In Beaker</strong>
              </>
            }
          />
        )} 
        {lessonStep === 32  && (
          <DialogBox 
            text={ 
              <>
                Let All The <strong>Beakers</strong> Heat In The<strong> Water Bath </strong>
              </>
            }
          />
        )} 

        {lessonStep>=33 && lessonStep<50 && <SulfamicGuidelines guidelineData={guidelineData[6]}/>}



        {lessonStep === 33  && (
          <DialogBox 
            text={ 
              <>
                Click The <strong>Water Bath</strong> and Select  <strong>Take 1-bromobutane Test Tube</strong>
              </>
            }
          />
        )} 

        {lessonStep === 34  && (
          <DialogBox 
            text={ 
              <>
               Now Click The <strong>Water Bath</strong> and <strong>Take Silver Nitrate Test Tube</strong>
              </>
            }
          />
        )}

        {lessonStep === 35  && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
               Press <strong>P</strong> for <strong>Pouring Mode</strong>
              </>
            }
          />
        )}


        {lessonStep === 35  && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Enter Pour Mode</strong>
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



        {lessonStep === 36  && !isTouchDevice &&(
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down  </strong>to <strong>Pour Silver Nitrate</strong>
              </>
            }
          />
        )}

        {lessonStep === 36  && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Pour Silver Nitrate</strong>
              </>
            }
          />
        )}


        {lessonStep === 37  && (
          <DialogBox 
            text={ 
              <>
              <strong>This Reaction May Take Around 40-50 seconds</strong>
              </>
            }
          />
        )}

        {lessonStep === 38  && (
          <DialogBox 
            text={ 
              <>
              Click <strong>Held 1-bromobutane test tube</strong> and <strong>Keep Back On Table</strong>
              </>
            }
          />
        )}
        {lessonStep === 39  && (
          <DialogBox 
            text={ 
              <>
                Click The <strong>Water Bath</strong> and Select  <strong>Take 2-bromobutane test tube</strong>
              </>
            }
          />
        )} 

        {lessonStep === 40  && (
          <DialogBox 
            text={ 
              <>
               Now Click The <strong>Water Bath</strong> and take the second <strong> Silver Nitrate Test Tube</strong>
              </>
            }
          />
        )}

        {lessonStep === 41  && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
               Press <strong>P</strong> for <strong>Pouring Mode</strong>
              </>
            }
          />
        )}


        {lessonStep === 41  && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Enter Pour Mode</strong>
              </>
            }
          />
        )}


      {isTouchDevice &&
          lessonStep === 41 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
               setLessonStep(42)
              }}
            />
      )}

        {lessonStep === 42  && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down  </strong>to <strong>Pour Silver Nitrate</strong>
              </>
            }
          />
        )}

        {lessonStep === 42  && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Pour Silver Nitrate</strong>
              </>
            }
          />
        )}


        {lessonStep === 43  && (
          <DialogBox 
            text={ 
              <>
              <strong>This Reaction May Take Around 30 seconds</strong>
              </>
            }
          />
        )}
        {lessonStep === 44  && (
          <DialogBox 
            text={ 
              <>
              Click <strong>Held 2-bromobutane test tube</strong> and <strong>Keep Back On Table</strong>
              </>
            }
          />
        )}

        {lessonStep === 45  && (
          <DialogBox 
            text={ 
              <>
               Now, Click<strong> Water Bath</strong> and <strong>Take 2-bromo-2-methylpropane tube</strong>
              </>
            }
          />
        )}

        {lessonStep === 46  && (
          <DialogBox 
            text={ 
              <>
               Now Click The <strong>Water Bath</strong> and take the last <strong> Silver Nitrate Test Tube</strong>
              </>
            }
          />
        )}
        {lessonStep === 47  && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
               Press <strong>P</strong> for <strong>Pouring Mode</strong>
              </>
            }
          />
        )}


        {lessonStep ===47  && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Enter Pour Mode</strong>
              </>
            }
          />
        )}


      {isTouchDevice &&
          lessonStep === 47 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
               setLessonStep(48)
              }}
            />
      )}

        {lessonStep === 48  && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down  </strong>to <strong>Pour Silver Nitrate</strong>
              </>
            }
          />
        )}

        {lessonStep === 48  && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Pour Silver Nitrate</strong>
              </>
            }
          />
        )}
        {lessonStep === 49  && (
          <DialogBox 
            text={ 
              <>
              <strong>This Reaction May Take Around 7-12 seconds</strong>
              </>
            }
          />
        )}

        {lessonStep === 50  && (
          <DialogBox 
            text={ 
              <>
              Click <strong>Held 2-bromo-2-methylpropane tube tube</strong> and <strong>Keep Back On Table</strong>
              </>
            }
          />
        )}

        {lessonStep >= 51 && (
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

        {showResult && lessonStep >= 51 && <EffectOfMolecularStructureResult/>}
        
        {showSummary && <EffectOfMolecularSummary onResult={()=>{setShowResult(true);setShowSummary(false)}} onQuestions={()=>{setShowQuestionCardNo(16.1)}}
          onEndLesson={()=>{resetLesson()}}
          />}


{showQuestionCardNo === 16.1 && (
  <QuestionCard
    questionSetTitle="Question Set — Effect of Molecular Structure"
    questionNumber={1}
    question="Which bromoalkane produced a precipitate in the shortest time?"
    answers={[
      {
        id: "A",
        text: "1-Bromobutane",
      },
      {
        id: "B",
        text: "2-Bromobutane",
      },
      {
        id: "C",
        text: "2-Bromo-2-methylpropane",
      },
      {
        id: "D",
        text: "All reacted at the same rate",
      },
    ]}
    correctAnswer="C"
    hintText="Think about which test tube became cloudy first."
    correctMessage="Correct! 2-Bromo-2-methylpropane hydrolysed the fastest."
    incorrectMessage="Incorrect. 2-Bromo-2-methylpropane produced a precipitate in the shortest time."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(16.2)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 16.2 && (
  <QuestionCard
    questionSetTitle="Question Set — Effect of Molecular Structure"
    questionNumber={2}
    question="What colour precipitate was formed during the hydrolysis of all three bromoalkanes?"
    answers={[
      {
        id: "A",
        text: "Yellow",
      },
      {
        id: "B",
        text: "Cream",
      },
      {
        id: "C",
        text: "White",
      },
      {
        id: "D",
        text: "Blue",
      },
    ]}
    correctAnswer="B"
    hintText="All three bromoalkanes release the same type of halide ion."
    correctMessage="Correct! All three bromoalkanes form a cream-coloured silver bromide (AgBr) precipitate."
    incorrectMessage="Incorrect. Bromide ions react with silver ions to form a cream-coloured silver bromide precipitate."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(16.3)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 16.3 && (
  <QuestionCard
    questionSetTitle="Question Set — Effect of Molecular Structure"
    questionNumber={3}
    question="Why does 2-bromo-2-methylpropane hydrolyse faster under these experimental conditions?"
    answers={[
      {
        id: "A",
        text: "It forms a relatively stable tertiary carbocation",
      },
      {
        id: "B",
        text: "It contains more bromine atoms",
      },
      {
        id: "C",
        text: "It contains fewer carbon atoms",
      },
      {
        id: "D",
        text: "It forms a different silver halide precipitate",
      },
    ]}
    correctAnswer="A"
    hintText="Consider the stability of the carbocation formed during hydrolysis."
    correctMessage="Correct! The relatively stable tertiary carbocation favours rapid hydrolysis through the SN1 mechanism."
    incorrectMessage="Incorrect. The tertiary structure favours carbocation formation, allowing faster hydrolysis under these conditions."
    submitButtonText="Submit Answer"
    continueButtonText="Continue"
    onContinue={() => {setShowQuestionCardNo(16.4)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}

{showQuestionCardNo === 16.4 && (
  <QuestionCard
    questionSetTitle="Question Set — Effect of Molecular Structure"
    questionNumber={4}
    question="What is the correct order of hydrolysis rates from fastest to slowest under these experimental conditions?"
    answers={[
      {
        id: "A",
        text: "Primary > Secondary > Tertiary",
      },
      {
        id: "B",
        text: "Secondary > Primary > Tertiary",
      },
      {
        id: "C",
        text: "Primary > Tertiary > Secondary",
      },
      {
        id: "D",
        text: "Tertiary > Secondary > Primary",
      },
    ]}
    correctAnswer="D"
    hintText="Compare the recorded reaction times of the three bromoalkanes."
    correctMessage="Correct! Tertiary bromoalkanes hydrolyse fastest, followed by secondary and primary bromoalkanes under these conditions."
    incorrectMessage="Incorrect. The observed order of hydrolysis is tertiary > secondary > primary."
    submitButtonText="Submit Answer"
    continueButtonText="Finish Questions"
    onContinue={() => {setShowQuestionCardNo(null)}}
    onExit={() => {setShowQuestionCardNo(null)}}
  />
)}


<ExperimentTaskSidebar
  title="Effect of Molecular Structure on Hydrolysis Rate"
  tasks={[
    // =============================================
    // LESSON 16 — ADD BROMOALKANES
    // =============================================

    {
      id: 1,
      text: "Transfer 1-bromobutane into the labelled test tube",
      selectedLesson: 16,
      startStep: 3,
      completedStep: 11,
      completedInLessons: [16.2],
    },

    {
      id: 2,
      text: "Transfer 2-bromobutane into the labelled test tube",
      selectedLesson: 16,
      startStep: 11,
      completedStep: 18,
      completedInLessons: [16.2],
    },

    {
      id: 3,
      text: "Transfer 2-bromo-2-methylpropane into the labelled test tube",
      selectedLesson: 16,
      startStep: 18,
      completedStep: 26,
      completedInLessons: [16.2],
    },

    // =============================================
    // LESSON 16.2 — PREPARE AND HEAT TEST TUBES
    // =============================================

    {
      id: 4,
      text: "Place bungs on the three bromoalkane test tubes",
      selectedLesson: 16.2,
      startStep: 26,
      completedStep: 29,
    },

    {
      id: 5,
      text: "Warm all six test tubes in the water bath",
      selectedLesson: 16.2,
      startStep: 29,
      completedStep: 33,
    },

    // =============================================
    // LESSON 16.2 — COMPARE HYDROLYSIS RATES
    // =============================================

    {
      id: 6,
      text: "React 1-bromobutane with silver nitrate and measure the reaction time",
      selectedLesson: 16.2,
      startStep: 33,
      completedStep: 39,
    },

    {
      id: 7,
      text: "React 2-bromobutane with silver nitrate and measure the reaction time",
      selectedLesson: 16.2,
      startStep: 39,
      completedStep: 45,
    },

    {
      id: 8,
      text: "React 2-bromo-2-methylpropane with silver nitrate and measure the reaction time",
      selectedLesson: 16.2,
      startStep: 45,
      completedStep: 51,
    },
  ]}
/>

     </>
    )
}

export default EffectOfMolecularLesson02