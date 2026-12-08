import { useContext, useEffect, } from "react"
import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx"
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";
import {guidelineData} from "../../Data/SulfamicNaOHTitrationData/SulfamicNaOHTitrationData.jsx"
import SulfamicTitrationLiveDataPanel from "./SulfamicTitrationLiveDataPanel/SulfamicTitrationLiveDataPanel.jsx"
import TitreValueRecorded from "../../../Experience/Interactions/TitreValueRecorded/TitreValueRecorded.jsx"
import SulfamicAcidResult from "../../SulfamicAcidResult/SulfamicAcidResult.jsx";
import QuestionCard from "../../QuestionCard/QuestionCard.jsx"
import {useResetLesson} from "../../../UI/ResetLessonButton/ResetLessonButton.jsx"
import SulfamicSummary from "../../Summary/SulfamicSummary/SulfamicSummary.jsx"
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx"
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx"


const SulfamicAcidNaOHTitration03 = () => {

  const resetLesson = useResetLesson();

  const {
    setSelectedRightHand,
    setSelectedLeftHand,
    selectedLeftHand,setIsClampInCenter,setIsVolumetricPipetteMode,
    selectedRightHand,setShowQuestionCardNo,showQuestionCardNo,setIsFunnelMode,
    setIsPhenopthalinePourMode,isTouchDevice,setMobileSqueezePipette,setMobilePhenopthalinePour,setMobileStartTitration
  } = useContext(InteractionContext)

  const {
    lessonStep,
    selectedLesson,
    setSafetyStep,
    setLessonStep,
    showSummary,setShowSummary,setShowResult,showResult
  } = useContext(MainGuidelineContext)

  const {
    gogglesRef,
    gloverightRef,
    gloveleftRef,
    normalBeakerRef,
    volumetricRef,
    volumetricBung,
    digitalBalanceRef,
    naohBottleRef,waterBottleRef
  } = useContext(ModelContext)

  useEffect(()=>{
    if(lessonStep==104){
      setShowResult(true)
    }
  },[lessonStep])

  useEffect(()=>{
    digitalBalanceRef.current.visible=false

    if(waterBottleRef.current){
      waterBottleRef.current.visible = false
    }

    if(naohBottleRef.current){
      naohBottleRef.current.visible = true
    }
  },[digitalBalanceRef,naohBottleRef,waterBottleRef])

  // =========================================================
  // INITIALIZE PART 2
  // =========================================================

  useEffect(() => {

    if (selectedLesson !== 12.2) return

    if (
      !normalBeakerRef?.current ||
      !volumetricRef?.current ||
      !volumetricBung?.current
    ) return

    // =======================================================
    // SAFETY STATE
    // =======================================================

    setSafetyStep(4)

    setLessonStep(50)

    if (gogglesRef?.current) {
      gogglesRef.current.visible = false
    }

    if (gloverightRef?.current) {
      gloverightRef.current.visible = false
    }

    if (gloveleftRef?.current) {
      gloveleftRef.current.visible = false
    }

    if(volumetricBung?.current){
      volumetricBung.current.visible = true
    }

    // =======================================================
    // NORMAL BEAKER -> LEFT HAND
    // =======================================================
    if (
      selectedLeftHand?.name !== "main-normal-beaker"
    ) {
      setSelectedLeftHand({
        hand: "left",

        name: "main-normal-beaker",

        ref: normalBeakerRef,

        originalParent:
          normalBeakerRef.current.parent,

        originalPosition:
          normalBeakerRef.current.position.clone(),

        originalRotation:
          normalBeakerRef.current.rotation.clone(),
      })
    }
    // =======================================================
    // RIGHT HAND EMPTY
    // =======================================================

    if (
      selectedRightHand?.name !== "volumetric-flask"
    ) {

      setSelectedRightHand({
        hand: "right",

        name: "volumetric-flask",

        ref: volumetricRef,

        originalParent:
          volumetricRef.current.parent,

        originalPosition:
          volumetricRef.current.position.clone(),

        originalRotation:
          volumetricRef.current.rotation.clone(),
      })
    }

    console.log(
      "Sulfamic Acid Na.currentOH Titration Part 3 initialized"
    )

  }, [
    selectedLesson,
    setSafetyStep,
    setSelectedLeftHand,
    setSelectedRightHand,
    gloveleftRef,
    gloverightRef,
    gogglesRef,
    volumetricBung,
    normalBeakerRef,
    volumetricRef
  ])


  useEffect(() => {

    if (selectedLesson !== 12.2) return

    if (!volumetricRef?.current) return

    volumetricRef.current.traverse((child) => {

      const childName =
        child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes("liquid")
      ) {

        child.visible = true

        child.scale.y = 1

        if (child.material) {

          child.material =
            child.material.clone()

          child.material.transparent = true

          child.material.opacity = 0.6
        }
      }
    })

  }, [
    selectedLesson,
    volumetricRef,
  ])



  useEffect(()=>{
    if([71,76,95,100].includes(lessonStep)){
      setIsVolumetricPipetteMode(false)
      // setLessonStep(72)
    }
    if(lessonStep==80){
      setIsPhenopthalinePourMode(false)
      setLessonStep(81)
    }
    if(lessonStep==100.5){
      setIsPhenopthalinePourMode(false)
      
    }

    if([83,102].includes(lessonStep)){
      setIsClampInCenter(true)
    }

    if(lessonStep===90){
      setMobileSqueezePipette(false)
    }

  },[selectedLesson,lessonStep])

  
  // =========================================================
  // GUIDELINES
  // =========================================================

  return (
    <>


<ExperimentTaskSidebar
  title="Sulfamic Acid–NaOH Titration"

  tasks={[
    // =========================================
    // PART 1 — SELECTED LESSON 12
    // =========================================

    {
      id: 1,
      text: "Weigh the empty test tube",
      selectedLesson: 12,
      startStep: 3,
      completedStep: 7,
      completedInLessons: [12.1, 12.2],
    },
    {
      id: 2,
      text: "Add and weigh the sulfamic acid",
      selectedLesson: 12,
      startStep: 7,
      completedStep: 15,
      completedInLessons: [12.1, 12.2],
    },
    {
      id: 3,
      text: "Transfer sulfamic acid into the beaker containing water",
      selectedLesson: 12,
      startStep: 15,
      completedStep: 22,
      completedInLessons: [12.1, 12.2],
    },

    // =========================================
    // PART 2 — SELECTED LESSON 12.1
    // =========================================

    {
      id: 4,
      text: "Stir and dissolve the sulfamic acid",
      selectedLesson: 12.1,
      startStep: 22,
      completedStep: 26,
      completedInLessons: [12.2],
    },
    {
      id: 5,
      text: "Transfer the solution into the volumetric flask",
      selectedLesson: 12.1,
      startStep: 26,
      completedStep: 30,
      completedInLessons: [12.2],
    },
    {
      id: 6,
      text: "Rinse the beaker and transfer the washings",
      selectedLesson: 12.1,
      startStep: 30,
      completedStep: 42,
      completedInLessons: [12.2],
    },
    {
      id: 7,
      text: "Fill the volumetric flask to the 250 cm³ mark",
      selectedLesson: 12.1,
      startStep: 42,
      completedStep: 43,
      completedInLessons: [12.2],
    },
    {
      id: 8,
      text: "Place the bung and mix the standard solution",
      selectedLesson: 12.1,
      startStep: 43,
      completedStep: 49.5,
      completedInLessons: [12.2],
    },

    // =========================================
    // PART 3 — SELECTED LESSON 12.2
    // =========================================

    {
      id: 9,
      text: "Fill and clamp the burette",
      selectedLesson: 12.2,
      startStep: 50,
      completedStep: 63,
    },
    {
      id: 10,
      text: "Measure the sodium hydroxide solution using the pipette",
      selectedLesson: 12.2,
      startStep: 63,
      completedStep: 72,
    },
    {
      id: 11,
      text: "Transfer sodium hydroxide into the conical flask",
      selectedLesson: 12.2,
      startStep: 72,
      completedStep: 77,
    },
    {
      id: 12,
      text: "Add methyl orange indicator",
      selectedLesson: 12.2,
      startStep: 77,
      completedStep: 82,
    },
    {
      id: 13,
      text: "Perform the first titration",
      selectedLesson: 12.2,
      startStep: 82,
      completedStep: 86,
    },
    {
      id: 14,
      text: "Clean the apparatus and prepare for the second titration",
      selectedLesson: 12.2,
      startStep: 86,
      completedStep: 101,
    },
    {
      id: 15,
      text: "Perform the second titration",
      selectedLesson: 12.2,
      startStep: 101,
      completedStep: 104,
    },
  ]}
/>

      {lessonStep === 50 && (
        <DialogBox
          text={
            <>
              Click the <strong>Held Beaker</strong>, then select{" "}
              <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}

      {lessonStep === 51 && (
        <DialogBox
          text={
            <>
              Click the <strong>volumetric flask</strong>, then select{" "}
              <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}

      {
        lessonStep === 52 && lessonStep<59 &&
        (
          <SulfamicGuidelines
            guidelineData={
              guidelineData[8]
            }
          />
        )
      }

     {lessonStep === 52 && (
      <DialogBox
        text={
          <>
            Click the <strong>Burette</strong>, then select{" "}
            <strong>Left Hand</strong>.
          </>
        }
      />
      )}

      {lessonStep === 53 && (
        <DialogBox
          text={
            <>
              Click the <strong>Funnel</strong>, then select{" "}
              <strong>Right Hand</strong>.
            </>
          }
        />
      )}

      {lessonStep === 54  && (
        <DialogBox
          text={
            <>
              Click the <strong>Funnel</strong>, then select{" "}
              <strong>Funnel Mode</strong>.
            </>
          }
        />
      )}



      {/* {isTouchDevice && lessonStep === 54 &&
        (
          <MobileDialogBox
            button1Text="Funnel Mode"
            onbtnClick={() => {             
             setIsFunnelMode(true);
             setLessonStep(55);
            }}
          />
      )}  */}



      {lessonStep === 55 && (
        <DialogBox
          text={
            <>
              Click the <strong>Volumetric Flask</strong>, then select{" "}
              <strong>Right Hand</strong>.
            </>
          }
        />
      )}

      {lessonStep === 56 && !isTouchDevice &&(
        <DialogBox
          text={
            <>
              Press <strong>P</strong> to enter{" "}
              <strong>Pouring Mode</strong>.
            </>
          }
        />
      )}


      {lessonStep === 56 && isTouchDevice && (
        <DialogBox
          text={
            <>
              Enter{" "}
              <strong>Pour Mode</strong>.
            </>
          }
        />
      )}


      {isTouchDevice && lessonStep === 56 &&
        (
          <MobileDialogBox
            button1Text="Pour Mode"
            onbtnClick={() => {             
             setLessonStep(57);
            }}
          />
      )} 



      {lessonStep === 57 && !isTouchDevice &&(
        <DialogBox
          text={
            <>
              <strong>Scroll down</strong> to pour the sulfamic acid solution into the burette.
            </>
          }
        />
      )}

      {lessonStep === 57 && isTouchDevice && (
        <DialogBox
          text={
            <>
             <strong>Pour </strong>the Sulfamic Acid solution into the burette.
            </>
          }
        />
      )}


      {lessonStep === 58 && (
        <DialogBox
          text={
            <>
              Press <strong>P</strong> to exit{" "}
              <strong>Pouring Mode</strong>.
            </>
          }
        />
      )}

      {
        lessonStep >=59 && lessonStep<59 &&
        (
          <SulfamicGuidelines
            guidelineData={
              guidelineData[8]
            }
          />
        )
      }

      {lessonStep === 59 && (
        <DialogBox
          text={
            <>
              Click the <strong>Held Volumetric Flask</strong>, then select{" "}
              <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}

      {lessonStep === 60  && (
        <DialogBox
          text={
            <>
              Click the <strong>Held Burette</strong>, then select{" "}
              <strong>Exit Funnel Mode</strong>.
            </>
          }
        />
      )}




      {lessonStep === 61 && (
        <DialogBox
          text={
            <>
              Click the <strong>Held Burette</strong> , then select{" "}
              <strong>Clamp Burette</strong>.
            </>
          }
        />
      )}
   

      {lessonStep === 62 && (
          <DialogBox
            text={
              <>
                Click the <strong>Funnel</strong>, then select{" "}
                <strong>Keep Back on Table</strong>.
              </>
            }
          />
        )}
      {
        lessonStep >=59 && lessonStep <72 &&
        (
          <SulfamicGuidelines
            guidelineData={
              guidelineData[9]
            }
          />
        )
      }

      {lessonStep === 63 && (
        <DialogBox
          text={
            <>
              Click the <strong>NaOH reagent bottle</strong>, then select{" "}
              <strong>Right Hand</strong>.
            </>
          }
        />
      )}

      {/* 
      {lessonStep==64 && (
        <DialogBox
          text={"Click Normale Beaker and select Add Liquid"}
        />
      )}

      {lessonStep==65 && (
        <DialogBox
          text={"NaOH -25cm3"}
        />
      )}
      */}

    {lessonStep === 66 && (
      <DialogBox
        text={
          <>
            Click the <strong>Volumetric Pipette</strong>, then select{" "}
            <strong>Left Hand</strong>.
          </>
        }
      />
    )}

    {lessonStep === 67 && !isTouchDevice &&(
      <DialogBox
        text={
          <>
            <strong>Scroll down</strong> to Squeeze pipette filler.
          </>
        }
      />
    )}

    {lessonStep === 67 && isTouchDevice && (
      <DialogBox
        text={
          <>
            <strong>Squeeze pipette filler</strong> 
          </>
        }
      />
    )}


      {isTouchDevice && lessonStep === 67 &&
        (
          <MobileDialogBox
            button1Text="Squeeze"
            onbtnClick={() => {             
             setMobileSqueezePipette(true);
            }}
          />
      )} 



    {lessonStep === 68 && !isTouchDevice &&(
      <DialogBox
        text={
          <>
            Click the <strong>Volumetric Pipette</strong>, then select{" "}
            <strong>Pipette Mode</strong>.
          </>
        }
      />
    )}


    {lessonStep === 68 && isTouchDevice && (
      <DialogBox
        text={
          <>
            Enter <strong>Pipette Mode</strong>.
          </>
        }
      />
    )}

      {isTouchDevice && lessonStep === 68 &&
        (
          <MobileDialogBox
            button1Text="Pipette Mode"
            onbtnClick={() => {             
             setIsVolumetricPipetteMode(true);
            }}
          />
      )} 


    {lessonStep === 69 && !isTouchDevice &&(
      <DialogBox
        text={
          <>
            <strong>Scroll up</strong> to draw the <strong>NaOH solution</strong> into the pipette.
          </>
        }
      />
    )}

    {lessonStep === 69 && isTouchDevice &&(
      <DialogBox
        text={
          <>
            <strong>Release Pipette Filler</strong> to draw the <strong>NaOH solution</strong>
          </>
        }
      />
    )}


      {isTouchDevice && lessonStep === 69 &&
        (
          <MobileDialogBox
            button1Text="Release"
            onbtnClick={() => {             
             setMobileSqueezePipette(false);
            }}
          />
      )} 



    {lessonStep === 70 && (
      <DialogBox
        text={
          <>
            Click the <strong>Volumetric Pipette</strong>, then select{" "}
            <strong>Exit Pipette Mode</strong>.
          </>
        }
      />
    )}

    {lessonStep === 71 && (
      <DialogBox
        text={
          <>
            Click the <strong>NaOH reagent bottle</strong>, then select{" "}
            <strong>Keep Back on Table</strong>.
          </>
        }
      />
    )}
      {
        lessonStep >= 72 && lessonStep <77 &&
        (
          <SulfamicGuidelines
            guidelineData={
              guidelineData[10]
            }
          />
        )
      }

      {lessonStep === 72 && (
        <DialogBox
          text={
            <>
              Click the <strong>Conical Flask</strong>, then select{" "}
              <strong>Right Hand</strong>.
            </>
          }
        />
      )}

      {lessonStep === 73 && !isTouchDevice &&(
        <DialogBox
          text={
            <>
              Click the <strong>Volumetric Pipette</strong>, then select{" "}
              <strong>Pipette Mode</strong>.
            </>
          }
        />
      )}
      {lessonStep === 73 && isTouchDevice &&(
        <DialogBox
          text={
            <>
              <strong>Enter Pipette Mode</strong>.
            </>
          }
        />
      )}

      {isTouchDevice && lessonStep === 73 &&
        (
          <MobileDialogBox
            button1Text="Pipette Mode"
            onbtnClick={() => {             
             setIsVolumetricPipetteMode(true);
            }}
          />
      )} 


    {lessonStep === 74 && !isTouchDevice && (
      <DialogBox
        text={
          <>
            <strong>Scroll down</strong> to release the <strong>NaOH solution</strong> into the <strong>Conical Flask</strong>
          </>
        }
      />
    )}



    {lessonStep === 74 && isTouchDevice && (
      <DialogBox
        text={
          <>
            <strong>Squeeze pipette filler</strong> 
          </>
        }
      />
    )}


      {isTouchDevice && lessonStep === 74 &&
        (
          <MobileDialogBox
            button1Text="Squeeze"
            onbtnClick={() => {             
             setMobileSqueezePipette(true);
            }}
          />
      )} 


{lessonStep === 75 && (
  <DialogBox
    text={
      <>
        Click the <strong>Volumetric Pipette</strong>, then select{" "}
        <strong>Exit Pipette Mode</strong>.
      </>
    }
  />
)}

{lessonStep === 76 && (
  <DialogBox
    text={
      <>
        Click the <strong>Volumetric Pipette</strong>, then select{" "}
        <strong>Keep Back on Table</strong>.
      </>
    }
  />
)}
      {
        lessonStep >= 77 && lessonStep < 82 &&
        (
          <SulfamicGuidelines
            guidelineData={
              guidelineData[11]
            }
          />
        )
      }

      {lessonStep === 77 && (
        <DialogBox
          text={
            <>
              Click the <strong>Methyl Orange Bottle</strong>, then select{" "}
              <strong>Left Hand</strong>.
            </>
          }
        />
      )}

      {lessonStep === 78 && !isTouchDevice && (
        <DialogBox
          text={
            <>
              Click the <strong>Dropper</strong>, then select{" "}
              <strong>Pour Mode</strong>
            </>
          }
        />
      )}

      {lessonStep === 78 && isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Enter Pour Mode</strong>
            </>
          }
        />
      )}


      {isTouchDevice && lessonStep === 78 &&
        (
          <MobileDialogBox
            button1Text="Pour Mode"
            onbtnClick={() => {             
             setIsPhenopthalinePourMode(true);
            }}
          />
      )} 



      {lessonStep === 79  && !isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Scroll Down </strong> to Squeeze the bottle so we can add <strong>Methyl Orange</strong>
            </>
          }
        />
      )}

      {lessonStep === 79 && isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Squeeze</strong> the bottle so we can add <strong>Methyl Orange</strong>
            </>
          }
        />
      )}

      {isTouchDevice && lessonStep === 79 &&
        (
          <MobileDialogBox
            button1Text="Squeeze"
            onbtnClick={() => {             
             setMobilePhenopthalinePour(true);
            }}
          />
      )} 

      {lessonStep === 80 && (
        <DialogBox
          text={
            <>
              Click the <strong>Dropper</strong>, then select{" "}
              <strong>Exit Pour Mode</strong>.
            </>
          }
        />
      )}

      {lessonStep === 81 && (
        <DialogBox
          text={
            <>
              Click the <strong>Methyl Orange</strong>, then select{" "}
              <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}


      {
        lessonStep >= 82 && lessonStep <86 &&
        (
          <SulfamicGuidelines
            guidelineData={
              guidelineData[12]
            }
          />
        )
      }



      {lessonStep === 82 && (
        <DialogBox
          text={
            <>
              Click the <strong>Clamp</strong>, then select{" "}
              <strong>Place In Centre</strong>.
            </>
          }
        />
      )}

      {lessonStep === 83 && (
        <DialogBox
          text={
            <>
              Click the <strong>Conical Flask</strong>, then select{" "}
              <strong>Place Near Clamp</strong>.
            </>
          }
        />
      )}

      {lessonStep === 84 && !isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Scroll Down Continously</strong> to add the <strong>Sulfamic acid solution</strong>
            </>
          }
        />
      )}

      {lessonStep === 84 && isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Pour & Swirl</strong> to add the <strong>Sulfamic acid solution</strong>
            </>
          }
        />
      )}


      {isTouchDevice && lessonStep === 84 &&
        (
          <MobileDialogBox
            button1Text="Pour & Swirl"
            onbtnClick={() => {             
             setMobileStartTitration(true);
            }}
          />
      )} 

      {/* {lessonStep===85 && (<TitreValueRecorded imageSrc={'./buretteTitre01.webp'}/>)} */}

      {lessonStep === 85 && (
        <DialogBox
          text={
            <>
              Click the <strong>Conical Flask</strong>, then select{" "}
              <strong>Pick Up</strong>.
            </>
          }
        />
      )}

      {
        lessonStep >= 86 && lessonStep < 100 &&
        (
          <SulfamicGuidelines
            guidelineData={
              guidelineData[13]
            }
          />
        )
      }

    {lessonStep === 86 && (
      <DialogBox
        text={
          <>
            Click the <strong>Clamp</strong> , then select{" "}
            <strong>Remove From Center</strong>.
          </>
        }
      />
    )}

    {lessonStep === 87 && (
      <DialogBox
        text={
          <>
            Click the <strong> Held Conical Flask</strong>, then select{" "}
            <strong>Clean Conical Flask</strong>.
          </>
        }
      />
    )}

    {lessonStep === 88 && (
      <DialogBox
        text={
          <>
            Click the <strong> Held Conical Flask</strong>, then select{" "}
            <strong>Keep Back on Table</strong>.
          </>
        }
      />
    )}

    {lessonStep === 89 && (
      <DialogBox
        text={
          <>
            Click the <strong>NaOH Reagent Bottle</strong>, then select{" "}
            <strong>Right Hand</strong>.
          </>
        }
      />
    )}

    {lessonStep === 90 && (
      <DialogBox
        text={
          <>
            Click the <strong>Volumetric Pipette</strong>, then select{" "}
            <strong>Left Hand</strong>.
          </>
        }
      />
    )}

    {lessonStep === 91 && !isTouchDevice &&(
      <DialogBox
        text={
          <>

        <strong>Scroll down</strong> to release the air from the{" "}
        <strong>pipette filler</strong>.
      </>        
        }
      />
    )}


    {lessonStep === 91 && isTouchDevice &&(
      <DialogBox
        text={
          <>
        <strong>Squeeze Pipette Filler</strong>.
      </>        
        }
      />
    )}

      {isTouchDevice && lessonStep === 91 &&
        (
          <MobileDialogBox
            button1Text="Squeeze"
            onbtnClick={() => {             
             setMobileSqueezePipette(true);
            }}
          />
      )} 


    {lessonStep === 92 && !isTouchDevice && (
      <DialogBox
        text={
          <>
            Click the <strong>Volumetric Pipette</strong>, then select{" "}
            <strong>Pipette Mode</strong>.
          </>
        }
      />
    )}


    {lessonStep === 92 && isTouchDevice && (
      <DialogBox
        text={
          <>
            <strong>Enter Pipette Mode</strong>.
          </>
        }
      />
    )}


      {isTouchDevice && lessonStep === 92 &&
        (
          <MobileDialogBox
            button1Text="Pipette Mode"
            onbtnClick={() => {             
             setIsVolumetricPipetteMode(true);
            }}
          />
      )} 



    {lessonStep === 93 &&!isTouchDevice &&(
      <DialogBox
        text={
          <>
            <strong>Scroll up</strong> to draw the <strong>NaOH solution</strong> into the pipette.
          </>
        }
      />
    )}

    {lessonStep === 93 && isTouchDevice &&(
      <DialogBox
        text={
          <>
            <strong>Release Pipette Filler</strong> to draw the <strong>NaOH solution</strong>
          </>
        }
      />
    )}


    {isTouchDevice && lessonStep === 93 &&
        (
          <MobileDialogBox
            button1Text="Release"
            onbtnClick={() => {             
             setMobileSqueezePipette(false);
            }}
          />
      )}


    {lessonStep === 94 && (
      <DialogBox
        text={
          <>
            Click the <strong>Volumetric Pipette</strong>, then select{" "}
            <strong>Exit Pipette Mode</strong>.
          </>
        }
      />
    )}

    {lessonStep === 95 && (
      <DialogBox
        text={
          <>
            Click the <strong>NaOH Reagent Bottle</strong>, then select{" "}
            <strong>Keep Back on Table</strong>.
          </>
        }
      />
    )}


      {
        lessonStep >= 100 && lessonStep <104 &&
        (
          <SulfamicGuidelines
            guidelineData={
              guidelineData[14]
            }
          />
        )
      }


      {lessonStep === 96 && (
        <DialogBox
          text={
            <>
              Click the <strong>Conical Flask</strong>, then select{" "}
              <strong>Right Hand</strong>.
            </>
          }
        />
      )}

      {lessonStep === 97 && !isTouchDevice && (
        <DialogBox
          text={
            <>
              Click the <strong>Volumetric Pipette</strong>, then select{" "}
              <strong>Pipette Mode</strong>.
            </>
          }
        />
      )}

      {lessonStep === 97 && isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Enter Pipette Mode</strong>.
            </>
          }
        />
      )}


    {isTouchDevice && lessonStep === 97 &&
        (
          <MobileDialogBox
            button1Text="Pipette Mode"
            onbtnClick={() => {             
             setIsVolumetricPipetteMode(true);
            }}
          />
      )}



      {lessonStep === 98 && !isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Scroll Down</strong> to release the <strong>NaOH Reagent Bottle</strong> into the conical flask.
            </>
          }
        />
      )}


      {lessonStep === 98 && isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Squeeze Pipette Filler</strong> to pour the <strong>NaOH Reagent Bottle</strong>
            </>
          }
        />
      )}

    {isTouchDevice && lessonStep === 98 &&
        (
          <MobileDialogBox
            button1Text="Squeeze"
            onbtnClick={() => {             
             setMobileSqueezePipette(true);
            }}
          />
      )}



      {/* {lessonStep===99 && (<TitreValueRecorded titreValue ={24.7} imageSrc={'./buretteTitre02.webp'}/>)} */}

      {lessonStep === 99 && (
        <DialogBox
          text={
            <>
              Click the <strong>Volumetric Pipette</strong>, then select{" "}
              <strong>Exit Pipette Mode</strong>.
            </>
          }
        />
      )}
      {/* {
        lessonStep === 100 &&
        (
          <SulfamicGuidelines
            guidelineData={
              guidelineData[16]
            }
          />
        )
      } */}

      {lessonStep === 100 && (
        <DialogBox
          text={
            <>
              Click the <strong>Volumetric Pipette</strong>, then select{" "}
              <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}

      {
        lessonStep ===100.1 && 
         (<DialogBox
          text={
            <>
              Click the <strong>Methyl Orange Bottle</strong>, then select{" "}
              <strong>Left Hand</strong>.
            </>
          }
        />)
      }

      {
        lessonStep ===100.2 && !isTouchDevice &&
         (<DialogBox
          text={
            <>
              Click the <strong>Dropper</strong>, then select{" "}
              <strong>Pour Mode</strong>.
            </>
          }
        />)
      }

      {
        lessonStep ===100.2 && isTouchDevice &&
         (<DialogBox
          text={
            <>
              Click the <strong>Dropper</strong>, then select{" "}
              <strong>Pour Mode</strong>.
            </>
          }
        />)
      }

    {isTouchDevice && lessonStep === 100.2 &&
        (
          <MobileDialogBox
            button1Text="Pour Mode"
            onbtnClick={() => {             
             setIsPhenopthalinePourMode(true);
            }}
          />
      )}


      {
        lessonStep ===100.3 && !isTouchDevice &&
         (<DialogBox
          text={
            <>
              <strong>Scroll Down </strong> to Squeeze the bottle so we can add <strong>Methyl Orange</strong>

            </>
          }
        />)
      }

      {
        lessonStep ===100.3 && isTouchDevice &&
         (<DialogBox
          text={
            <>
              <strong> Squeeze </strong> the bottle so we can add <strong>Methyl Orange</strong>
            </>
          }
        />)
      }

    {isTouchDevice && lessonStep === 100.3 &&
        (
          <MobileDialogBox
            button1Text="Squeeze"
            onbtnClick={() => {             
             setMobilePhenopthalinePour(true);
            }}
          />
      )}


      {
        lessonStep ===100.4 && 
         (<DialogBox
          text={
            <>
              Click the <strong>Dropper</strong>, then select{" "}
              <strong>Exit Pour Mode</strong>.
            </>
          }
        />)
      }


      {
        lessonStep ===100.5 && 
         (<DialogBox
          text={
            <>
              Click the <strong>Dropper</strong>, then select{" "}
              <strong>Keep Back On Table</strong>.
            </>
          }
        />)
      }



      {lessonStep === 101 && (
        <DialogBox
          text={
            <>
              Click the <strong>Clamp</strong>, then select{" "}
              <strong>Place In Center</strong>.
            </>
          }
        />
      )}

      {lessonStep === 102 && (
        <DialogBox
          text={
            <>
              Click the <strong>Conical Flask</strong>, then select{" "}
              <strong>Place Near Clamp</strong>.
            </>
          }
        />
      )}

      {lessonStep === 103 && !isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Scroll Down Continously</strong> to <strong>Pour</strong> and <strong>Swirl</strong>
            </>
          }
        />
      )}

      {lessonStep === 103 && isTouchDevice && (
        <DialogBox
          text={
            <>
              <strong>Pour</strong> and <strong>Swirl</strong>
            </>
          }
        />
      )}

    {isTouchDevice && lessonStep === 103 &&
        (
          <MobileDialogBox
            button1Text="Pour & Swirl"
            onbtnClick={() => {             
             setMobileStartTitration(true);
            }}
          />
      )}


      {showResult && (
        <SulfamicAcidResult/>
      )}

      {lessonStep === 104 && (
        <DialogBox
          text={
            <>
              Titration complete — <strong>lesson finished!</strong>
            </>
          }
           button1Text="Summary"

                  button2Text="End Lesson"

                  onbtnClick={() => {
                    setShowSummary(true);setShowResult(false)
                  }}

                  onbtn2Click={
                    resetLesson
                  }
        />
      )}
      
      {showSummary && <SulfamicSummary 
        onResult={()=>{setShowResult(true);setShowSummary(false)}}
        onQuestions={()=>{setShowQuestionCardNo(12.1);setShowSummary(false)}}
        onEndLesson={resetLesson}
      />}

      {showQuestionCardNo === 12.1 && (
        <QuestionCard
          questionSetTitle="Question Set — Sulfamic Acid Standard Solution"

          questionNumber={1}

          question="Why is the empty test tube weighed before adding sulfamic acid?"

          answers={[
            {
              id: "A",
              text: "To determine the mass of sulfamic acid by difference",
            },
            {
              id: "B",
              text: "To measure the volume of sulfamic acid",
            },
            {
              id: "C",
              text: "To find the concentration of sodium hydroxide",
            },
            {
              id: "D",
              text: "To calibrate the balance",
            },
          ]}

          correctAnswer="A"

          hintText="Think about why the test tube is weighed both before and after the sulfamic acid is added."

          correctMessage="Correct! The empty test tube mass allows the mass of sulfamic acid to be determined by difference."

          incorrectMessage="Incorrect. The empty test tube is weighed so the mass of sulfamic acid can be determined by difference."

          submitButtonText="Submit Answer"

          continueButtonText="Continue"
                onExit={()=>{setShowQuestionCardNo(null)}}

          onContinue={() => {
            setShowQuestionCardNo(12.2)
          }}
        />
      )}
{showQuestionCardNo === 12.2 && (
  <QuestionCard
    questionSetTitle="Question Set — Sulfamic Acid Standard Solution"

    questionNumber={2}

    question="Approximately how much sulfamic acid should be added to the test tube?"

    answers={[
      {
        id: "A",
        text: "0.5 g",
      },
      {
        id: "B",
        text: "1.0 g",
      },
      {
        id: "C",
        text: "2.5 g",
      },
      {
        id: "D",
        text: "5.0 g",
      },
    ]}

    correctAnswer="C"

    hintText="Think about the target mass of sulfamic acid used to prepare the standard solution."

    correctMessage="Correct! Approximately 2.5 g of sulfamic acid should be added to the test tube."

    incorrectMessage="Incorrect. Approximately 2.5 g of sulfamic acid should be added to the test tube."

    submitButtonText="Submit Answer"

    continueButtonText="Continue"
                onExit={()=>{setShowQuestionCardNo(null)}}

    onContinue={() => {
      setShowQuestionCardNo(12.3)
    }}
  />
)}

{showQuestionCardNo === 12.3 && (
  <QuestionCard
    questionSetTitle="Question Set — Sulfamic Acid Standard Solution"

    questionNumber={3}

    question="Why are the washings from the beaker transferred into the volumetric flask?"

    answers={[
      {
        id: "A",
        text: "To cool the solution",
      },
      {
        id: "B",
        text: "To ensure all the sulfamic acid is transferred",
      },
      {
        id: "C",
        text: "To change the indicator colour",
      },
      {
        id: "D",
        text: "To increase the reaction rate",
      },
    ]}

    correctAnswer="B"

    hintText="Think about why the beaker is rinsed after transferring the sulfamic acid solution."

    correctMessage="Correct! The washings are transferred to ensure all the sulfamic acid is transferred into the volumetric flask."

    incorrectMessage="Incorrect. The washings are transferred so that all the sulfamic acid is transferred into the volumetric flask."

    submitButtonText="Submit Answer"

    continueButtonText="Continue"
                onExit={()=>{setShowQuestionCardNo(null)}}

    onContinue={() => {
      setShowQuestionCardNo(12.4)
    }}
  />
)}
      {/* {[12, 12.1, 12.2].includes(selectedLesson) && (
        <SulfamicTitrationLiveDataPanel
          emptyTestTubeMass={lessonStep >=6 ? 21.72 : null}
          testTubeWithSulfamicMass={lessonStep >= 13 ? 24.22 : null}
          sulfamicAcidMass={lessonStep >= 13 ? 2.50 : null}
          beakerWaterAmount={lessonStep >= 18 && lessonStep < 42 ? 100 : null}
          volumetricFlaskAmount={  lessonStep>52 ? 200 : lessonStep >= 43 ? 250 : lessonStep >= 41 ? 160 : lessonStep >= 34 ? 130 : lessonStep >= 20 ? 100 : null}
          buretteSulfamicAmount={lessonStep >= 103 ? 1.05 : lessonStep >=85 ? 25.8 : (lessonStep >= 50) ? 50 : null}
          conicalFlaskNaOHAmount={lessonStep >= 103 ? 49.75 : lessonStep >= 99 ? 25 : lessonStep >=88 ? 0 : lessonStep >=85 ? 49.8 : lessonStep >= 74 ? 25 : null}
          indicatorStatus={ lessonStep>=102 ? "Added" : lessonStep >=88 ? null: lessonStep >= 79 ? "Added" : null}
          initialBuretteReading={selectedLesson === 12.2 && lessonStep >= 82 ? 0 : null}
          currentBuretteReading={selectedLesson === 12.2 && lessonStep === 84 ? 24.80 : selectedLesson === 12.2 && lessonStep === 103 ? 24.70 : null}
          sulfamicAcidDelivered={selectedLesson === 12.2 && lessonStep === 84 ? 24.80 : selectedLesson === 12.2 && lessonStep === 103 ? 24.70 : null}
          endpointStatus={selectedLesson === 12.2 && [84, 103].includes(lessonStep) ? "Endpoint reached" : "Waiting"}
          roughTitre={selectedLesson === 12.2 && lessonStep >= 85 ? 24.75 : null}
          trialOne={selectedLesson === 12.2 && lessonStep >= 84 ? 24.80 : null}
          trialTwo={selectedLesson === 12.2 && lessonStep >= 104 ? 24.75 : null}
          meanTitre={selectedLesson === 12.2 && lessonStep >= 104 ? 24.775 : null}
          sulfamicAcidConcentration={null}
          naohConcentration={null}
          selectedLesson={selectedLesson}
          lessonStep={lessonStep}
          autoShowConditions={[
            { selectedLesson: 12, lessonStep: 6 },
            { selectedLesson: 12, lessonStep: 13 },
            { selectedLesson: 12.1, lessonStep: 42 },
            { selectedLesson: 12.2, lessonStep: 58 },
            { selectedLesson: 12.2, lessonStep: 76 },
            { selectedLesson: 12.2, lessonStep: 85 },
            { selectedLesson: 12.2, lessonStep: 103 },
          ]}
          autoHideConditions={[
            { selectedLesson: 12, lessonStep: 3 },
            { selectedLesson: 12.1, lessonStep: 22 },
            { selectedLesson: 12.2, lessonStep: 50 },
          ]}
        />
      )} */}
    </>
  )
}

export default SulfamicAcidNaOHTitration03