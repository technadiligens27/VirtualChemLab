import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext.jsx";
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext.jsx";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview.jsx";
import { useContext, useEffect } from "react";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx";
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext.jsx";
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview.jsx";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";
import ConfirmResetLesson from "../../ConfirmResetLesson/ConfirmResetLesson.jsx";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx";
import {bariumChlorideData, bariumChlorideGuidelineData, bromineData,bromineWaterGuidelineData,halogenData,halogenGuidelineData, silverNitrateData, silverNitrateGuidelineData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"


const BariumChlorideLesson = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref,boilingTube01Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,spoonRef,ammoniaBottleRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef} = useContext(ModelContext)
 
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

useEffect(()=>{
  if(isPipetteMode){
    iodobutanebottleCapRef.current.visible=!isPipetteMode
  }
},[isPipetteMode])

    return(
        <>    
      
       {lessonStep===1 && !showApparatus && <EnthalpyLessonOverview reactionData={bariumChlorideData[0]} onStartLesson={() => {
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
            "Used to hold the unknown inorganic solutions while observing gas production and precipitate formation during the barium chloride test.",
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
            "Used to transfer small quantities of dilute hydrochloric acid and barium chloride solution into the test tubes.",
        },

        {
          id: "hydrochloric-acid-bottle",

          name: "Dilute Hydrochloric Acid Bottle",

          modelName:
            "hydrochloric-acid-bottle",

          imagePath:
            "./hydrochloric-acid.webp",

          description:
            "Used to store dilute hydrochloric acid, which removes carbonate ions that could interfere with the barium chloride test.",
        },

        {
          id: "barium-chloride-bottle",

          name: "Barium Chloride Bottle",

          modelName:
            "barium-chloride-bottle",

          imagePath:
            "./Barium-Chloride.webp",

          description:
            "Used to store barium chloride solution, which reacts with sulfate ions to form an insoluble white precipitate of barium sulfate.",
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
              text="Three test tubes have been prepared in advance, each containing a different unknown inorganic solution. We will now use dilute hydrochloric acid and barium chloride solution to test for the presence of sulfate ions and observe the formation of a characteristic white precipitate."
              button1Text="Continue"
              onYesClick={() => {setLessonStep(4)}}
          />
      )}


      {lessonStep>=4 && lessonStep < 9.5 && <SulfamicGuidelines guidelineData={bariumChlorideGuidelineData[0]}/>}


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
      {lessonStep>=9.5 && lessonStep <=15 && <SulfamicGuidelines guidelineData={bariumChlorideGuidelineData[1]}/>}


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




        {lessonStep === 12 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Dilute Hydrochloric Acid</strong> into the Second Test Tube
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
               <strong> Scroll Down </strong> to Pour <strong>Dilute Hydrochloric Acid</strong> into the Second Test Tube
              </>
            }
          />
        )}  

        {lessonStep === 13 && !isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Dilute Hydrochloric Acid</strong> into the Third Test Tube
              </>
            }
          />
        )}  

        {lessonStep === 13 && isTouchDevice &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze </strong> to Pour <strong>Dilute Hydrochloric Acid</strong> into the Third Test Tube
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

        {lessonStep === 14 &&   (
          <DialogBox 
            text={ 
              <>
              <strong>Observe</strong> 
              </>
            }
          />
        )} 
        {lessonStep === 15 &&   (
          <DialogBox 
            text={ 
              <>
               <strong>Keep Held Test Tube Rack Back On Table</strong>
              </>
            }
          />
        )} 
{lessonStep>=4 && <ExperimentTaskSidebar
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
/>}

        </>
    )
}

export default BariumChlorideLesson