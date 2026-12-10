import { useContext, useEffect } from "react"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import LessonGuide from "../../LessonGuide/LessonGuide";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox";
import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext";
import LessonDetails from "../../LessonDetails/LessonDetails";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview";
import { molarVolumeReactionData,molarVolumeGuidelineData} from "../../Data/molarVolumeReactionData/molarVolumeReactionData";
import SafetyScreen from "../../SafetyScreen/SafetyScreen";
import { safetyInstructionData } from "../../Data/SafetyInstruction/SafetyInstruction";
import HessGuidelines from "../../HessGuidelines/HessGuidelines";
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines";
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext";
import MolarVolumeLiveDataPanel from "../../../Experience/Interactions/MolarVolumeLiveDataPanel/MolarVolumeLiveDataPanel";
import MolarVolumeReduced from "../../../Experience/Interactions/MolarVolumeReduced/MolarVolumeReduced";
import MolarVolumeCalciumCarbonateUsed from "../../../Experience/Interactions/MolarVolumeCalciumCarbonateUsed/MolarVolumeCalciumCarbonateUsed";
import MolarVolumeResults from "../../MolarVolumeResults/MolarVolumeResults";
import QuestionCard from "../../QuestionCard/QuestionCard";
import {useResetLesson} from "../../ResetLessonButton/ResetLessonButton.jsx";
import {chlorinationGuidelineData,chlorinationReactionData } from "../../Data/chlorinationLessonData/chlorinationLessonData.jsx"
import SulfamicAcidResult from "../../SulfamicAcidResult/SulfamicAcidResult.jsx";
import ChlorinationLesson02 from "./ChlorinationLesson02.jsx";
import ChlorinationLiveDataPanel from "./ChlorinationLiveDataPanel/ChlorinationLiveDataPanel.jsx";
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview.jsx";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx";


const ChlorinationLesson = ()=>{

    const {isFillBeakerBoxOpen,setShowQuestionCardNo,showQuestionCardNo} = useContext(InteractionContext)
    const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setShowApparatus,showApparatus} = useContext(MainGuidelineContext);
    const {graduatedBeakerRef,conicalBeakerRef02,conicalBeakerRef,seperatingFunnelRef,volumetricRef,heatingMantleRef,
      pipetteRef,roundBeakerRef,volumetricPipetteRef,mainBuiretteRef,digitalBalanceRef,
    } = useContext(ModelContext)

    const {setIsPourIntoTestube,isTouchDevice,setMobileSwirl} = useContext(InteractionContext)

    const resetLesson = useResetLesson()

    useEffect(()=>{

      if(digitalBalanceRef.current){
         digitalBalanceRef.current.visible = false
      }  
      
      if(mainBuiretteRef.current){
         mainBuiretteRef.current.visible = false
      }
     
    if(volumetricPipetteRef.current){
      volumetricPipetteRef.current.visible = false
    }  

      if(conicalBeakerRef02.current){
        conicalBeakerRef02.current.visible=true
      }

     if(conicalBeakerRef.current){
        conicalBeakerRef.current.visible=false
      }     
      
     if(seperatingFunnelRef.current){
      seperatingFunnelRef.current.visible = true
     }
     
     if(pipetteRef.current){
      pipetteRef.current.visible = false
     }

     if(volumetricRef.current){
      volumetricRef.current.visible =false
     }

     if(roundBeakerRef.current){
      roundBeakerRef.current.visible = true
     }

     if(heatingMantleRef.current){
      heatingMantleRef.current.visible = true
     }
    },[conicalBeakerRef,conicalBeakerRef02,seperatingFunnelRef,pipetteRef,roundBeakerRef,volumetricRef,
      heatingMantleRef,
      digitalBalanceRef,
      mainBuiretteRef,
      volumetricPipetteRef
    ])


  // useEffect(()=>{

  //   if(lessonStep==31){
  //     setIsPourIntoTestube(false)
  //   }

  // },[lessonStep])


 return(
       <>

       {
         lessonStep===1 &&!showApparatus  && <EnthalpyLessonOverview
          reactionData={chlorinationReactionData [0]}
          onStartLesson={() => {
            setShowApparatus(true)
          }}
        />
        }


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
          id: "conical-flask-bung",

          name: "Conical Flask",

          modelName:
            "main-conical-beaker",

          imagePath:
            "./conical-flask.webp",

          description:
            "Used to hold the reaction mixture securely.",
        },

        {
          id: "separating-funnel",

          name: "Separating Funnel",

          modelName:
            "separating-funnel",

          imagePath:
            "./separating-funnel.webp",

          description:
            "Used to separate immiscible liquid layers.",
        },

        {
          id: "discard-beaker",

          name: "250 cm³ Beaker",

          modelName:
            "main-normal-beaker",

          imagePath:
            "./main-normal-beaker.webp",

          description:
            "Used to collect discarded liquid during separation.",
        },

        {
          id: "filter-funnel",

          name: "Filter Funnel",

          modelName:
            "main-funnel",

          imagePath:
            "./funnel.webp",

          description:
            "Used to transfer or filter liquids safely.",
        },

        {
          id: "measuring-cylinder-100",

          name: "Measuring Cylinder",

          modelName:
            "measuring-cylinder-100",

          imagePath:
            "./measuring-cylinder-100.webp",

          description:
            "Used to measure larger volumes of liquid.",
        },


        {
          id: "round-bottomed-flask",

          name: "50 cm³ Round-Bottomed Flask",

          modelName:
            "round-bottomed-flask",

          imagePath:
            "./round-bottomed-flask.webp",

          description:
            "Used to heat the liquid during distillation.",
        },

        {
          id: "distillation-head",

          name: "Distillation Head",

          modelName:
            "distillation-head",

          imagePath:
            "./distillation-head.webp",

          description:
            "Used to connect the flask, thermometer and condenser.",
        },

        {
          id: "condenser",

          name: "Condenser",

          modelName:
            "condenser",

          imagePath:
            "./condenser.webp",

          description:
            "Used to cool vapour and condense it into liquid.",
        },

        {
          id: "thermometer",

          name: "Thermometer",

          modelName:
            "main-thermometer",

          imagePath:
            "./thermometer.webp",

          description:
            "Used to monitor the temperature during distillation.",
        },

        {
          id: "retort-stand-clamps",

          name: "Retort Stand and Clamps",

          modelName:
            "burette-stand-clamps",

          imagePath:
            "./burette-stand-clamp.webp",

          description:
            "Used to support apparatus securely during distillation.",
        },

        {
          id: "heating-mantle",

          name: "Heating Mantle",

          modelName:
            "heating-mantle",

          imagePath:
            "./heating-mantle.webp",

          description:
            "Used to heat the round-bottomed flask evenly.",
        },

        {
          id: "spatula",

          name: "Spatula",

          modelName:
            "spatula",

          imagePath:
            "./spatula.webp",

          description:
            "Used to transfer small amounts of solid chemicals.",
        },

        {
          id: "test-tubes",

          name: "Test Tubes",

          modelName:
            "test-tubes",

          imagePath:
            "./testube-apparatus.webp",

          description:
            "Used to hold small liquid samples for testing.",
        },

        {
          id: "droppers",

          name: "Droppers",

          modelName:
            "main-dropper",

          imagePath:
            "./dropper.webp",

          description:
            "Used to add liquids drop by drop.",
        },

        {
          id: "graduated-pipette",

          name: "Graduated Pipette",

          modelName:
            "graduated-pipette",

          imagePath:
            "./graduated-pipette.webp",

          description:
            "Used to measure and transfer variable liquid volumes.",
        },

        {
          id: "warm-water-bath",

          name: "Warm-Water Bath Beaker",

          modelName:
            "warm-water-bath",

          imagePath:
            "./water-bath.webp",

          description:
            "Used to gently warm a sample in a water bath.",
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

        {/* {lessonStep === 2 && (
        <SafetyScreen
          safetyData={
            safetyInstructionData
          }
          onContinue={() =>
            setLessonStep(
              (previous) =>
                previous + 1
            )
          }
          onBack={() =>
            setLessonStep(
              (previous) =>
                previous - 1
            )
          }
        />
      )} */}




      {lessonStep>=3 && lessonStep<10 && (<SulfamicGuidelines guidelineData={chlorinationGuidelineData[0]}/>)}

{/* 
      {
         <ChlorinationLiveDataPanel/>
      } */}


      {lessonStep ==3 && (<DialogBox 
        text={
            <>
             Pick Up the <strong>Measuring Cylinder</strong> to <strong>Right Hand</strong>
            </>
        }      
      />)}

      {lessonStep ==4 && (<DialogBox 
        text={
            <>
             Click The <strong>Held Measuring Cylinder</strong> and Select <strong>Add Liquid</strong>
            </>
        }     
      />)}

      {lessonStep ==5 && (<DialogBox 
        text={
            <>
              Fill With <strong>2-methylpropan-2-ol (10 cm³)</strong> 
            </>
        }     
      />)}

      {lessonStep ==6 && (<DialogBox 
        text={
            <>
             Pick Up the <strong>Conical Flask</strong> to <strong>Left Hand</strong>

            </>
        }     
      />)} 

      {lessonStep ==7 && !isTouchDevice && (<DialogBox 
        text={
            <>
             Press <strong>P to enter Pouring Mode </strong>
            </>
        }     
      />)}    


      {lessonStep ==7 && isTouchDevice && (<DialogBox 
        text={
            <>
             <strong>Enter Pour Mode</strong>
            </>
        }     
      />)}    

      {isTouchDevice && lessonStep === 7 &&
         (
          <MobileDialogBox
            button1Text="Pour Mode"
            onbtnClick={() => {
              setLessonStep(8)
            }}
          />
      )}

      {lessonStep===8 && !isTouchDevice && (<DialogBox text={<>
        <strong>Scroll Down</strong> to Pour from <strong>Measuring Cylinder</strong>
        </>}/>
      )}     

      {lessonStep===8 && isTouchDevice &&(<DialogBox text={<>
        <strong>Pour from </strong><strong>Measuring Cylinder</strong>
        </>}/>
      )}  

      {lessonStep===9 && (<DialogBox text={<>
         Press <strong> P to exit Pouring Mode </strong>
        </>}/>
      )}


      {lessonStep>=10 && lessonStep<16 && (<SulfamicGuidelines guidelineData={chlorinationGuidelineData[1]}/>)}


      {lessonStep===10 && (<DialogBox text={
        <>
         Click The <strong>Held Measuring Cylinder</strong> and Select <strong>Add Liquid</strong>
        </>}/>
      )}  


      {lessonStep===11 && (<DialogBox text={<>
        Fill With <strong>Hydrochloric Acid (35 cm³)</strong>     
      </>}/>
      )} 

      {lessonStep===12 && !isTouchDevice &&(<DialogBox text={<>
             Press <strong>P to enter Pouring Mode </strong>
      </>}/>
      )}

      {lessonStep===12 && isTouchDevice &&(<DialogBox text={<>
            <strong>Enter Pour Mode </strong>
      </>}/>
      )}        


      {isTouchDevice && lessonStep === 12 &&
         (
          <MobileDialogBox
            button1Text="Pour Mode"
            onbtnClick={() => {
              setLessonStep(13)
            }}
          />
      )}


      {lessonStep===13 && !isTouchDevice && (<DialogBox text={<>
        <strong>Scroll Down</strong> to Pour from <strong>Measuring Cylinder</strong>
        </>}/>
      )}

      {lessonStep===13 && isTouchDevice &&(<DialogBox text={<>
        <strong>Pour from </strong><strong>Measuring Cylinder</strong>
        </>}/>
      )}  



      {lessonStep===14 && (<DialogBox text={<>
         Press <strong> P to exit Pouring Mode </strong>
        </>}/>
      )}   

      {lessonStep >=16 && lessonStep <21 && (<SulfamicGuidelines guidelineData={chlorinationGuidelineData[2]}/>)}


      {lessonStep===15 && !isTouchDevice && (<DialogBox text={<>
         Now <strong>Scroll Down Continuously</strong> to gently <strong>Swirl</strong> the <strong>Conical Flask</strong>
        </>}/>
      )}                

      {lessonStep===15 && isTouchDevice && (<DialogBox text={<>
        <strong>Swirl</strong> the <strong>Conical Flask</strong>
        </>}/>
      )} 

      {isTouchDevice && lessonStep === 15 &&
         (
          <MobileDialogBox
            button1Text="Swirl"
            onbtnClick={() => {
              setMobileSwirl(true)
            }}
          />
      )}


      {/* {lessonStep >=16 && lessonStep <24 && (<SulfamicGuidelines guidelineData={chlorinationGuidelineData[3]}/>)} */}





      {lessonStep===16 && (<DialogBox text={<>
         Now Select <strong>Held Conical Flask</strong> and Select <strong>Place Bung</strong>

      </>}/>
          )}


      {lessonStep===17 && !isTouchDevice &&  (<DialogBox text={<>
         Now <strong>Scroll Down Continuously</strong> to gently <strong>Swirl</strong> the <strong>Conical Flask</strong> again
        </>}/>
      )}

      {lessonStep===17 && isTouchDevice && (<DialogBox text={<>
        <strong>Swirl</strong> the <strong>Conical Flask</strong> again
        </>}/>
      )} 

      {isTouchDevice && lessonStep === 17 &&
         (
          <MobileDialogBox
            button1Text="Swirl"
            onbtnClick={() => {
              setMobileSwirl(true)
            }}
          />
      )}


      {/* {lessonStep >=17 && lessonStep <24 && (<SulfamicGuidelines guidelineData={chlorinationGuidelineData[4]}/>)} */}



      {lessonStep===18 && (<DialogBox text={<>
         Now Select <strong>Conical Flask</strong> and Select <strong>Remove Bung</strong>
        </>}/>
      )}  
      {lessonStep===19 && (<DialogBox text={<>
         Pressure Will be Released From <strong>Conical Flask</strong> 
        </>}/>
      )} 

      {lessonStep===20 && (<DialogBox text={<>
        Place <strong>Bung</strong> to <strong>Conical Flask</strong> again
    </>}/>
      )} 


      {lessonStep >=21 && lessonStep <=24 && (<SulfamicGuidelines guidelineData={chlorinationGuidelineData[5]}/>)}



      {lessonStep===21 && !isTouchDevice &&(<DialogBox text={<>
         Lets <strong>Scroll Down Continuously</strong> to <strong>Swirl</strong> the <strong>Conical Flask</strong> one more time
      </>}/>
      )}


      {lessonStep===21 && isTouchDevice &&(<DialogBox text={<>
       <strong>Swirl</strong> the <strong>Conical Flask</strong> one more time
      </>}/>
      )}

      {isTouchDevice && lessonStep === 21 &&
         (
          <MobileDialogBox
            button1Text="Swirl"
            onbtnClick={() => {
              setMobileSwirl(true)
            }}
          />
      )}


      {lessonStep===22 && (<DialogBox text={<>
         <strong>Remove Bung</strong> from <strong>Conical Flask</strong>
      </>}/>
      )}
      {lessonStep===23 && (<DialogBox text={<>
         Pressure Will be Released From <strong>Conical Flask</strong> 
        </>}/>
      )} 


      {lessonStep===24 && (<DialogBox text={<>
         Now Lets Keep the <strong>Measuring Cylinder</strong> Back in the Table
        </>}/>
      )} 


  <ExperimentTaskSidebar
  title="Chlorination of 2-methylpropan-2-ol"
  tasks={[
    // =============================================
    // LESSON 14 — PREPARE REACTION MIXTURE
    // =============================================

    {
      id: 1,
      text: "Measure and transfer 2-methylpropan-2-ol",
      selectedLesson: 14,
      startStep: 3,
      completedStep: 10,
      completedInLessons: [14.1, 14.2, 14.3, 14.4],
    },

    {
      id: 2,
      text: "Measure and add hydrochloric acid",
      selectedLesson: 14,
      startStep: 10,
      completedStep: 15,
      completedInLessons: [14.1, 14.2, 14.3, 14.4],
    },

    {
      id: 3,
      text: "Swirl the reaction mixture and release pressure",
      selectedLesson: 14,
      startStep: 15,
      completedStep: 26,
      completedInLessons: [14.1, 14.2, 14.3, 14.4],
    },

    // =============================================
    // LESSON 14.1 — SEPARATION AND FIRST WASH
    // =============================================

    {
      id: 4,
      text: "Add calcium chloride and swirl",
      selectedLesson: 14.1,
      startStep: 26,
      completedStep: 34,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 5,
      text: "Transfer mixture into the separating funnel",
      selectedLesson: 14.1,
      startStep: 34,
      completedStep: 41,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 6,
      text: "Separate and discard the aqueous layer",
      selectedLesson: 14.1,
      startStep: 41,
      completedStep: 44,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 7,
      text: "Add sodium hydrogencarbonate for the first wash",
      selectedLesson: 14.1,
      startStep: 44,
      completedStep: 51,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 8,
      text: "Swirl, release pressure and discard the aqueous layer",
      selectedLesson: 14.1,
      startStep: 51,
      completedStep: 62,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    {
      id: 9,
      text: "Prepare sodium hydrogencarbonate for the second wash",
      selectedLesson: 14.1,
      startStep: 62,
      completedStep: 65,
      completedInLessons: [14.2, 14.3, 14.4],
    },

    // =============================================
    // LESSON 14.2 — SECOND WASH
    // =============================================

    {
      id: 10,
      text: "Add sodium hydrogencarbonate for the second wash",
      selectedLesson: 14.2,
      startStep: 65,
      completedStep: 70,
      completedInLessons: [14.3, 14.4],
    },

    {
      id: 11,
      text: "Swirl the separating funnel and release pressure",
      selectedLesson: 14.2,
      startStep: 70,
      completedStep: 80,
      completedInLessons: [14.3, 14.4],
    },

    {
      id: 12,
      text: "Discard aqueous layer and collect organic product",
      selectedLesson: 14.2,
      startStep: 80,
      completedStep: 85,
      completedInLessons: [14.3, 14.4],
    },

    // =============================================
    // LESSON 14.3 — DRYING AND DISTILLATION
    // =============================================

    {
      id: 13,
      text: "Dry the organic product using anhydrous sodium sulfate",
      selectedLesson: 14.3,
      startStep: 85,
      completedStep: 94,
      completedInLessons: [14.4],
    },

    {
      id: 14,
      text: "Transfer product into the round-bottomed flask",
      selectedLesson: 14.3,
      startStep: 94,
      completedStep: 98,
      completedInLessons: [14.4],
    },

    {
      id: 15,
      text: "Assemble the distillation apparatus",
      selectedLesson: 14.3,
      startStep: 98,
      completedStep: 107,
      completedInLessons: [14.4],
    },

    {
      id: 16,
      text: "Distil and collect the purified product",
      selectedLesson: 14.3,
      startStep: 107,
      completedStep: 110,
      completedInLessons: [14.4],
    },

    {
      id: 17,
      text: "Transfer purified product into test tubes",
      selectedLesson: 14.3,
      startStep: 110,
      completedStep: 127,
      completedInLessons: [14.4],
    },

    {
      id: 18,
      text: "Measure and add ethanol to the sample",
      selectedLesson: 14.3,
      startStep: 127,
      completedStep: 134,
      completedInLessons: [14.4],
    },

    // =============================================
    // LESSON 14.4 — PRODUCT IDENTIFICATION
    // =============================================

    {
      id: 19,
      text: "Add aqueous sodium hydroxide",
      selectedLesson: 14.4,
      startStep: 134,
      completedStep: 141,
    },

    {
      id: 20,
      text: "Heat the sample in a warm water bath",
      selectedLesson: 14.4,
      startStep: 141,
      completedStep: 147,
    },

    {
      id: 21,
      text: "Acidify the sample using nitric acid",
      selectedLesson: 14.4,
      startStep: 147,
      completedStep: 154,
    },

    {
      id: 22,
      text: "Add silver nitrate and confirm chloride ions",
      selectedLesson: 14.4,
      startStep: 154,
      completedStep: 158,
    },
  ]}
/>

     {/* {[
  14,
  14.1,
  14.2,
  14.3,
  14.4,
].includes(selectedLesson) && (
  <ChlorinationLiveDataPanel
    // =======================================================
    // REACTION MIXTURE
    // =======================================================

    alcoholAmount={
      lessonStep >= 5
        ? 10
        : null
    }

    hydrochloricAcidAmount={
      lessonStep >= 11
        ? 35
        : null
    }

    mixingTime={
      lessonStep >= 23
        ? 1200
        : lessonStep >= 15
          ? "In progress"
          : null
    }

    reactionStatus={
      lessonStep >= 23
        ? "Complete"
        : lessonStep >= 15
          ? "Reacting"
          : lessonStep >= 13
            ? "Mixture prepared"
            : null
    }

    // =======================================================
    // SEPARATION AND PURIFICATION
    // =======================================================

    layerStatus={
      lessonStep >= 41
        ? "Separated"
        : lessonStep >= 23
          ? "Two layers formed"
          : null
    }

    calciumChlorideMass={
      lessonStep >= 30
        ? 6
        : null
    }

    sodiumHydrogencarbonateAmount={
      lessonStep >= 67
        ? 40
        : lessonStep >= 49
          ? 20
          : null
    }

    secondWashStatus={
      lessonStep >= 81
        ? "Complete"
        : lessonStep >= 67
          ? "In progress"
          : lessonStep >= 62
            ? "Preparing"
            : null
    }

    funnelPressure={
      [
        53,
        53.1,
        56,
        56.1,
        72,
        73,
        76,
        77,
      ].includes(lessonStep)
        ? "Pressure building"
        : [
            54,
            57,
            74,
            78,
          ].includes(lessonStep)
          ? "Released"
          : lessonStep > 78
            ? "Released"
            : null
    }

    aqueousLayerStatus={
      lessonStep >= 81
        ? "Removed"
        : lessonStep >= 67
          ? "Present"
          : lessonStep >= 61
            ? "Removed"
            : lessonStep >= 49
              ? "Present"
              : lessonStep >= 43
                ? "Removed"
                : lessonStep >= 41
                  ? "Present"
                  : null
    }

    organicLiquidStatus={
      lessonStep >= 93
        ? "Clear and dry"
        : lessonStep >= 89
          ? "Drying"
          : lessonStep >= 84
            ? "Collected"
            : null
    }

    // =======================================================
    // DISTILLATION
    // =======================================================

    currentTemperature={
      selectedLesson === 14.3 &&
      lessonStep >= 109
        ? 51
        : selectedLesson === 14.4
          ? 51
          : null
    }

    collectionRange="50–52°C"

    fractionStatus={
      selectedLesson === 14.3 &&
      lessonStep >= 110
        ? "Correct fraction collected"
        : selectedLesson === 14.3 &&
            lessonStep >= 109
          ? "Collecting product"
          : selectedLesson === 14.3 &&
              lessonStep >= 108
            ? "Heating"
            : selectedLesson === 14.4
              ? "Correct fraction collected"
              : null
    }

    productCollectionStatus={
      selectedLesson === 14.3 &&
      lessonStep >= 110
        ? "Complete"
        : selectedLesson === 14.3 &&
            lessonStep >= 109
          ? "In progress"
          : selectedLesson === 14.4
            ? "Complete"
            : null
    }

    // =======================================================
    // PRODUCT ANALYSIS
    // =======================================================

    ethanolAmount={
      lessonStep >= 129
        ? 5
        : null
    }

    sodiumHydroxideAmount={
      lessonStep >= 135
        ? 1
        : null
    }

    nitricAcidAmount={
      lessonStep >= 149
        ? 2
        : null
    }

    silverNitrateStatus={
      lessonStep >= 157
        ? "2.0 cm³ added"
        : lessonStep >= 155
          ? "2.0 cm³ prepared"
          : null
    }

    observation={
      lessonStep >= 158
        ? "White precipitate"
        : lessonStep >= 157
          ? "Reaction occurring"
          : null
    }

    testConclusion={
      lessonStep >= 158
        ? "Chloride ions confirmed"
        : null
    }

    // =======================================================
    // LESSON CONTROL
    // =======================================================

    selectedLesson={
      selectedLesson
    }

    lessonStep={
      lessonStep
    }

    autoShowConditions={[
      // Initial reactants
      {
        selectedLesson: 14,
        lessonStep: 6,
      },
      {
        selectedLesson: 14,
        lessonStep: 12,
      },

      // Reaction complete and layers formed
      {
        selectedLesson: 14,
        lessonStep: 23,
      },

      // Calcium chloride added
      {
        selectedLesson: 14.1,
        lessonStep: 30,
      },

      // Layers separated
      {
        selectedLesson: 14.1,
        lessonStep: 41,
      },

      // First NaHCO₃ wash
      {
        selectedLesson: 14.1,
        lessonStep: 50,
      },

      // First wash pressure released
      {
        selectedLesson: 14.1,
        lessonStep: 57,
      },

      // Second wash added
      {
        selectedLesson: 14.2,
        lessonStep: 67,
      },

      // Second wash pressure released
      {
        selectedLesson: 14.2,
        lessonStep: 78,
      },

      // Aqueous layer removed
      {
        selectedLesson: 14.2,
        lessonStep: 81,
      },

      // Organic layer collected
      {
        selectedLesson: 14.2,
        lessonStep: 84,
      },

      // Organic product dried
      {
        selectedLesson: 14.3,
        lessonStep: 93,
      },

      // Distillation started
      {
        selectedLesson: 14.3,
        lessonStep: 109,
      },

      // Ethanol added
      {
        selectedLesson: 14.3,
        lessonStep: 131,
      },

      // Sodium hydroxide added
      {
        selectedLesson: 14.4,
        lessonStep: 137,
      },

      // Nitric acid added
      {
        selectedLesson: 14.4,
        lessonStep: 151,
      },

      // Silver nitrate added
      {
        selectedLesson: 14.4,
        lessonStep: 157,
      },

      // Final observation
      {
        selectedLesson: 14.4,
        lessonStep: 158,
      },
    ]}

    autoHideDelay={3000}
  />
)} */}
       </>
    )



    

}

export default ChlorinationLesson