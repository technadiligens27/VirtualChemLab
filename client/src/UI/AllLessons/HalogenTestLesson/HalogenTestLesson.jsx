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
import {bromineData,bromineWaterGuidelineData,halogenData,halogenGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"


const HalogenTestLesson = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref,boilingTube01Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef} = useContext(ModelContext)
 
    useEffect(()=>{
      chlorobutanebottleCapRef.current.visible = !isPipetteMode
    },[isPipetteMode])

useEffect(()=>{
  if(boilingTube01Ref.current){
    boilingTube01Ref.current.visible = false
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
      
       {lessonStep===1 && !showApparatus && <EnthalpyLessonOverview reactionData={halogenData[0]} onStartLesson={() => {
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
          id: "glass-beaker",

          name: "Glass Beaker",

          modelName:
            "main-normal-beaker",

          imagePath:
            "./main-normal-beaker.webp",

          description:
            "Used as a warm water bath to heat the organic samples during oxidation, Fehling's and hydrolysis tests.",
        },

{
  id: "ethanolic-sodium-hydroxide-bottle",

  name: "Ethanolic Sodium Hydroxide Bottle",

  modelName:
    "ethanolic-sodium-hydroxide-bottle",

  imagePath:
    "./ethanolicSodiumHydroxide.webp",

  description:
    "Used to store ethanolic sodium hydroxide solution, which is added to the unknown organic liquids to promote hydrolysis and release halide ions from halogenoalkanes.",
},

        {
          id: "test-tubes",

          name: "Test Tubes",

          modelName:
            "main-testube-01",

          imagePath:
            "./testube-apparatus.webp",

          description:
            "Used to hold the unknown organic liquids and inorganic solutions while carrying out chemical tests.",
        },


        {
          id: "pipette",

          name: "Dropping Pipette",

          modelName:
            "pipette",

          imagePath:
            "./Pipette.webp",

          description:
            "Used to transfer small quantities of unknown organic liquids and chemical reagents into the test tubes.",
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
        text="Three test tubes have been prepared in advance, each containing a different unknown organic liquid. We will now test these samples for the presence of halogens using hydrolysis followed by the silver nitrate test."
        button1Text="Continue"
        onYesClick={() => {setLessonStep(4)}}
    />
    )}
   
    {lessonStep>=4 && lessonStep <13 && <SulfamicGuidelines guidelineData={halogenGuidelineData[0]}/>}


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
                Now <strong>Pick up </strong>the <strong>Ethanolic Sodium Hydroxide Bottle</strong>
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
               <strong>Scroll Up</strong> to draw <strong>Aqueous NaOH + Ethanol </strong>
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
               <strong> Scroll Down </strong> to Pour <strong>Aqueous NaOH + Ethanol</strong> 
              </>
            }
          />
        )}
        {lessonStep === 10 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Aqueous NaOH + Ethanol</strong> 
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




        {lessonStep === 12 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Aqueous NaOH + Ethanol</strong> into the Second Test Tube
              </>
            }
          />
        )}
        {isTouchDevice &&
          lessonStep === 12 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}


        {lessonStep === 12 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Aqueous NaOH + Ethanol</strong> into the Second Test Tube
              </>
            }
          />
        )}  

        {lessonStep === 13 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Aqueous NaOH + Ethanol</strong> into the Third Test Tube
              </>
            }
          />
        )}  

        {lessonStep === 13 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Aqueous NaOH + Ethanol</strong> into the Third Test Tube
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


      {lessonStep>3 && <ExperimentTaskSidebar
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
/>}


        </>
    )
}

export default HalogenTestLesson