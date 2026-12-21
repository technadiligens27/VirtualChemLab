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

const EffectOfMolecularLesson = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,
setPipetteDroplet,setIsPlaceModelInBeaker,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef} = useContext(ModelContext)
 
 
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
    if([7,10,13.5,17,20.5,24].includes(lessonStep)){
      setIsPipetteMode(false)
    }
  },[lessonStep])


    useEffect(() => {

      if (selectedLesson === 16 && [12,19].includes(lessonStep)) {
          setFillPipette(false)
          setIsPipetteFilled(false)
          setPipetteDroplet(false)
      }

    }, [selectedLesson, lessonStep])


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
         {lessonStep===1 && !showApparatus && <EnthalpyLessonOverview reactionData={effectOfMolecularData[0]} onStartLesson={() => {
            setShowApparatus(true)
          }}/>}

        {
          showApparatus && (
            <ApparatusOverview
              title="Apparatus Overview"

              onContinue={() => {
                setShowApparatus(false)
                setLessonStep(2.5)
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
                    "Used as a warm water bath to heat the reactant solutions to the same temperature before mixing.",
                },

                {
                  id: "kettle",

                  name: "Kettle",

                  modelName:
                    "kettle",

                  imagePath:
                    "./kettle.webp",

                  description:
                    "Used to supply warm water for preparing the water bath.",
                },

                {
                  id: "test-tubes",

                  name: "Test Tubes",

                  modelName:
                    "main-testube-01",

                  imagePath:
                    "./testube-apparatus.webp",

                  description:
    "Used to hold primary, secondary and tertiary bromoalkanes and silver nitrate solutions separately before mixing.",
                },


                {
                  id: "measuring-cylinder",

                  name: "Measuring Cylinder",

                  modelName:
                    "main-graduated-cylinder",

                  imagePath:
                    "./measuring-cylinder-100.webp",

                  description:
                    "Used to measure 5 cm³ of ethanol and 5 cm³ of silver nitrate solution for each reaction.",
                },

                {
                  id: "pipette",

                  name: "Dropping Pipette",

                  modelName:
                    "pipette",

                  imagePath:
                    "./Pipette.webp",

                  description:
    "Used to transfer small quantities of 1-bromobutane, 2-bromobutane and 2-bromo-2-methylpropane into their respective labelled test tubes.",
                },

                {
                  id: "rubber-bung",

                  name: "Rubber Bung",

                  modelName:
                    "testube-bung",

                  imagePath:
                    "./bung.webp",

                  description:
                    "Used to close the halogenoalkane test tubes and minimise evaporation before the solutions are mixed.",
                },

                {
                  id: "stopwatch",

                  name: "Stopwatch",

                  modelName:
                    "stopwatch",

                  imagePath:
                    "./stopwatch.webp",

                  description:
                    "Used to measure the time taken for a precipitate to appear, allowing the rates of hydrolysis to be compared.",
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

        {lessonStep === 2.5 && (
          <ConfirmResetLesson
            text="Since we covered the preparation process in the previous experiment, the water bath and reactant solutions have been prepared in advance."
            button1Text="Continue"
            onYesClick={() => {setLessonStep(3)}}
          />
        )}

        {lessonStep>=3 && lessonStep<25 && <SulfamicGuidelines guidelineData={guidelineData[3]}/>}

          {lessonStep===3 && (<DialogBox text={<>
          Click the <strong>1-bromobutane bottle </strong> and select <strong>left hand</strong>.          
          </>}/>
        )}
 
        {lessonStep === 4 &&  (
          <DialogBox 
            text={ 
              <>
                Pick up the <strong>Pipette</strong>
              </>
            }
          />
        )} 

        {lessonStep === 4.5 && !isTouchDevice && (
          <DialogBox 
            text={ 
              <>
                Scroll Down To <strong> Squeeze Pipette Filler</strong>
              </>
            }
          />
        )} 
        {lessonStep === 4.5 && isTouchDevice && (
          <DialogBox 
            text={ 
              <>
               <strong> Squeeze Pipette Filler</strong>
              </>
            }
          />
        )} 
        
      {isTouchDevice &&
          lessonStep === 4.5 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
               setMobileSqueezePipette(true)
              }}
            />
      )}


        {lessonStep === 5 && !isTouchDevice && (
          <DialogBox
            text={
              <>
                Click Held <strong>Pipette</strong> and select
                <strong> Pipette Mode</strong>.
              </>
            }
          />
        )}

        {lessonStep === 5 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 5 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}

        {lessonStep === 6 && !isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Scroll Up</strong> to draw <strong>1-bromobutane</strong> solution
              </>
            }
          />
        )}

        {lessonStep === 6 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Release Pipette Filler</strong> to draw <strong>1-bromobutane</strong> solution
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 6 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}

        {lessonStep === 7 && (
          <DialogBox
            text={
              <>
               Now Let's Pick Up A <strong> Test Tube</strong> 
              </>
            }
          />
        )}


      {lessonStep === 8 && !isTouchDevice && (
        <DialogBox

            text={
              <>
                Click Held <strong>Pipette</strong> and select
                <strong> Pipette Mode</strong>.
              </>
            }
        />
      )}       

        {lessonStep === 8 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 8 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}


      {lessonStep === 9 && !isTouchDevice &&(
        <DialogBox
          text={
            <>
              Scroll Down To <strong>Pour 1-Bromobutane</strong> to the 
              <strong> Test Tube</strong>.
            </>
          }
        />
      )}

      {lessonStep === 9 && isTouchDevice && (
        <DialogBox
          text={
            <>
             <strong>Squeeze Pipette Filler To Pour 1-Bromobutane</strong> 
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

      {lessonStep === 10 && !isTouchDevice &&(
        <DialogBox
          text={
            <>
              Click Held <strong>1-Bromobutane Test Tube</strong> and <strong>Keep Back On The Table</strong>
            </>
          }
        />
      )}

      {lessonStep === 10 && isTouchDevice &&(
        <DialogBox
          text={
            <>
              Click Held <strong>Test Tube</strong> and <strong>Keep Back On Table</strong>
            </>
          }
        />
      )}

      {lessonStep === 11  &&(
        <DialogBox
          text={
            <>
              Pick Up The <strong> 2-Bromobutane Bottle </strong> 
            </>
          }
        />
      )}

      {lessonStep === 12 && !isTouchDevice && (
        <DialogBox

            text={
              <>
                Click Held <strong>Pipette</strong> and select
                <strong> Pipette Mode</strong>.
              </>
            }
        />
      )}    


        {lessonStep === 12 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 12 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}

        {lessonStep === 13 && !isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Scroll Up</strong> to draw <strong>2-bromobutane</strong> solution
              </>
            }
          />
        )}

        {lessonStep === 13 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Release Pipette Filler</strong> to draw <strong>2-bromobutane</strong> solution
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 13 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}
        {lessonStep === 14 &&  (
          <DialogBox
          text={
            <>
              Pick Up The <strong> 2-Bromobutane Labelled Test Tube</strong> 
            </>
          }
          />
        )}

 
      {lessonStep === 15 && !isTouchDevice && (
        <DialogBox

            text={
              <>
                Click Held <strong>Pipette</strong> and select
                <strong> Pipette Mode</strong>.
              </>
            }
        />
      )}    


        {lessonStep === 15 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 15 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}    



      {lessonStep === 16 && !isTouchDevice &&(
        <DialogBox
          text={
            <>
              Scroll Down To <strong>Pour 2-Bromobutane</strong> to the 
              <strong> Test Tube</strong>.
            </>
          }
        />
      )}

      {lessonStep === 16 && isTouchDevice && (
        <DialogBox
          text={
            <>
             <strong>Squeeze Pipette Filler To Pour 2-Bromobutane</strong> 
            </>
          }
        />
      )}

        {isTouchDevice &&
          lessonStep === 16 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}


      {lessonStep === 17 && (
        <DialogBox
          text={
            <>
              Click Held <strong>Test Tube</strong> and <strong>Keep Back On Table</strong>
            </>
          }
        />
      )}

      {lessonStep===18 && (<DialogBox text={<>
        Pick Up the <strong>2-Bromo-2-methylpropane Bottle </strong>       
        </>}/>
      )}
    
 
      {lessonStep === 19 && !isTouchDevice && (
        <DialogBox

            text={
              <>
                Click Held <strong>Pipette</strong> and select
                <strong> Pipette Mode</strong>.
              </>
            }
        />
      )}    


        {lessonStep === 19 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 19 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}    
        {lessonStep === 20 && !isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Scroll Up</strong> to draw <strong>2-bromo-2-methylpropane</strong> solution
              </>
            }
          />
        )}

        {lessonStep === 20 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Release Pipette Filler</strong> to draw <strong>2-bromo-2-methylpropane</strong> solution
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 20 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}

        {lessonStep === 21 &&  (
          <DialogBox
          text={
            <>
              Pick Up The <strong>2-bromo-2-methylpropane Test Tube</strong> 
            </>
          }
          />
        )}

      {lessonStep === 22 && !isTouchDevice && (
        <DialogBox

            text={
              <>
                Click Held <strong>Pipette</strong> and select
                <strong> Pipette Mode</strong>.
              </>
            }
        />
      )}    


        {lessonStep === 22 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}

        {isTouchDevice &&
          lessonStep === 22 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )} 


      {lessonStep === 23 && !isTouchDevice &&(
        <DialogBox
          text={
            <>
              Scroll Down To <strong>Pour 2-bromo-2-methylpropane</strong> to the 
              <strong> Test Tube</strong>.
            </>
          }
        />
      )}

      {lessonStep === 23 && isTouchDevice && (
        <DialogBox
          text={
            <>
             <strong>Squeeze Pipette Filler To Pour 2-bromo-2-methylpropane</strong> 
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

      {lessonStep === 24  &&(
        <DialogBox
          text={
            <>
              Click Held <strong>Test Tube</strong> and <strong>Keep Back On Table</strong>
            </>
          }
        />
      )}

{lessonStep >=3 && <ExperimentTaskSidebar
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
/>}

      

     </>
    )
}

export default EffectOfMolecularLesson