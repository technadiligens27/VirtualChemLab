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

const HydrolysisLesson02 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,
setPipetteDroplet,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef} = useContext(ModelContext)


    useEffect(() => {

    if (!chlorobutanebottleCapRef.current) return

    chlorobutanebottleCapRef.current.visible = lessonStep !== 65

    }, [lessonStep])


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
            {
            ref: testube01Ref,
            scaleY: 15,
            },
            {
            ref: testube02Ref,
            scaleY: 39,
            },
            {
            ref: testube03Ref,
            scaleY: 68.5576,
            },
        ]

        testubeConfigs.forEach(({ ref, scaleY }) => {
            const model = ref?.current

            if (!model) return

            model.traverse((child) => {
            const childName =
                child.name?.toLowerCase() || ""

            if (
                child.isMesh &&
                childName.includes("liquid")
            ) {
                child.visible = true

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

    useEffect(()=>{
        if(lessonStep==45){
            iodobutanebottleCapRef.current.visible=false
        }
        if(lessonStep==55){
            bromobutanebottleCapRef.current.visible=false
        }
    },[lessonStep])

    useEffect(()=>{
        if(lessonStep==47){
            setIsPipetteMode(false)
            iodobutanebottleCapRef.current.visible=true
        }
       if([52,57,62].includes(lessonStep)){
            setIsPipetteMode(false);
            bromobutanebottleCapRef.current.visible=false
        }
        if(lessonStep==67 || lessonStep==72){
            setIsPipetteMode(false)
        }


    },[lessonStep])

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

        {lessonStep === 43 && (
          <DialogBox
            text={
              <>
                <strong>Scroll Down</strong> to squeeze the{" "}
                <strong>Pipette</strong>.
              </>
            }
          />
        )}

        {lessonStep === 44 && (
          <DialogBox
            text={
              <>
              Click <strong>Held Pipette </strong> And Select
                <strong> Pipette Mode</strong>.
              </>
            }
          />
        )}

        {lessonStep === 45 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Upwards</strong> to draw the liquid
                into the <strong>Pipette</strong>.
            </>
            }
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

        {lessonStep === 49 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 50 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Downwards</strong> to add <strong>4 Drops</strong> of
                <strong> Iodobutane</strong> to the test tube.
            </>
            }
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

        {lessonStep === 54 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 55 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Upwards</strong> to draw
                <strong> Bromobutane</strong> into the pipette.
            </>
            }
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

        {lessonStep === 59 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 60 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Downwards</strong> to add a drop of
                <strong> Bromobutane</strong> to the test tube.
            </>
            }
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

        {lessonStep === 64 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 65 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Upwards</strong> to draw
                <strong> Chlorobutane</strong> into the pipette.
            </>
            }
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

        {lessonStep === 69 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Pipette</strong> and select
                <strong> Pipette Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 70 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Downwards</strong> to add a drop of
                <strong> Chlorobutane</strong> to the test tube.
            </>
            }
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

        {lessonStep >=74 && lessonStep <82 && <SulfamicGuidelines guidelineData={guidelineData[4]}/>}


        {lessonStep === 74 && <DialogBox text={'Take Testube to left Hand'}/>}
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
        {lessonStep === 123 && <DialogBox text={'123'}/>}



        {/* {lessonStep >=114 && <HessGuidelines guidelineData={guidelineData[8]}/>} */}



        </>
    )
}

export default HydrolysisLesson02