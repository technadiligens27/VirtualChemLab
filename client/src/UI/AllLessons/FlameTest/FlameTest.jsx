import { useContext, useEffect } from "react"
import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox"
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines"
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview"
import { flameTestData,flameTestGuidelineData } from "../../Data/flameTestData/flameTestData"
import SafetyScreen from "../../SafetyScreen/SafetyScreen"
import { safetyInstructionData } from "../../Data/SafetyInstruction/SafetyInstruction"
import FlameTest02 from "./FlameTest02"
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview"
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox"
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar"

const FlameTest = ()=>{

  const {
    graduatedBeakerRef,conicalBeakerRef02,conicalBeakerRef,seperatingFunnelRef,pipetteRef,gogglesRef,gloverightRef,
    graduatedBeaker50OriginalStateRef,volumetricRef,roundBeakerRef,gloveleftRef,potassiumHydrogenCarbonateRef,separatingFunnelBungRef,
    heatingMantleRef,volumetricPipetteRef,mainBuiretteRef,digitalBalanceRef,mainDropperRef,graduatedPipetteRef,testube02Ref,
    testube02OriginalStateRef,graduatedPipetteOriginalStateRef,seperatingFunnelOriginalStateRef,condensorRef,heatingMatRef,powderContainer,
     airHoleRef
  } = useContext(ModelContext)    
    
  const { selectedLesson,setLessonStep,setSafetyStep,lessonStep,showApparatus,setShowApparatus,
     setIsExplanationOpen
   } = useContext(MainGuidelineContext)

  const {setSelectedRightHand,setSelectedLeftHand,selectedLeftHand,selectedRightHand,setIsClampTestube,setIsClampInCenter,setIsModelCentre,
    setIsDropperFilled,setIsBeakerNearClamp,setIsDropperPlaced,setIsDipMode,setShowBunsenFlame,isTouchDevice,setIsTouchDevice,
    pouringModeHand,setMobilePouringModeHand,setMobilePour,setMobileSwirl,setMobileDip,setMobileMove
  } = useContext(InteractionContext);


  useEffect(()=>{
     setIsExplanationOpen(false)
  },[])

    useEffect(()=>{
    if(pipetteRef.current){
      pipetteRef.current.visible = false
    }
    if(volumetricPipetteRef.current){
      volumetricPipetteRef.current.visible = false
    }
    if(heatingMatRef.current){
      heatingMatRef.current.visible = true
    }

    if(powderContainer.current){
      powderContainer.current.visible = true
    }
    },[])    
 
    useEffect(()=>{
      if(selectedLesson==15 && [18,24].includes(lessonStep)){
        setIsDipMode(false)
      }
    },[lessonStep])

    // useEffect(()=>{
    //   if(lessonStep==10){
    //     setShowMobilePourButton(true)
    //   }
    // },[lessonStep])

    // useEffect(()=>{
    //   if(selectedLesson==15  && lessonStep==21){
    //   setShowBunsenFlame(false)

    //   }
    // },[lessonStep])

     useEffect(()=>{
      if(selectedLesson==15 && lessonStep==19){
        airHoleRef.current.visible = true
      }
    },[lessonStep])
 
    return(
        <>
      <ExperimentTaskSidebar
        title="Flame Test"

        tasks={[
          {
            id: 1,
            text: "Set up the heating mat and Bunsen burner",
            selectedLesson: 15,
            startStep: 3,
            completedStep: 5,
          },
          {
            id: 2,
            text: "Connect the gas tube",
            selectedLesson: 15,
            startStep: 5,
            completedStep: 6,
          },
          {
            id: 3,
            text: "Prepare the hydrochloric acid solution",
            selectedLesson: 15,
            startStep: 6,
            completedStep: 14,
          },
          {
            id: 4,
            text: "Dip the nichrome wire in hydrochloric acid",
            selectedLesson: 15,
            startStep: 14,
            completedStep: 18,
          },
          {
            id: 5,
            text: "Light the Bunsen burner and open the air hole",
            selectedLesson: 15,
            startStep: 18,
            completedStep: 19,
          },
          {
            id: 6,
            text: "Heat and clean the nichrome wire",
            selectedLesson: 15,
            startStep: 19,
            completedStep: 24,
          },
          {
            id: 7,
            text: "Prepare the metal salt container",
            selectedLesson: 15.2,
            startStep: 26,
            completedStep: 28,
          },
          {
            id: 8,
            text: "Collect the metal salt using the nichrome wire",
            selectedLesson: 15.2,
            startStep: 28,
            completedStep: 31,
          },
          {
            id: 9,
            text: "Heat the metal salt and observe the flame colour",
            selectedLesson: 15.2,
            startStep: 31,
            completedStep: 33,
          },
        ]}
      />
 
       {
         lessonStep===1 && !showApparatus && <EnthalpyLessonOverview
          reactionData={ flameTestData [0]}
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
          id: "bunsen-burner",

          name: "Bunsen Burner",

          modelName:
            "bunsen-burner",

          imagePath:
            "./lightBunsenBurner.webp",

          description:
            "Used to produce a blue flame for heating the metal salts.",
        },

        {
          id: "nichrome-wire",

          name: "Nichrome Wire Loop",

          modelName:
            "nichrome-wire",

          imagePath:
            "./nichrome-wire.webp",

          description:
            "Used to hold the metal salt sample in the flame.",
        },

          {
            id: "heating-mat",

            name: "Heatproof Mat",

            modelName:
              "heating-mat",

            imagePath:
              "./heating-mat.webp",

            description:
              "Used to provide a heat-resistant surface beneath the Bunsen burner.",
          },
        {
          id: "metal-salt-container",

          name: "Metal Salt Container",

          modelName:
            "metal-salt-container",

          imagePath:
            "./metal-salt-container.webp",

          description:
            "Contains the metal salt powders used for flame tests.",
        },
        {
          id: "metal-salt-container",

          name: "Glass Beaker",

          modelName:
            "metal-salt-container",

          imagePath:
            "./main-normal-beaker.webp",

          description:
            "Contains the metal salt powders used for flame tests.",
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

      {lessonStep >=3 && lessonStep <5 && <SulfamicGuidelines guidelineData={flameTestGuidelineData[0]}/>}

        {lessonStep == 3 && <DialogBox text={
          <>
           Click <strong>Heating Mat</strong> and Select <strong>Place In Center</strong>
          </>
          } 
        />}

        {lessonStep == 4 && <DialogBox text={
          <>
          Click <strong>the Bunsen Burner</strong> and select <strong>Place In Heating Mat</strong>
          </>
          } 
        />}

      {lessonStep ==5 && <SulfamicGuidelines guidelineData={flameTestGuidelineData[1]}/>}
        

        {lessonStep == 5 && <DialogBox text={
          <>
          Click <strong>the Bunsen Burner</strong> and select <strong>Connect Gas Tube</strong>
          </>
          } 
        />}

      {lessonStep >=6 &&  lessonStep <14 && <SulfamicGuidelines guidelineData={flameTestGuidelineData[2]}/>}


        {lessonStep == 6 && <DialogBox text={
          <>
          Click The <strong>Beaker</strong> and Select <strong>Right Hand</strong>
          </>
          } 
        />}

        {lessonStep == 7 && <DialogBox text={
          <>
          Click The <strong>Beaker</strong> and Select <strong>Add Liquid</strong>
          </>
          } 
        />}

        {lessonStep == 8 && <DialogBox text={
          <>
          Fill With <strong>Hydrochloric Acid (30 cm³)</strong>
          </>
          } 
        />}

        {lessonStep == 9 && <DialogBox text={
          <>
          Click The <strong>Water Bottle</strong> and Select <strong>Left Hand</strong>
          </>
          } 
        />}

        {lessonStep == 10 && !isTouchDevice && <DialogBox text={
          <>
          Press <strong>P</strong> to <strong>Enter Pour Mode</strong>
          </>
          } 
        />}

        {lessonStep == 10 && isTouchDevice && <DialogBox text={
          <>
          Click <strong>Pour Mode</strong> to <strong>Enter Pour Mode</strong>
          </>
          } 
        />} 

        {isTouchDevice &&
            lessonStep === 10 && (
              <MobileDialogBox
                button1Text="Pour Mode"
                onbtnClick={() => {
                  setLessonStep(11)
                }}
              />
          )}          

        {lessonStep == 11 && !isTouchDevice && <DialogBox text={
          <>
          <strong>Scroll Down</strong> to <strong>Pour </strong>
          </>
          } 
        />}
        {lessonStep == 11 && isTouchDevice && <DialogBox text={
          <>
          <strong>Pour </strong>From Water Bottle
          </>
          } 
        />}
        {lessonStep == 12 && <DialogBox text={
          <>
          Keep <strong>Water Bottle</strong> back on the<strong> Table </strong>
          </>
          } 
        />}

        {lessonStep == 13 && !isTouchDevice  &&  <DialogBox text={
          <>
          <strong>Scroll Down continously</strong> to <strong>Swirl </strong> the beaker
          </>
          } 
        />}

        {lessonStep == 13 && isTouchDevice  &&  <DialogBox text={
          <>
          Click<strong> Swirl Button </strong> to <strong>Swirl </strong> the beaker
          </>
          } 
        />}
        {isTouchDevice &&
            lessonStep === 13 && (
              <MobileDialogBox
                button1Text="Swirl"
                onbtnClick={() => {
                   setMobileSwirl(true)
                }}
              />
          )}           


      {lessonStep >=14 &&  lessonStep <18 && <SulfamicGuidelines guidelineData={flameTestGuidelineData[3]}/>}


        {lessonStep == 14 && <DialogBox text={
          <>
          <strong>Pick Up </strong> the <strong>Nichrome Wire </strong> to <strong>Left Hand</strong>
          </>
          } 
        />}

        {lessonStep == 15 && <DialogBox text={
          <>
         Click the <strong> Held Wire</strong> and Select <strong>Dip </strong>
          </>
          } 
        />}

        {lessonStep == 16 && !isTouchDevice  && <DialogBox text={
          <>
         <strong>Scroll Down Continously</strong> to <strong>Dip</strong> the <strong>Nichrome Wire</strong>
          </>
          } 
        />}

        {lessonStep == 16 && isTouchDevice && <DialogBox text={
          <>
         <strong>Dip</strong> the <strong>Nichrome Wire</strong> in the Beaker
          </>
          } 
        />}    

        {isTouchDevice &&
            lessonStep === 16 && (
              <MobileDialogBox
                button1Text="Dip"
                onbtnClick={() => {
                  setMobileDip(true)
                }}
              />
          )}              


        {lessonStep == 17 && !isTouchDevice && <DialogBox text={
          <>
         <strong>Scroll Upwards Continously</strong> to <strong>remove</strong> the <strong>Nichrome Wire</strong>
          </>
          } 
        />}
        {lessonStep == 17 && isTouchDevice && <DialogBox text={
          <>
         <strong>Remove</strong> the <strong>Nichrome Wire</strong>
          </>
          } 
        />}
                {isTouchDevice &&
            lessonStep === 17 && (
              <MobileDialogBox
                button1Text="Remove"
                onbtnClick={() => {
        setMobileDip(true)
                }}
              />
          )} 

      {lessonStep >=18 &&  lessonStep <= 18.1 && <SulfamicGuidelines guidelineData={flameTestGuidelineData[4]}/>}



        {lessonStep == 18 && <DialogBox text={
          <>
         Click the <strong>Bunsen burner</strong> and <strong>light it</strong>
          </>
          } 
        />}

      {/* {lessonStep ==18.1 && <SulfamicGuidelines guidelineData={flameTestGuidelineData[5]}/>} */}


        {lessonStep == 18.1 && <DialogBox text={
          <>
         Click the <strong>Bunsen burner</strong> and select <strong>Open Air Hole</strong>
          </>
          } 
        />}

        {lessonStep >18.1 &&  lessonStep <=25 && <SulfamicGuidelines guidelineData={flameTestGuidelineData[6]}/>}

         
        {lessonStep == 19 && !isTouchDevice && <DialogBox text={
          <>
         <strong>Scroll Down Continously</strong> to <strong>Heat</strong> the Nichrome Wire 
          </>
          } 
        />}

        {lessonStep == 19 && isTouchDevice && <DialogBox text={
          <>
         <strong>Heat</strong> the Nichrome Wire 
          </>
          } 
        />}


          {isTouchDevice &&
            lessonStep === 19 && (
              <MobileDialogBox
                button1Text="Heat"
                onbtnClick={() => {
                setMobileMove(true)
                }}
              />
          )} 




        {lessonStep == 20 && !isTouchDevice &&<DialogBox text={
          <>
         <strong>Scroll Up Continously</strong> to <strong>Remove</strong> the <strong>Nichrome Wire</strong> 
          </>
          } 
        />}
        {lessonStep == 20 && isTouchDevice && <DialogBox text={
          <>
         <strong>Remove</strong> the <strong>Nichrome Wire</strong> 
          </>
          } 
        />}
          {isTouchDevice &&
            lessonStep === 20 && (
              <MobileDialogBox
                button1Text="Remove"
                onbtnClick={() => {
                setMobileMove(true)
                }}
              />
          )} 

        {/* {lessonStep == 21 && <DialogBox text={
          <>
         Click the <strong> Held Wire</strong> and Select <strong>Dip </strong>
          </>
          } 
        />}

        {lessonStep == 22 && <DialogBox text={
          <>
         <strong>Scroll Down Continously</strong> to <strong>Dip</strong> the <strong>Nichrome Wire</strong>
          </>
          } 
        />}

        {lessonStep == 23 && <DialogBox text={
          <>
         <strong>Scroll Up Continously</strong> to <strong>Remove</strong> the <strong>Nichrome Wire</strong> 
          </>
          } 
        />} */}

              {/* {lessonStep >=21 &&  lessonStep <=25 && <SulfamicGuidelines guidelineData={flameTestGuidelineData[6]}/>} */}



        {lessonStep == 24 && <DialogBox text={
          <>
         Click the <strong>Held Beaker</strong> and <strong>Keep Back On Table</strong>
          </>
          } 
        />}

        {lessonStep == 25 && <DialogBox text={
          <>
         Click the <strong>Empty Container</strong> and <strong>Pick It Up</strong>
          </>
          } 
        />}

        {lessonStep >=26 && <FlameTest02/>}
        </>           

    )
}

export default FlameTest