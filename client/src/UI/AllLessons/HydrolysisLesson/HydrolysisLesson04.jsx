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
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";

const HydrolysisLesson04 = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,
setPipetteDroplet,setIsPlaceModelInBeaker,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef} = useContext(ModelContext)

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

    useEffect(()=>{
        setIsPlaceModelInBeaker(true)

        if(selectedLesson!==10.4){
            return
        }

        setLessonStep(80)
    },[])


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

            // Reset liquid colour and opacity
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

  const testubeRefs = [
    testube01Ref,
    testube02Ref,
    testube03Ref,
  ]

  testubeRefs.forEach((ref) => {

    const model = ref?.current

    if (!model) return

    model.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (childName.includes("bung")) {

        child.visible = true

        child.updateMatrixWorld(true)

      }

    })

  })

}, [])

    return(
        <>
        {lessonStep >=80 && lessonStep<89 && <SulfamicGuidelines guidelineData={guidelineData[6]}/>}

 
        {lessonStep === 80 && (
        <DialogBox
            text={
            <>
                Pick Up the<strong>  Measuring Cylinder  </strong> to the <strong>Right Hand</strong>.
            </>
            }
        />
        )}
 
        {lessonStep === 80.1 && (
        <DialogBox
            text={
            <>
               Click<strong> Held Measuring Cylinder  </strong>And Select <strong>Add Liquid</strong>.
            </>
            }
        />
        )}


        {lessonStep === 80.2 && (
        <DialogBox
            text={
            <>
            <strong>Add Silver Nitrate  5cm3</strong> 

            </>
            }
        />
        )}

        {lessonStep === 81 && (
        <DialogBox
            text={
            <>
            <strong>Pick Up</strong> Another <strong>Test Tube</strong> 

            </>
            }
        />
        )}

        {lessonStep === 82 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Press P</strong> to Enter 
                <strong> Pour Mode</strong> 
            </>
            }
        />
        )}

        {lessonStep === 82 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Enter Pour Mode</strong> 
            </>
            }
        />
        )}


        {isTouchDevice &&
          lessonStep === 82 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(83)
              }}
            />
      )}





        

        {lessonStep === 83 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Pour From Measuring Cylinder</strong>
            </>
            }
        />
        )}

        {lessonStep === 83 && !isTouchDevice &&(
        <DialogBox
            text={
            <>
                <strong>Scroll Down</strong> to Pour
                <strong> Silver Nitrate </strong> into the <strong>Test Tube</strong>
            </>
            }
        />
        )}


        {/* {lessonStep === 84 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Iodobutane Test Tube</strong> with
                your <strong>Right Hand</strong>.
            </>
            }
        />
        )} */}

        {lessonStep === 85 && (
        <DialogBox
            text={
            <>
            <strong>Pick Up</strong> Another <strong>Test Tube</strong> 

            </>
            }
        />
        )}

        {lessonStep === 86 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Measuring Cylinder</strong> and
                Add <strong>5cm3 of Silver Nitrate</strong>.
            </>
            }
        />
        )}

        {lessonStep === 87 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Press P</strong> to Enter 
                <strong> Pour Mode</strong> 
            </>
            }
        />
        )}

        {lessonStep === 87 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Enter Pour Mode</strong> 
            </>
            }
        />
        )}


        {isTouchDevice &&
          lessonStep === 87 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(88)
              }}
            />
      )}


        {lessonStep === 88  && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Scroll Down</strong> to Pour
                <strong> Silver Nitrate </strong> into the <strong>Test Tube</strong>
            </>
            }
        />
        )}

        {lessonStep === 88 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Pour From Measuring Cylinder</strong>
            </>
            }
        />
        )}
        {lessonStep >=89 && lessonStep<100 && <SulfamicGuidelines guidelineData={guidelineData[6]}/>}

        {/* {lessonStep === 89 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Last Test Tube</strong>
            </>
            }
        />
        )} */}

        {lessonStep === 90 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Last Test Tube</strong>
            </>
            }
        />
        )}

        {lessonStep === 91 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Measuring Cylinder</strong> and
                Add <strong>5cm3 of Silver Nitrate</strong>.
            </>
            }
        />
        )}



        {lessonStep === 92 && !isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Press P</strong> to Enter 
                <strong> Pour Mode</strong> 
            </>
            }
        />
        )}

        {lessonStep === 92 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Enter Pour Mode</strong> 
            </>
            }
        />
        )}
        {isTouchDevice &&
          lessonStep === 92 &&
           (

            <MobileDialogBox
              button1Text="Pour Mode"
              onbtnClick={() => {
                setLessonStep(93)
              }}
            />
      )}

        {lessonStep === 93 && !isTouchDevice && (
        <DialogBox
           text={
            <>
                <strong>Scroll Down</strong> to Pour
                <strong> Silver Nitrate </strong> into the <strong>Test Tube</strong>
            </>
            }
        />
        )}
        {lessonStep === 93 && isTouchDevice && (
        <DialogBox
            text={
            <>
                <strong>Pour From Measuring Cylinder</strong>
            </>
            }
        />
        )}
        {lessonStep === 94 && (
        <DialogBox
            text={
            <>
                Add <strong>5 cm³ of Silver Nitrate</strong> to the test tube.
            </>
            }
        />
        )}

        {lessonStep === 95 && (
        <DialogBox
            text={
            <>
                Place the <strong>Held Measuring Cylinder</strong> back on the
                <strong> Table</strong> 
            </>
            }
        />
        )}


{/* 
        {lessonStep === 96 && (
        <DialogBox
            text={
            <>
                Pick up the <strong>Third Test Tube</strong> with your
                <strong> Right Hand</strong>.
            </>
            }
        />
        )}

        {lessonStep === 97 && (
        <DialogBox
            text={
            <>
                Click the <strong>Held Test Tube</strong> and select
                <strong> Add Liquid</strong>.
            </>
            }
        />
        )}

        {lessonStep === 98 && (
        <DialogBox
            text={
            <>
                Add <strong>5 cm³ of Silver Nitrate</strong> to the test tube.
            </>
            }
        />
        )}

        {lessonStep === 99 && (
        <DialogBox
            text={
            <>
                Place the <strong>Test Tube</strong> held in your
                <strong> Left Hand</strong> back on the table.
            </>
            }
        />
        )} */}

        {/* {lessonStep >=100 && lessonStep<110 && <SulfamicGuidelines guidelineData={guidelineData[7]}/>} */}


        {/* {lessonStep === 100 && <DialogBox text={'Now Take BEaker to LEft Hand AGin1'}/>}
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

 */}

        {/* {lessonStep >=114 && <HessGuidelines guidelineData={guidelineData[8]}/>} */}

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

        </>
    )
}

export default HydrolysisLesson04