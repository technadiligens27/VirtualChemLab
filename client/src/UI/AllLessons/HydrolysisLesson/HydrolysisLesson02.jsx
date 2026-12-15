import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext.jsx";
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext.jsx";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview.jsx";
import {hydrolysisReactionData,guidelineData} from '../../Data/HydrolysisofHalogenoalkanes/HydrolysisofHalogenoalkanes.jsx'
import { useContext, useEffect } from "react";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx";
import {safetyInstructionData} from '../../Data/SafetyInstruction/SafetyInstruction.jsx'
import SafetyScreen from "../../SafetyScreen/SafetyScreen.jsx";
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext.jsx";
import HessGuidelines from "../../HessGuidelines/HessGuidelines.jsx";
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx";
import HydrolysisLesson03 from "./HydrolysisLesson03.jsx";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";

const HydrolysisLesson02 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,
setPipetteDroplet,setMobileSqueezePipette,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,normalBeakerRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef} = useContext(ModelContext)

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

      child.material.needsUpdate = true

      child.updateMatrixWorld(true)

    }

  })

}, [])


        
useEffect(() => {
  const makeModelAndChildrenVisible = (modelRef) => {
    if (!modelRef?.current) {
      return
    }

    modelRef.current.traverse((child) => {
        child.visible = true
      }
    )
  }

  if (digitalBalanceRef.current) {
    digitalBalanceRef.current.visible = false
  }

  if (kettleRef.current) {
    kettleRef.current.visible = true
  }

  if (mainDropperRef.current) {
    mainDropperRef.current.visible = false
  }

  makeModelAndChildrenVisible(labelIodobutaneRef)
  makeModelAndChildrenVisible(labelBromobutaneRef)
  makeModelAndChildrenVisible(labelChlorobutaneRef)
}, [
  digitalBalanceRef,
  kettleRef,
  mainDropperRef,
  labelIodobutaneRef,
  labelBromobutaneRef,
  chlorobutaneBottleRef,
])

console.log("Rendered")

    useEffect(()=>{
        if(selectedLesson!==10.2){
            return
        }

        setLessonStep(41)
    },[])
        // =============================================
        // INITIALIZE TEST TUBE LIQUIDS ON MOUNT
        // =============================================

        // =============================================
        // INITIALIZE TEST TUBE LIQUIDS ON MOUNT
        // =============================================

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

        // Reset liquid material
        child.material.color.set("#FFFFFF")
        child.material.transparent = true
        child.material.opacity = 0.35
        child.material.needsUpdate = true

        // Set liquid level
        child.scale.y = scaleY

        child.updateMatrixWorld(true)
      }
    })
  })
}, [])

    useEffect(()=>{
        setSafetyStep(4)
        // setShowBunsenFlame(false)

        gogglesRef.current.visible = false 
        gloverightRef.current.visible = false 
        gloveleftRef.current.visible = false 
    },[])

useEffect(() => {
  if (iodobutanebottleCapRef.current) {
    iodobutanebottleCapRef.current.visible = lessonStep !== 45
  }

  if (bromobutanebottleCapRef.current) {
    bromobutanebottleCapRef.current.visible = lessonStep !== 55
  }

  if (chlorobutanebottleCapRef.current) {
    chlorobutanebottleCapRef.current.visible = lessonStep !== 65
  }
}, [lessonStep, selectedLesson])

useEffect(() => {
  if ([47, 52, 57, 62, 67, 72].includes(lessonStep)) {
    setIsPipetteMode(false)
  }
}, [lessonStep])

    useEffect(() => {

    if (selectedLesson === 10.2 && [53, 63].includes(lessonStep)) {

        setFillPipette(false)

        setIsPipetteFilled(false)

        setPipetteDroplet(false)

    }

    }, [selectedLesson, lessonStep])

    return(
        <>
  
        {lessonStep >=41 && lessonStep <74 && <SulfamicGuidelines guidelineData={guidelineData[3]}/>}

        {lessonStep === 41 && (
          <DialogBox
            text={
              <>
                Click the <strong>Iodobutane bottle</strong> and
                select the <strong>Left Hand</strong> option.
              </>
            }
          />
        )}

        {lessonStep === 42 && (
          <DialogBox
            text={
              <>
                Click the <strong>pipette</strong> and select
                the <strong>Right Hand</strong> option.
              </>
            }
          />
        )}

        {lessonStep === 43 && !isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Scroll Down</strong> to squeeze the{" "}
                <strong>Pipette</strong>.
              </>
            }
          />
        )}
        {lessonStep === 43 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Squeeze the pipette filler</strong>.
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



        {lessonStep === 44 && !isTouchDevice && (
          <DialogBox
            text={
              <>
              Click <strong>Held Pipette </strong> And Select
                <strong> Pipette Mode</strong>.
              </>
            }
          />
        )}
        {lessonStep === 44 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}


      {isTouchDevice &&
          lessonStep === 44 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}      


        {lessonStep === 45 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Scroll Upwards</strong> to draw the liquid
                into the <strong>Pipette</strong>.
            </>
            }
        />
        )}

        {lessonStep === 45 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Release Pipette Filler</strong> to draw the liquid
            </>
            }
        />
        )}

      {isTouchDevice &&
          lessonStep === 45 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}  



        {lessonStep === 46 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Exit Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 47 && (
        <DialogBox
            text={
            <>
                Place the <strong>Iodobutane Bottle</strong> back
                on the table.
            </>
            }
        />
        )}

        {lessonStep === 48 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Test Tube</strong> labelled
                <strong> Iodobutane</strong>.
            </>
            }
        />
        )}

        {lessonStep === 49 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 49 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}

      {isTouchDevice &&
          lessonStep === 49 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}      



        {lessonStep === 50  && !isTouchDevice &&(
        <DialogBox
            text={
            <>
                <strong>Scroll Downwards</strong> to add <strong>4 Drops</strong> of
                <strong> Iodobutane</strong> to the test tube.
            </>
            }
        />
        )}

        {lessonStep === 50 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Squeeze the pipette filler</strong> to add 4 Drops
              </>
            }
          />
        )}
      {isTouchDevice &&
          lessonStep === 50 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}       


        {lessonStep === 51 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Exit Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 52 && (
        <DialogBox
            text={
            <>
                Place the <strong>Iodobutane Test Tube</strong> back
                on the table.
            </>
            }
        />
        )}

        {lessonStep === 53 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Bromobutane Bottle</strong> with
                your <strong>Left Hand</strong>.
            </>
            }
        />
        )}

        {lessonStep === 54 && !isTouchDevice &&(
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}
        {lessonStep === 54 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}
      {isTouchDevice &&
          lessonStep === 54 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}     


        {lessonStep === 55 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Scroll Upwards</strong> to draw
                <strong> Bromobutane</strong> into the pipette.
            </>
            }
        />
        )}

        {lessonStep === 55 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Release the pipette filler</strong> to draw liquid
              </>
            }
          />
        )}
      {isTouchDevice &&
          lessonStep === 55 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}    


        {lessonStep === 56 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Exit Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 57 && (
        <DialogBox
            text={
            <>
                Place the <strong>Bromobutane Bottle</strong> back
                on the table.
            </>
            }
        />
        )}

        {lessonStep === 58 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Test Tube</strong> labelled
                <strong> Bromobutane</strong>.
            </>
            }
        />
        )}

        {lessonStep === 59 && !isTouchDevice &&  (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 59 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}
      {isTouchDevice &&
          lessonStep === 59 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}     



        {lessonStep === 60&& !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Scroll Downwards</strong> to add a drop of
                <strong> Bromobutane</strong> to the test tube.
            </>
            }
        />
        )}

        {lessonStep === 60 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Squeeze the pipette filler</strong> to add 4 Drops
              </>
            }
          />
        )}
      {isTouchDevice &&
          lessonStep === 60 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}    


        {lessonStep === 61 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Exit Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 62 && (
        <DialogBox
            text={
            <>
                Place the <strong>Bromobutane Test Tube</strong> back
                on the table.
            </>
            }
        />
        )}

        {lessonStep === 63 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Chlorobutane Bottle</strong> with
                your <strong>Left Hand</strong>.
            </>
            }
        />
        )}

        {lessonStep === 64 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 64 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}
      {isTouchDevice &&
          lessonStep === 64 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}   


        {lessonStep === 65 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Scroll Upwards</strong> to draw
                <strong> Chlorobutane</strong> into the pipette.
            </>
            }
        />
        )}

        {lessonStep === 65 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Release Pipette Filler</strong> to draw the liquid
            </>
            }
        />
        )}

      {isTouchDevice &&
          lessonStep === 65 &&
           (

            <MobileDialogBox
              button1Text="Release"
              onbtnClick={() => {
                setMobileSqueezePipette(false)
              }}
            />
      )}  



        {lessonStep === 66 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Exit Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 67 && (
        <DialogBox
            text={
            <>
                Place the <strong>Chlorobutane Bottle</strong> back
                on the table.
            </>
            }
        />
        )}

        {lessonStep === 68 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Test Tube</strong> labelled
                <strong> Chlorobutane</strong> with your
                <strong> Left Hand</strong>.
            </>
            }
        />
        )}

        {lessonStep === 69 && !isTouchDevice &&(
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 69 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Enter Pipette Mode</strong>.
              </>
            }
          />
        )}
      {isTouchDevice &&
          lessonStep === 69 &&
           (

            <MobileDialogBox
              button1Text="Pipette Mode"
              onbtnClick={() => {
                setIsPipetteMode(true)
              }}
            />
      )}   



        {lessonStep === 70  && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Scroll Downwards</strong> to add a drop of
                <strong> Chlorobutane</strong> to the test tube.
            </>
            }
        />
        )}

        {lessonStep === 70 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Squeeze the pipette filler</strong> to add 4 Drops
              </>
            }
          />
        )}
      {isTouchDevice &&
          lessonStep === 70 &&
           (

            <MobileDialogBox
              button1Text="Squeeze"
              onbtnClick={() => {
                setMobileSqueezePipette(true)
              }}
            />
      )}    


        {lessonStep === 71 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Exit Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 72 && (
        <DialogBox
            text={
            <>
                Place the <strong>Chlorobutane Test Tube</strong> back
                on the table.
            </>
            }
        />
        )}

        {lessonStep === 73 && (
        <DialogBox
            text={
            <>
                Place the <strong>Pipette</strong> back on the table.
            </>
            }
        />
        )}
{/* 
        {selectedLesson === 10.3 &&
        lessonStep >= 74 && (
            <HydrolysisLesson03 />
        )} */}


        {/* {lessonStep === 74 && <DialogBox text={'Take Testube to left Hand'}/>}
        {lessonStep === 75 && <DialogBox text={'Select Testube again and Place Bung'}/>}
        {lessonStep === 76 && <DialogBox text={'Take Testube to Right Hand'}/>}
        {lessonStep === 77 && <DialogBox text={'Click tetsube again and select Place Bung'}/>}
        {lessonStep === 78 && <DialogBox text={'Keep Testube Left Back On Table'}/>}
        {lessonStep === 79 && <DialogBox text={'Now Take the Chlorobutane  Testube to Left Hand'}/>}
        {lessonStep === 80 && <DialogBox text={'Select testube and clikc Place Bung'}/>}
        {lessonStep === 81 && <DialogBox text={'Keep Chlorobutane Testube in Table'}/>}

        {lessonStep >=82 && lessonStep<89 && <SulfamicGuidelines guidelineData={guidelineData[5]}/>}


        {lessonStep === 82 && <DialogBox text={'Click Normal BEaker and select LEft Hand Option'}/>}
        {lessonStep === 83 && <DialogBox text={'Select The HEld Testube and select Place In BEaker1'}/>}
        {lessonStep === 84 && <DialogBox text={'Now take Iodobutane Testube to Hand'}/>}
        {lessonStep === 85 && <DialogBox text={'Select The HEld Testube and select Place In BEaker1'}/>}
        {lessonStep === 86 && <DialogBox text={'Now Take the Chlorobutane Testube to right Hand'}/>}
        {lessonStep === 87 && <DialogBox text={'Select The HEld Testube and select Place In BEaker'}/>}
        {lessonStep === 88 && <DialogBox text={'Keep Beaker In Table'}/>}

        {lessonStep >=89 && lessonStep<100 && <SulfamicGuidelines guidelineData={guidelineData[6]}/>}

        {lessonStep === 89 && <DialogBox text={'Now Take Testube To left hand'}/>}
        {lessonStep === 90 && <DialogBox text={'Click Add Lqiuid '}/>}
        {lessonStep === 91 && <DialogBox text={'Silver Nitrate Add 5cm3 '}/>}
        {lessonStep === 92 && <DialogBox text={'Now Take Second TEstube to RIght Hand'}/>}
        {lessonStep === 93 && <DialogBox text={'Click Add Lqiuid '}/>}
        {lessonStep === 94 && <DialogBox text={'Silver Nitrate Add 5cm3 '}/>}
        {lessonStep === 95 && <DialogBox text={'Keep RIght HAnd Testube Back '}/>}
        {lessonStep === 96 && <DialogBox text={'Clck Third Testube and Get it to Right Hand'}/>}
        {lessonStep === 97 && <DialogBox text={'Click Add Lqiuid'}/>}
        {lessonStep === 98 && <DialogBox text={'Silver Nitrate Add 5cm3'}/>}
        {lessonStep === 99 && <DialogBox text={'Keep LEft Hand TEstube IN Table'}/>}

        {lessonStep >=100 && lessonStep<110 && <SulfamicGuidelines guidelineData={guidelineData[7]}/>}


        {lessonStep === 100 && <DialogBox text={'Now Take BEaker to LEft Hand AGin1'}/>}
        {lessonStep === 101 && <DialogBox text={'Select The HEld Testube and select Place In BEaker'}/>}
        {lessonStep === 102 && <DialogBox text={'Select Next testube 01'}/>}
        {lessonStep === 103 && <DialogBox text={'Place In Beaker'}/>}
        {lessonStep === 104 && <DialogBox text={'Now Take Last remaining testube'}/>}
        {lessonStep === 105 && <DialogBox text={'Place In Beaker'}/>}
        {lessonStep === 106 && <DialogBox text={'Keep BEaker Back In Table'}/>}
        {lessonStep === 107 && <DialogBox text={'Now Click The Bekaer And TAake Iodubutane and SilverNotrate TEstube (Remove Tubes from Water Bath) '}/>}
        {lessonStep === 108 && <DialogBox text={'Now Click Tetsube with Iodobutane adn remvoe bung'}/>}
        {lessonStep === 109 && <DialogBox text={'Click P for Pouring Mode'}/>}
        {lessonStep === 110 && <DialogBox text={'Scroll Down To Pour'}/>}
        {lessonStep === 111 && <DialogBox text={'you can see cliudinnes with precipaitate occuring and Keep Observing'}/>}
        {lessonStep === 112 && <DialogBox text={'Press P to exit Pouring Mode'}/>}
        {lessonStep === 113 && <DialogBox text={'Keep Left Testtube back In Table'}/>}
        {lessonStep === 114 && <DialogBox text={'Keep Right Testtube back In Table'}/>}
        {lessonStep === 115 && <DialogBox text={'Now Click The Beaker And TAake Bromobutane and SilverNitrate Testube (Remove Tubes from Water Bath)'}/>}
        {lessonStep === 116 && <DialogBox text={'Select Held Testtube and Remove Bung'}/>}
        {lessonStep === 117 && <DialogBox text={'Press P for Pouring Mode'}/>}
        {lessonStep === 118 && <DialogBox text={'Scroll Down To Pour'}/>}
        {lessonStep === 119 && <DialogBox text={'you can see cliudinnes with precipaitate occuring and Keep Observing'}/>}
        {lessonStep === 120 && <DialogBox text={'Press P to exit Pouring Mode'}/>}
        {lessonStep === 121 && <DialogBox text={'Keep Left Testtube back In Table'}/>}
        {lessonStep === 122 && <DialogBox text={'Keep Right Testtube back In Table'}/>}
        {lessonStep === 123 && <DialogBox text={'123'}/>} */}

<ExperimentTaskSidebar
  title="Hydrolysis of Halogenoalkanes"
  tasks={[
    // =============================================
    // LESSON 10 — PREPARATION AND ETHANOL
    // =============================================

    {
      id: 1,
      text: "Prepare the warm water bath",
      selectedLesson: 10,
      startStep: 3,
      completedStep: 10,
      completedInLessons: [10.2, 10.3, 10.4, 10.5],
    },



    {
      id: 3,
      text: "Add ethanol to the iodobutane test tube",
      selectedLesson: 10,
      startStep: 19,
      completedStep: 26,
      completedInLessons: [10.2, 10.3, 10.4, 10.5],
    },

    {
      id: 4,
      text: "Add ethanol to the bromobutane test tube",
      selectedLesson: 10,
      startStep: 26,
      completedStep: 33,
      completedInLessons: [10.2, 10.3, 10.4, 10.5],
    },

    {
      id: 5,
      text: "Add ethanol to the chlorobutane test tube",
      selectedLesson: 10,
      startStep: 33,
      completedStep: 41,
      completedInLessons: [10.2, 10.3, 10.4, 10.5],
    },

    // =============================================
    // LESSON 10.2 — ADD HALOGENOALKANES
    // =============================================

    {
      id: 6,
      text: "Transfer iodobutane using the pipette",
      selectedLesson: 10.2,
      startStep: 41,
      completedStep: 53,
      completedInLessons: [10.3, 10.4, 10.5],
    },

    {
      id: 7,
      text: "Transfer bromobutane using the pipette",
      selectedLesson: 10.2,
      startStep: 53,
      completedStep: 63,
      completedInLessons: [10.3, 10.4, 10.5],
    },

    {
      id: 8,
      text: "Transfer chlorobutane using the pipette",
      selectedLesson: 10.2,
      startStep: 63,
      completedStep: 74,
      completedInLessons: [10.3, 10.4, 10.5],
    },

    // =============================================
    // LESSON 10.3 — PREPARE TEST TUBES
    // =============================================

    {
      id: 9,
      text: "Place bungs on all three test tubes",
      selectedLesson: 10.3,
      startStep: 74,
      completedStep: 77,
      completedInLessons: [10.4, 10.5],
    },

    {
      id: 10,
      text: "Place the test tubes in the water bath",
      selectedLesson: 10.3,
      startStep: 77,
      completedStep: 80,
      completedInLessons: [10.4, 10.5],
    },

    // =============================================
    // LESSON 10.4 — PREPARE SILVER NITRATE
    // =============================================

    {
      id: 11,
      text: "Prepare three silver nitrate test tubes",
      selectedLesson: 10.4,
      startStep: 80,
      completedStep: 96,
      completedInLessons: [10.5],
    },

    // =============================================
    // LESSON 10.5 — HEATING AND REACTIONS
    // =============================================

    {
      id: 12,
      text: "Warm the reactant solutions in the water bath",
      selectedLesson: 10.5,
      startStep: 96,
      completedStep: 99,
    },

    {
      id: 13,
      text: "React iodobutane with silver nitrate and observe",
      selectedLesson: 10.5,
      startStep: 99,
      completedStep: 106,
    },

    {
      id: 14,
      text: "React bromobutane with silver nitrate and observe",
      selectedLesson: 10.5,
      startStep: 106,
      completedStep: 113,
    },

    {
      id: 15,
      text: "React chlorobutane with silver nitrate and observe",
      selectedLesson: 10.5,
      startStep: 113,
      completedStep: 120,
    },
  ]}
/>

        {/* {lessonStep >=114 && <HessGuidelines guidelineData={guidelineData[8]}/>} */}



        </>
    )
}

export default HydrolysisLesson02