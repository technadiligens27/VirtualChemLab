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

const HydrolysisLesson05 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,setIsModelCentre,
    setFillPipette,setIsReactionTimerRunning,setPipetteDroplet,setIsPlaceModelInBeaker,showEnthalyResultOne,setShowEnthalyResultOne} =
     useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep
} = useContext(MainGuidelineContext);

  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef,
testube04Ref,testube05Ref,testube06Ref} = useContext(ModelContext)

    useEffect(()=>{
      if(lessonStep==98){
        setIsReactionTimerRunning(true)
      }
      if(lessonStep==99){
        setIsModelCentre(true)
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

    useEffect(()=>{
        setIsPlaceModelInBeaker(true);
        if(selectedLesson!==10.5){
           return
        }
        setLessonStep(96)
    },[])

    useEffect(() => {

    const model = testube01Ref?.current
    if (!model) return
    model.traverse((child) => {

    const childName =child.name?.toLowerCase() || ""

    if (childName.includes("bung")) {
        child.visible = lessonStep !== 102
        child.updateMatrixWorld(true)
        }
    })

    }, [lessonStep])
    useEffect(() => {

    const model = testube02Ref?.current
    if (!model) return
    model.traverse((child) => {

    const childName =child.name?.toLowerCase() || ""

    if (childName.includes("bung")) {
        child.visible = lessonStep !== 109
        child.updateMatrixWorld(true)
        }
    })

    }, [lessonStep])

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
            {
              ref: testube04Ref,
              scaleY: 35,
            },
            {
              ref: testube05Ref,
              scaleY: 35,
            },
            {
              ref: testube06Ref,
              scaleY: 35,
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

            child.material.transparent = true
            child.material.opacity = 0.35
            child.material.needsUpdate = true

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
      if (childName.includes("bung")) {
        child.visible = true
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
    testube04Ref,
    testube05Ref,
    testube06Ref,
  ]

  testubeRefs.forEach((ref) => {

    const model = ref?.current

    if (!model) return

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (childName.includes("bubble")) {

        child.visible = false

      }

    })

  })

}, [])
    return(
        <>

        {lessonStep >=96 && <SulfamicGuidelines guidelineData={guidelineData[8]}/>}

        {lessonStep === 96 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Beaker</strong> again with your
                <strong> Left Hand</strong>.
            </>
            }
        />
        )}

        {lessonStep === 97 && (
            <DialogBox
                text={
                <>
                    Click the <strong>Held Beaker</strong> and select
                    <strong> Insert Tubes In Beaker</strong>.
                </>
                }
            />
        )}

        {lessonStep === 98 && (
            <DialogBox
                text={
                <>
                    Allow The <strong>Test Tubes</strong> To <strong>Heat</strong>
                </>
                }
            />
        )}

        {lessonStep === 99 && (
            <DialogBox
                text={
                <>
                   Click The<strong> Glass Beaker </strong>and Take The <strong>Iodobutane Test Tube</strong>
                </>
                }
            />
        )}


        {lessonStep === 100 && (
            <DialogBox
                text={
                <>
                   Now  Click The <strong> Glass Beaker </strong>and Take a <strong>Silver Nitrate Test Tube</strong>
                </>
                }
            />
        )}
        {lessonStep === 101 && (
            <DialogBox
            text={
            <>
                Press <strong>P</strong> to enter
                <strong> Pouring Mode</strong>.
            </>
            }
            />
        )}

        {lessonStep === 102 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Down</strong> to pour the
                <strong>Silver Nitrate</strong> into the
                <strong> Iodobutane Solution </strong>.
            </>
            }
        />
        )}

        {lessonStep === 103 && (
        <DialogBox
            text={
            <>
                <strong>Observe</strong>
            </>
            }
        />
        )}

        {lessonStep === 104 && (
        <DialogBox
            text={
            <>
                Keep The <strong>Iodobutane Test Tube</strong> back
                on the <strong>Table</strong>.
            </>
            }
        />
        )}


        {lessonStep === 106 && (
        <DialogBox
                text={
                <>
                 Now Click The<strong> Glass Beaker </strong>and Take The <strong>Bromobutane Test Tube</strong>
                </>
                }
        />
        )}

        {lessonStep === 107 && (
        <DialogBox
            text={
            <>
             Click Again The<strong> Glass Beaker </strong>and Now Take a<strong> Second Silver Nitrate Test Tube</strong>

            </>
            }
        />
        )}

        {lessonStep === 108 && (
        <DialogBox
            text={
            <>
                Press <strong>P</strong> to enter
                <strong> Pouring Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 109 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Down</strong> to pour the
                <strong> Silver Nitrate</strong> into the
                <strong> Bromobutane Solution</strong>.
            </>
            }
        />
        )}

        {lessonStep === 110 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Down</strong> to pour the
                <strong> Iodobutane Solution</strong> into the
                <strong> Silver Nitrate Solution</strong>.
            </>
            }
        />
        )}

        {lessonStep === 111 && (
        <DialogBox
            text={
            <>
                Observe the solution becoming <strong>Cloudy</strong>
                as a <strong>Precipitate</strong> forms.
            </>
            }
        />
        )}

        {lessonStep === 112 && (
        <DialogBox
            text={
            <>
                Press <strong>P</strong> to exit
                <strong> Pouring Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 113 && (
        <DialogBox
            text={
            <>
                Place the <strong>Test Tube</strong> held in your
                <strong> Left Hand</strong> back on the table.
            </>
            }
        />
        )}

        {lessonStep === 114 && (
        <DialogBox
            text={
            <>
                Place the <strong>Test Tube</strong> held in your
                <strong> Right Hand</strong> back on the table.
            </>
            }
        />
        )}

        {lessonStep === 115 && (
        <DialogBox
            text={
            <>
                Click the <strong>Beaker</strong> and remove the
                <strong> Bromobutane</strong> and
                <strong> Silver Nitrate Test Tubes</strong> from the
                water bath.
            </>
            }
        />
        )}

        {lessonStep === 116 && (
        <DialogBox
            text={
            <>
                Click the <strong>Bromobutane Test Tube</strong> and
                select <strong>Remove Bung</strong>.
            </>
            }
        />
        )}

        {lessonStep === 117 && (
        <DialogBox
            text={
            <>
                Press <strong>P</strong> to enter
                <strong> Pouring Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 118 && (
        <DialogBox
            text={
            <>
                <strong>Scroll Down</strong> to pour the
                <strong> Bromobutane Solution</strong> into the
                <strong> Silver Nitrate Solution</strong>.
            </>
            }
        />
        )}

        {lessonStep === 119 && (
        <DialogBox
            text={
            <>
                Observe the solution becoming <strong>Cloudy</strong>
                as a <strong>Precipitate</strong> forms.
            </>
            }
        />
        )}

        {lessonStep === 120 && (
        <DialogBox
            text={
            <>
                Press <strong>P</strong> to exit
                <strong> Pouring Mode</strong>.
            </>
            }
        />
        )}

        {lessonStep === 121 && (
        <DialogBox
            text={
            <>
                Place the <strong>Test Tube</strong> held in your
                <strong> Left Hand</strong> back on the table.
            </>
            }
        />
        )}

        {lessonStep === 122 && (
        <DialogBox
            text={
            <>
                Place the <strong>Test Tube</strong> held in your
                <strong> Right Hand</strong> back on the table.
            </>
            }
        />
        )}

        {lessonStep === 123 && (
        <DialogBox
            text={
            <>
                Click the <strong>Beaker</strong> and remove the
                <strong> Chlorobutane</strong> and
                <strong> Silver Nitrate Test Tubes</strong> from the
                water bath.
            </>
            }
        />
        )}


        </>
    )
}

export default HydrolysisLesson05