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
import {bromineData,bromineWaterGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"


const AnalysisUnknownLesson = ()=>{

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
      
       {lessonStep===1 && !showApparatus && <EnthalpyLessonOverview reactionData={bromineData[0]} onStartLesson={() => {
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
  id: "bromine-bottle",

  name: "Bromine Water Bottle",

  modelName:
    "bromine-bottle",

  imagePath:
    "./bromin-bottle.webp",

  description:
    "Used to store bromine water, which is added to the unknown organic liquids to test for carbon–carbon double bonds.",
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
    text="Three test tubes have been prepared in advance, each containing a different unknown organic liquid. We will now test these samples using bromine water."
    button1Text="Continue"
    onYesClick={() => {setLessonStep(4)}}
  />
)}

        {lessonStep>=4 && lessonStep <9.5 && <SulfamicGuidelines guidelineData={bromineWaterGuidelineData[1]}/>}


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
                Now <strong>Pick up </strong>the <strong>Bromine Bottle</strong>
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
               <strong>Scroll Up</strong> to draw <strong>bromine water </strong>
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


        {lessonStep>=9.5 && lessonStep <24 && <SulfamicGuidelines guidelineData={bromineWaterGuidelineData[2]}/>}


        {lessonStep === 10 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> 
              </>
            }
          />
        )}
        {lessonStep === 10 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Bromine Water</strong> 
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


        {lessonStep === 11 &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> into the Second Test Tube
              </>
            }
          />
        )}  

        {lessonStep === 12 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Bromine Water</strong> into the Second Test Tube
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
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> into the Second Test Tube
              </>
            }
          />
        )}  
        {lessonStep === 12.5 &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> into the Third Test Tube
              </>
            }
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
               <strong> Squeeze </strong> to Pour <strong>Bromine Water</strong> into the Second Test Tube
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


        {lessonStep >4 && <ExperimentTaskSidebar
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

export default AnalysisUnknownLesson