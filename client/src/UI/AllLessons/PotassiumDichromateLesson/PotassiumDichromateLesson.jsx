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
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";
import ConfirmResetLesson from "../../ConfirmResetLesson/ConfirmResetLesson.jsx";


const PotassiumDichromateLesson = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,setIsModelCentre,showQuestionCardNo,
    setFillPipette,setIsReactionTimerRunning,setPipetteDroplet,setIsPlaceModelInBeaker,showEnthalyResultOne,setSelectedLeftHand,isTouchDevice,
    setShowEnthalyResultOne,setShowQuestionCardNo,isPipetteMode,setMobileSqueezePipette} =
     useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showSummary,
        setShowSummary,showResult,setShowResult,showApparatus,setShowApparatus
} = useContext(MainGuidelineContext);

  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef,boilingTube01Ref,
testube04Ref,testube05Ref,testube06Ref} = useContext(ModelContext)

useEffect(()=>{
  if(boilingTube01Ref.current){
    boilingTube01Ref.current.visible = false
  }
},[])

useEffect(()=>{
  if(lessonStep==7.5){
    setIsPipetteMode(false)
  }
},[lessonStep])

useEffect(()=>{
  iodobutanebottleCapRef.current.visible = !isPipetteMode
},[isPipetteMode])

    useEffect(()=>{
      if([8,11].includes(lessonStep)){
          setFillPipette(true)
          setIsPipetteFilled(true)
          setPipetteDroplet(false)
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

       

useEffect(() => {
  const testubeConfigs = [
    { ref: testube01Ref, scaleY: 15 },
    { ref: testube02Ref, scaleY: 39 },
    { ref: testube03Ref, scaleY: 68.5576 },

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
        child.visible = true

        // Create an independent material
        child.material = child.material.clone()

        // Reset liquid colour
        child.material.color.set("#FFFFFF")
        child.material.transparent = true
        child.material.opacity = 0.35
        child.material.needsUpdate = true

        child.scale.y = scaleY

        child.updateMatrixWorld(true)
      }
    })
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

        child.material.color.set("#FFFFFF")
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
       {lessonStep===1 && !showApparatus && <EnthalpyLessonOverview reactionData={potassiumDichromateData[0]} onStartLesson={() => {
          setShowApparatus(true)
       }}/>}

{
  showApparatus && (
    <ApparatusOverview
      title="Apparatus Overview"

      onContinue={() => {
        setShowApparatus(false)
        setLessonStep(2)
      }}

      apparatusItems={[
        {
          id: "glass-beaker",

          name: "Glass Beaker",

          modelName:
            "main-normal-beaker",

          imagePath:
            "./main-normal-beaker.webp",

          description:
            "Used as a warm water bath to gently heat the reaction mixtures during the oxidation test.",
        },

        {
          id: "potassium-dichromate-bottle",

          name: "Acidified Potassium Dichromate(VI) Bottle",

          modelName:
            "potassium-dichromate-bottle",

          imagePath:
            "./pottassium-dichromate.webp",

          description:
            "Used to store acidified potassium dichromate(VI) solution, which tests whether the unknown organic liquids can be oxidised.",
        },

        {
          id: "test-tubes",

          name: "Test Tubes",

          modelName:
            "main-testube-01",

          imagePath:
            "./testube-apparatus.webp",

          description:
            "Used to hold the unknown organic liquids and acidified potassium dichromate(VI) during the oxidation test.",
        },


        {
          id: "pipette",

          name: "Dropping Pipette",

          modelName:
            "pipette",

          imagePath:
            "./Pipette.webp",

          description:
            "Used to transfer small quantities of acidified potassium dichromate(VI) solution into each test tube.",
        },

        {
          id: "thermometer",

          name: "Thermometer",

          modelName:
            "mainThermometer",

          imagePath:
            "./thermometer.webp",

          description:
            "Used to monitor the temperature of the water bath while warming the reaction mixtures.",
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


{lessonStep === 2 && (
  <ConfirmResetLesson
    text="Three test tubes have been prepared in advance, each containing a different unknown organic liquid. We will now test these samples using pottassium dichromate water."
    button1Text="Continue"
    onYesClick={() => {setLessonStep(3)}}
  />
)}


  {lessonStep>=3 && <SulfamicGuidelines guidelineData={potassiumDichromateGuidelineData[0]}/>}

        {lessonStep === 3 &&  (
          <DialogBox 
            text={ 
              <>
                Pick up the <strong>Pipette</strong> to your <strong>Right Hand</strong>
              </>
            }
          />
        )} 
        {lessonStep === 4 &&  (
          <DialogBox 
            text={ 
              <>
                Now <strong>Pick up </strong>the <strong>Bromine Bottle</strong>
              </>
            }
          />
        )}


        {lessonStep === 5 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Scroll Down</strong> to Squeeze the  <strong>Pipette Filler </strong>
              </>
            }
          />
        )} 

        {lessonStep === 5 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Squeeze the</strong> the <strong>Pipette Filler </strong> 
              </>
            }
          />
        )} 
        {isTouchDevice &&
          lessonStep === 5 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}

        {lessonStep === 6 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
              Select <strong>Held Pipette</strong> Click  <strong>Pipette Mode </strong>
              </>
            }
          />
        )}    
        {lessonStep === 6 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
               <strong>Enter Pipette Mode </strong>
              </>
            }
          />
        )}   
        {isTouchDevice &&
          lessonStep === 6 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}
        {lessonStep === 7 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Scroll Up</strong> to draw <strong>bromine water </strong>
              </>
            }
          />
        )}  


        {lessonStep === 7 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Release Pipette Filler</strong>
              </>
            }
          />
        )}  
        {isTouchDevice &&
          lessonStep === 7 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}

        {lessonStep === 8 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               Now Click the <strong>Pipette</strong> and select <strong>Pour Mode</strong>
              </>
            }
          />
        )}  

        {lessonStep === 8 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Enter Pour Mode</strong>
              </>
            }
          />
        )} 


        {isTouchDevice &&
          lessonStep === 8 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(9)
              }}
            />
      )}

        {lessonStep === 9 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> 
              </>
            }
          />
        )}
        {lessonStep === 9 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Bromine Water</strong> 
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 9 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}

        {lessonStep === 11 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> into the Second Test Tube
              </>
            }
          />
        )} 
        {lessonStep === 11 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> into the Second Test Tube
              </>
            }
          />
        )}       
        {isTouchDevice &&
          lessonStep === 11 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}

        {lessonStep === 13 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> into the Third Test Tube
              </>
            }
          />
        )}  

        {lessonStep === 13 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Bromine Water</strong> into the Third Test Tube
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 13 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}

      {lessonStep>=8 && <ExperimentTaskSidebar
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
/>}

        </>
    )
}

export default PotassiumDichromateLesson