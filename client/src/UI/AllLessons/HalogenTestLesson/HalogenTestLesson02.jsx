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


const HalogenTestLesson02 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,setShowQuestionCardNo,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,showQuestionCardNo,setMobileSwirl,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
    setShowResult,showResult,showSummary,setShowSummary
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,mainThermometerRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef} = useContext(ModelContext)
 
    const resetLesson = useResetLesson()

    useEffect(()=>{
       setFillPipette(false)
       setIsPipetteFilled(false)
       setPipetteDroplet(false)
    },[])

    useEffect(()=>{
      gogglesRef.current.visible=false
      gloveleftRef.current.visible=false
      gloverightRef.current.visible=false

    },[])

    useEffect(()=>{
      setSafetyStep(4)
        if(selectedLesson!==20.1)return
        setLessonStep(15)
    },[])

    useEffect(()=>{
      setIsModelCentre(true)
    },[])

    useEffect(()=>{
      if(lessonStep==26){
        setIsPipetteMode(false)
      }
    },[lessonStep])
    useEffect(()=>{

      if([29,31,33].includes(lessonStep)){
          setFillPipette(true)
          setIsPipetteFilled(true)
          setPipetteDroplet(false)
        }
    },[lessonStep])
    useEffect(()=>{
        if(lessonStep==17){
            mainThermometerRef.current.visible=false
        }
    })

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
      iodobutanebottleCapRef.current.visible=!isPipetteMode
  },[isPipetteMode])

    return(
        <>    
      {lessonStep >=15 && lessonStep < 20 && <SulfamicGuidelines guidelineData={halogenGuidelineData[1]}/>}
        {lessonStep === 15 &&  (
          <DialogBox 
            text={ 
              <>
               Now <strong>Pick Up</strong> the <strong>Water Bath</strong>
              </>
            }
          />
        )}



        {lessonStep === 16 &&  (
          <DialogBox 
            text={ 
              <>
              Click<strong> Held Water Bath </strong>  and select <strong>Insert Tubes In Beaker</strong>
              </>
            }
          />
        )}

        {lessonStep === 17 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Let the Test Tubes Heat For A While</strong>
              </>
            }
          />
        )}

        {lessonStep === 18 &&  (
          <DialogBox 
            text={ 
              <>
              Now Click the <strong>Held Water Bath</strong> and <strong>Remove The Tubes</strong>
              </>
            }
          />
        )}

{/* 
        {lessonStep === 19 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Keep Held Water Bath Back On The Table</strong>
              </>
            }
          />
        )} */}

        {lessonStep === 20 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Let the Test Tubes Cool For A While</strong>
              </>
            }
          />
        )}

       {lessonStep >=21 && lessonStep<34 && <SulfamicGuidelines guidelineData={halogenGuidelineData[2]}/>}
       

        {lessonStep === 21 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Pick Up</strong> the <strong>Pipette</strong>
              </>
            }
          />
        )}
        {lessonStep === 22 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Pick Up</strong> the <strong>dilute nitric acid </strong>
              </>
            }
          />
        )}
        {lessonStep === 23 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down</strong> to <strong>Squeeze Pipette Filler </strong>
              </>
            }
          />
        )}

        {lessonStep === 23 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Squeeze Pipette Filler </strong>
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
        {lessonStep === 24 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
             Click <strong>Held Pipette </strong> and select<strong> Pipette Mode </strong>
              </>
            }
          />
        )}
        {lessonStep === 24 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
             <strong>Enter Pipette Mode </strong>
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 24 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}


        {lessonStep === 25 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Upwards</strong> to <strong>Draw Dilute Nitric Acid </strong>
              </>
            }
          />
        )}

        {lessonStep === 25 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Release Pipette Filler</strong>
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 25 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}



        {lessonStep === 27 &&  (
          <DialogBox 
            text={ 
              <>
             Now Click <strong>Held Pipette </strong> and select<strong> Pour Mode </strong>
              </>
            }
          />
        )}
        {lessonStep === 28 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down</strong> to <strong>Pour Dilute Nitric Acid </strong>
              </>
            }
          />
        )}
        {lessonStep === 28 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Squeeze to Pour Dilute Nitric Acid </strong>
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 28 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}
        {lessonStep === 30 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down</strong> to <strong>Pour Dilute Nitric Acid </strong> into the Second Test Tube
              </>
            }
          />
        )}

        {lessonStep === 30 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Squeeze to Pour Dilute Nitric Acid</strong> into the Second Test Tube
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 30 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}


        {lessonStep === 32 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down</strong> to <strong>Pour Dilute Nitric Acid </strong> into the Third Test Tube
              </>
            }
          />
        )}
        {lessonStep === 32 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Squeeze to Pour Dilute Nitric Acid</strong> into the Third Test Tube
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 32 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}

        {lessonStep === 33 &&  (
          <DialogBox 
            text={ 
              <>
              <strong>Scroll Down</strong> to <strong>Pour Dilute Nitric Acid </strong> into the Third Test Tube
              </>
            }
          />
        )}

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
        </>
    )
}

export default HalogenTestLesson02