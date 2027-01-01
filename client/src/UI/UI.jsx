import { useContext, useEffect, useState } from "react"
import MainGuidelines from "./MainGuidelines/MainGuidelines"
import { MainGuidelineContext } from "../Contexts/MainGuidelineContext/MainGuidelineContext"
import LessonMenu from "./LessonMenu/LessonMenu"
import { InteractionContext } from "../Contexts/InteractionContext/InteractionContext"
import AcidInidicatorTest from "./AllLessons/AcidInidicatorTest/AcidInidicatorTest"
import AllErrors from "./AllErrors/AllErrors"
import DialogBox from "./AllDialogBox/DialogBox/DialogBox"
import AlkaliIndicatorTest from "./AllLessons/AlkaliIndicatorTest/AlkaliIndicatorTest"
import AcidBaseNeutralization from "./AllLessons/AcidBaseNeutralization/AcidBaseNeutralization"
import StarchIodineTest from "./AllLessons/StarchIodineTest/StarchIodineTest"
import CopperSulfate from "./AllLessons/CopperSulfate/CopperSulfate"
import InfoDialogBox from "./InfoDialogBox/InfoDialogBox"
import InfoBox from "./InfoBox/InfoBox"
import SaltWaterTest from "./AllLessons/SaltWaterTest/SaltWaterTest"
import ResetLessonButton from "./ResetLessonButton/ResetLessonButton"
import MovementGuideline from "./MainGuidelines/MovementGuideline/MovementGuideline"
import MouseGuide from "./MouseGuide/MouseGuide"
import ProteinIdentification from "./AllLessons/ProteinIdentification/ProteinIdentification"
import SideGuide from "./SideGuide/SideGuide"
import LessonDetails from "./LessonDetails/LessonDetails"
import LessonSummary from "./LessonSummary/LessonSummary"
import EnthalpyHessLaw from "./AllLessons/EnthalpyHessLaw/EnthalpyHessLaw"
import HessGuidelines from "./HessGuidelines/HessGuidelines"
import EnthalpyHessReaction02 from "./EnthalpyHessReaction02/EnthalpyHessReaction02"
import ReactionTimer from "./ReactionTimer/ReactionTimer"
import HCLTitration from "./AllLessons/HCLTitration/HCLTitration"
import HCLTitration2 from "./AllLessons/HCLTitration/HCLTitration2"
import HCLTitrationLiveDataPanel from "./HCLTitrationLiveDataPanel/HCLTitrationLiveDataPanel"
import SulfamicAcidNaOHTitration from "./AllLessons/SulfamicAcidNaOHTitration/SulfamicAcidNaOHTitration"
import SulfamicAcidNaOHTitration02 from "./AllLessons/SulfamicAcidNaOHTitration/SulfamicAcidNaOHTitration02"
import SulfamicAcidNaOHTitration03 from "./AllLessons/SulfamicAcidNaOHTitration/SulfamicAcidNaOHTitration03"
import TitreValueRecorded from "../Experience/Interactions/TitreValueRecorded/TitreValueRecorded"
import QuestionCard from "./QuestionCard/QuestionCard"
import HessCalculationStep25 from "./HessCalculationStep25/HessCalculationStep25"
import MolarVolumeLesson from "./AllLessons/MolarVolumeLesson/MolarVolumeLesson"
import MolarVolumeReduced from "../Experience/Interactions/MolarVolumeReduced/MolarVolumeReduced"
import MolarVolumeResults from "./MolarVolumeResults/MolarVolumeResults"
import ChlorinationLesson from "./AllLessons/ChlorinationLesson/ChlorinationLesson"
import ChlorinationLesson02 from "./AllLessons/ChlorinationLesson/ChlorinationLesson02"
import ChlorinationLesson03 from "./AllLessons/ChlorinationLesson/ChlorinationLesson03"
import ChlorinationLesson04 from "./AllLessons/ChlorinationLesson/ChlorinationLesson04"
import ChlorinationLesson05 from "./AllLessons/ChlorinationLesson/ChlorinationLesson05"
import Explanations from "../Experience/Interactions/Explanations/Explanations"
import AllExplanations from "./AllExplanations/AllExplanations"
import FlameTest from "./AllLessons/FlameTest/FlameTest"
import FlameTest02 from "./AllLessons/FlameTest/FlameTest02"
import FlameTestSummary from "./Summary/FlameTestSummary/FlameTestSummary"
import ExothermicReactionSummary from "./Summary/ExothermicReactionSummary/ExothermicReactionSummary"
import HessReactionOneResults from "./HessReactionOneResults/HessReactionOneResults"
import MolarVolumeSummary from "./Summary/MolarVolumeSummary/MolarVolumeSummary"
import HCLTitrationSummary from "./Summary/HCLTitrationSummary/HCLTitrationSummary"
import SulfamicSummary from "./Summary/SulfamicSummary/SulfamicSummary"
import ChlorinationSummary from "./Summary/ChlorinationSummary/ChlorinationSummary"
import ApparatusOverview from "./ApparatusOverview/ApparatusOverview"
import SelectedObjectButton from "./SelectedObjectButton/SelectedObjectButton"
import FeedbackForm from "./FeedbackForm/FeedbackForm"
import axios from "axios"
import HydrolysisLesson from "./AllLessons/HydrolysisLesson/HydrolysisLesson"
import FillBeakerBox from "../Experience/Interactions/FillBeakerBox/FillBeakerBox"
import Loader01 from "./Loader01/Loader01"
import EndothermicReactionSummary from "./Summary/EndothermicReactionSummary/EndothermicReactionSummary"
import HessLiveDataPanel from "./HessLiveDataPanel/HessLiveDataPanel"
import ConfirmResetLesson from "./ConfirmResetLesson/ConfirmResetLesson"
import ErrorBox from "./ErrorBox/ErrorBox";
import useIsMobile from "../useIsMobile/useIsMobile"
import MobileDialogBox from "./MobileDialogBox/MobileDialogBox"
import Loader02 from "./Loader02/Loader02"
import ExperimentTaskSidebar from "./ExperimentTaskSidebar/ExperimentTaskSidebar"
import HydrolysisLesson02 from "./AllLessons/HydrolysisLesson/HydrolysisLesson02"
import HydrolysisLesson03 from "./AllLessons/HydrolysisLesson/HydrolysisLesson03"
import HydrolysisLesson04 from "./AllLessons/HydrolysisLesson/HydrolysisLesson04"
import HydrolysisLesson05 from "./AllLessons/HydrolysisLesson/HydrolysisLesson05"
import HydrolysisResult from "./AllLessons/HydrolysisLesson/HydrolysisResult"
import HydrolysisSummary from "./AllLessons/HydrolysisLesson/HydrolysisSummary/HydrolysisSummary"
import EffectOfMolecularLesson from "./AllLessons/EffectOfMolecularLesson/EffectOfMolecularLesson"
import EffectOfMolecularLesson02 from "./AllLessons/EffectOfMolecularLesson/EffectOfMolecularLesson02"
import EffectOfMolecularStructureResult from "./AllLessons/EffectOfMolecularLesson/EffectOfMolecularStructureResult/EffectOfMolecularStructureResult"
import EffectOfMolecularSummary from "./AllLessons/EffectOfMolecularLesson/EffectOfMolecularSummary/EffectOfMolecularSummary"
import AnalysisUnknownLesson from "./AllLessons/AnalysisUnknownLesson/AnalysisUnknownLesson.jsx"
import AnalysisUnknownLesson02 from "./AllLessons/AnalysisUnknownLesson/AnalysisUnknownLesson02.jsx"
import BromineWaterSummary from "./Summary/BromineWaterSummary/BromineWaterSummary.jsx"
import PotassiumDichromateLesson from "./AllLessons/PotassiumDichromateLesson/PotassiumDichromateLesson.jsx"
import PotassiumDichromateLesson02 from "./AllLessons/PotassiumDichromateLesson/PotassiumDichromateLesson02.jsx"
import FehlingLessonOrganic from "./AllLessons/FehlingLesson/FehlingLessonOrganic.jsx"
import FehlingLessonOrganic02 from "./AllLessons/FehlingLesson/FehlingLessonOrganic02.jsx"
import HalogenTestLesson from "./AllLessons/HalogenTestLesson/HalogenTestLesson.jsx"
import HalogenTestLesson02 from "./AllLessons/HalogenTestLesson/HalogenTestLesson02.jsx"
import HalogenTestLesson03 from "./AllLessons/HalogenTestLesson/HalogenTestLesson03.jsx"
import SilverNitrateTestLesson from "./AllLessons/SilverNitrateTestLesson/SilverNitrateTestLesson.jsx"
import SilverNitrateTestLesson02 from "./AllLessons/SilverNitrateTestLesson/SilverNitrateTestLesson02.jsx"
import BariumChlorideLesson from "./AllLessons/BariumChlorideLesson/BariumChlorideLesson.jsx"
import BariumChlorideLesson02 from "./AllLessons/BariumChlorideLesson/BariumChlorideLesson02.jsx"
import CarbonateIonTest from "./AllLessons/CarbonateIonTest/CarbonateIonTest.jsx"
import ChlorineWaterLesson from "./AllLessons/ChlorineWaterLesson/ChlorineWaterLesson.jsx"
import ChlorineWaterLesson02 from "./AllLessons/ChlorineWaterLesson/ChlorineWaterLesson02.jsx"

const mainContent = [
  {
    title: "WELCOME TO THE CHEMISTRY LAB",
    content: (
      <>  
        This lab lets you explore chemistry in a{" "}
        <strong>safe and interactive way</strong>.
        <br />
        You can use lab equipment, <strong>mix chemicals</strong>, test
        reactions, and learn how different experiments work{" "}
        <strong>step by step</strong>.
      </>
    ),
    button1: "Sign In As Guest",
    // button2:"Free Roam",
    info:
      "Select Sign In As Guest to continue with the Session",
    mainImg: "./chem-icon.webp",
    infoImg: "./info.webp",
    layout: "column",
  },

  {
    title: "Follow the Guide",
    content: (
      <>
        During the tutorial, <strong>Arrows</strong> will show you where to go
        and what to click.
        <br />
        Follow the arrows, interact with the{" "}
        <strong>Objects</strong>, and complete each step.
      </>
    ),
    button1: "Continue",
    layout: "column",
    mainImg: "./benderArrow.webp",
  },

  {
    title: "Movement Controls",
    content: (
      <>
        Use <strong>W, A, S, and D</strong> to move around the lab.
        <br />
        Move close to the highlighted objects and follow the arrows to continue
        the tutorial.
      </>
    ),
    button1: "Continue",
    layout: "row",
    infoImg: "./Arrow.webp",
  },

  {
    title: "Tutorial Mode",
    content: (
      <>
        Learn how to use the lab <strong>Step By Step</strong>.
        <br />
        You will be guided through wearing safety gear, selecting equipment,
        mixing chemicals, and completing experiments safely.
      </>
    ),
    button1: "Start",
  },
]

const UI = () => {
  const {
    selectedMainGuideline,
    setSelectedMainGuideline,
    setIsMainGuideline,
    showArrrowChair,
    isLessonStart,
    lessonStep,
    selectedLesson,
    safetyStep,
    setShowArrowChair,
    setshowGogglesArrow,
    setShowLeftGloveArrow,
    setShowRightGloveArrow,
    setShowRedLitmusArrow,
    isTutorialMode,showSpoonArrow,setShowSpoonArrow,
    setIsTutorialMode,showConicalArrow,setShowArrowConicalArrow,
    setShowSaltContainerArrow,labResetKey,setShowTestube01Arrow,
    showTestube01Arrow,showDropperArrow,setShowDropperArrow,showLessonMenu,
    ShowNormalBeakerArrow,setShowNormalBeakerArrow,
    showPolystereneArrow,setShowPolystereneArrow,showPottasiumCarbonateArrow,setShowPottasiumCarbonateArrow,
    showBalanceArrow,setShowBalanceArrow,showBuretteArrow,setShowBuretteArrow,setShowThermometerArrow,
    showVolumetricArrow,setShowVolumetricArrow,setShowVolumetricFlaskArrow,setShowFunnelArrow,
    setShowNaOHBBottleArrowRef,showSulfamicArrow,setShowSulfamicArrow,showMethyArrow,setShowMethylArrow,
    showBuretteClampArrow,setShowBuretteClampArrow,setShowPotassiumHydrogenCarbonateArrow,
    setShowBoilingTube01Ref,setShowMeasuringCylinderArrow,setShowMeasuringCylinder50Arrow,
    setShowTestube03Arrow,setShowSeparatingFunnel,setShowHeatingMantleArrow,showCondensorArrow,
    setShowCondensorArrow,showTestube02Arrow,
    setShowTestube02Arrow,setShowGraduatedPippeteArrow,isExplanationOpen,setIsExplanationOpen,
    setShowHeatingMatArow,showBunsenBurnerArrow,setShowBunsenBurnerArrow,showNichromeWireArrow,
    setShowNichromeWireArrow,setLessonStep,showErrorMsgNo,setShowKettleArow,
    setShowIodobutaneArrow,setShowPipetteArrow,setshowBromobutaneArrow,setShowChlorobutaneRef,
    setShowTestube04Arrow,setShowTestube05Arrow,setShowTestube06Arrow,
    showAmmoniaBottleArrow,setShowAmmoniaBottleArrow
    
  } = useContext(MainGuidelineContext)

  const {
    isSitting,
    clickedModel,
    isObjectInfo,
    chairStep,setHessGuidelineNumber,hessGuidelineNumber,isReactionTimerRunning,
    setIsReactionTimerRunning,isPouring, showQuestionCardNo,setShowQuestionCardNo,showFeedBackForm,setShowFeedBackForm,
    showConfirmAnotherLesson,setShowError,showError,isTouchDevice,mobileChairSit,setMobileChairSit,setMobileChairSlide,
    showMobilePourButton,mobilePour,setMobilePour,pouringModeHand
    
  } = useContext(InteractionContext)

    const isMobile = useIsMobile();

  const [isSigningIn, setIsSigningIn] = useState(false)


  // ------------------------ Lesson 08 -------------
  useEffect(() => {

  console.log("isTouchDevice:", isTouchDevice)

  console.log("showMobilePourButton:", showMobilePourButton)

  console.log("mobilePour:", mobilePour)

}, [
  isTouchDevice,
  showMobilePourButton,
  mobilePour,
])

useEffect(()=>{
  setShowAmmoniaBottleArrow(
    (selectedLesson ==21.1 && lessonStep==28) ||
    (selectedLesson ==24 && lessonStep==5)
  )
},[lessonStep,selectedLesson])
useEffect(()=>{
  setShowTestube04Arrow(
    (selectedLesson==10.4 && lessonStep==81)
  )
},[lessonStep,selectedLesson])

useEffect(()=>{
  setShowTestube05Arrow(
    (selectedLesson==10.4 && lessonStep===85)
  )
},[lessonStep,selectedLesson])

useEffect(()=>{
  setShowTestube06Arrow(
    (selectedLesson==10.4 && lessonStep===90)
  )
},[lessonStep,selectedLesson])

  useEffect(()=>{
    setShowChlorobutaneRef(
      (selectedLesson==10.2 && lessonStep==63) ||
      (selectedLesson==16 && lessonStep===18) ||
      (selectedLesson==17 && lessonStep==5) ||
      (selectedLesson==20 && lessonStep==5) ||
      (selectedLesson==21.1 && lessonStep==34) ||
      (selectedLesson==22 && lessonStep==5)

    )
  },[lessonStep,selectedLesson])

  useEffect(()=>{
    setShowPipetteArrow(
      (selectedLesson==10.2 && lessonStep==42) ||
      (selectedLesson==16 && lessonStep==4) ||
      (selectedLesson ==17 && lessonStep==4) ||
      (selectedLesson==18 && lessonStep==3) ||
      (selectedLesson==19 && lessonStep==4) ||
      (selectedLesson==20 && lessonStep==4) ||
      (selectedLesson==20.1 && lessonStep==21) ||
      (selectedLesson==21 && lessonStep==4) ||
      (selectedLesson==22 && lessonStep==4) ||
      (selectedLesson==23 && lessonStep==4) ||
      (selectedLesson==24 && lessonStep==4)

    )
  },[selectedLesson,lessonStep])


  useEffect(()=>{
    setShowIodobutaneArrow(
      (selectedLesson==10.2 && lessonStep==41) ||
      (selectedLesson==16 && lessonStep===3) ||
      (selectedLesson==18 && lessonStep==4) ||
      (selectedLesson==20.1 && lessonStep==22) ||
      (selectedLesson==21 && lessonStep==5) ||
      (selectedLesson==23 && lessonStep==5) ||
      (selectedLesson==24.1 && lessonStep==16) 


    )
  },[selectedLesson,lessonStep])


  useEffect(()=>{
    setShowKettleArow(
      (selectedLesson==10 && lessonStep==4))
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowNichromeWireArrow(
      (selectedLesson ==15 && lessonStep ==14)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowBunsenBurnerArrow(
      (selectedLesson==15 && lessonStep ==4)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowHeatingMatArow(
      (selectedLesson==15 && lessonStep==3)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowGraduatedPippeteArrow(
      (selectedLesson==14.3 && lessonStep == 133)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowTestube02Arrow(
      (selectedLesson==14.3 && lessonStep ==121) ||
      (selectedLesson ==10 && lessonStep==26) ||
      (selectedLesson==10.2 && lessonStep==58) ||
      (selectedLesson==10.3 && lessonStep==75) ||
      (selectedLesson==16 && lessonStep==14) ||
      (selectedLesson==16.2 && lessonStep==27) 

    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowCondensorArrow(
      (selectedLesson==14.3 && lessonStep ==103)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowHeatingMantleArrow(
      (selectedLesson==14.3 && lessonStep==98)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowSeparatingFunnel(
      (selectedLesson==14.1 && lessonStep ==34) ||
      (selectedLesson ==15 && lessonStep == 25)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowMeasuringCylinder50Arrow(
      (selectedLesson===13 && lessonStep==3.1) ||
      (selectedLesson===14 && lessonStep==3) ||
      (selectedLesson===14.1 && [44,62].includes(lessonStep)) ||
      (selectedLesson == 14.3 && lessonStep==127) ||
      (selectedLesson==10 && lessonStep ===19) ||
      (selectedLesson==10.4 && lessonStep==80)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowMeasuringCylinderArrow(
      (selectedLesson===13 && lessonStep===8)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowBoilingTube01Ref(
      (selectedLesson===13 && lessonStep==3)
    )
  },[selectedLesson,lessonStep])

  useEffect(() => {
    setShowNormalBeakerArrow(
      (selectedLesson===8 && [3,21].includes(lessonStep)) ||
      (selectedLesson===11 && [3].includes(lessonStep)) ||
      ([12,12.1].includes(selectedLesson) && [15].includes(lessonStep)) ||
      (selectedLesson===9 && [2,19].includes(lessonStep)) ||
      (selectedLesson===13 && [5].includes(lessonStep)) ||
      (selectedLesson==14.1 && [42,60].includes(lessonStep)) ||
      (selectedLesson==14.4 && lessonStep===141) ||
      (selectedLesson==15 && lessonStep==6) ||
      (selectedLesson==10 && lessonStep==3) ||
      (selectedLesson==10.3 && lessonStep==77) ||
      (selectedLesson==10.5 && lessonStep==96) ||
      (selectedLesson==16.2 && lessonStep==29) ||
      (selectedLesson===18.1 && lessonStep==15) ||
      (selectedLesson==19.1 && lessonStep===16) ||
      (selectedLesson==20.1 && lessonStep==15)

    )
  }, [selectedLesson, lessonStep])

  useEffect(()=>{
    setShowVolumetricFlaskArrow(
      ([12.1,12.2].includes(selectedLesson) && [26,55].includes(lessonStep)) ||
      ([14.3].includes(selectedLesson) && [94].includes(lessonStep)) ||
      ([11].includes(selectedLesson) && [12].includes(lessonStep))
    )
  },[selectedLesson,lessonStep])


  useEffect(()=>{
    setShowBuretteArrow(
      (lessonStep===18 && selectedLesson===8) ||
      (lessonStep===52 && selectedLesson===12.2) ||
      (lessonStep ===16 && selectedLesson ===9) ||
      (lessonStep==30 && selectedLesson===11)
    )
  },[selectedLesson, lessonStep])


  useEffect(()=>{
    setShowBuretteClampArrow(
      (lessonStep==82 && selectedLesson==12.2) ||
      (lessonStep ===22 && selectedLesson ===9) ||
      (lessonStep===13 && selectedLesson ===13) ||
      (lessonStep ===50 && selectedLesson ===11.1) ||
      (lessonStep===63 && selectedLesson===11.1) ||
      (lessonStep == 101 && selectedLesson ==12.2)||
      (lessonStep==25 && selectedLesson ===8 )
    )
  },[selectedLesson, lessonStep])

  useEffect(()=>{
      setShowPolystereneArrow(
        (selectedLesson===8 && lessonStep===4) ||
        (selectedLesson ==9 && lessonStep ===3) 
      )
  },[selectedLesson,lessonStep,showPolystereneArrow])

  useEffect(()=>{
    setShowPottasiumCarbonateArrow(
      (selectedLesson===8 && lessonStep === 10) ||
      (selectedLesson ==14.3 && lessonStep===87) 
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowBalanceArrow(
      ([14].includes(lessonStep) && selectedLesson === 8) ||
      ([4].includes(lessonStep) && selectedLesson ===12) ||
      (selectedLesson===9 && [12].includes(lessonStep)) ||
      (selectedLesson===13 && [22].includes(lessonStep))

    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowVolumetricArrow(
      (([11,12.2].includes(selectedLesson)) && ([6,66].includes(lessonStep)) ||
      (selectedLesson ==11 && lessonStep===34) ||
      (selectedLesson ==12.2 && lessonStep==90)
    
    ))
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowFunnelArrow(
      (selectedLesson==12.2 && lessonStep==53) 
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowNaOHBBottleArrowRef(
      ([12.2].includes(selectedLesson) && [63,89].includes(lessonStep)) ||
      ([11].includes(selectedLesson) && [17].includes(lessonStep)) ||
      ([15].includes(selectedLesson) && [9].includes(lessonStep))      
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowSulfamicArrow(
      (selectedLesson==12 && lessonStep==8)||
      (selectedLesson==13 && lessonStep==17) 
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowTestube03Arrow(
      (selectedLesson==13 && lessonStep==15) ||
      (selectedLesson == 10 && lessonStep==33) ||
      (selectedLesson == 10.2 && lessonStep==68) ||
      (selectedLesson==10.3 && lessonStep==76) ||
      (selectedLesson==16 && lessonStep==21) ||
      (selectedLesson==16.2 && lessonStep==28 )

    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setshowBromobutaneArrow(
      (selectedLesson ===10.2 && lessonStep==53) ||
      (selectedLesson==16 && lessonStep===11) ||
      (selectedLesson==19 && lessonStep==5) ||
      (selectedLesson==20.2 && lessonStep==34) ||
      (selectedLesson==21.1 && lessonStep==16) ||
      (selectedLesson==22.1 && lessonStep==16)

    )
  },[selectedLesson,lessonStep])
  



  const startLab = () => {
    setIsMainGuideline(false)
    setSelectedMainGuideline(5)

    if (!isTouchDevice) {
      const canvas = document.querySelector("canvas")
      canvas?.requestPointerLock?.()
    }
  }

  const handleSignIn = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/guest-signin`,
        {
          message: "A guest user clicked Sign In As Guest.",
        },
        {
          withCredentials: true,
        }
      )

      console.log("Backend response:", response.data)
      return true
    } catch (error) {
      console.error(
        error.response?.data?.message || "Could not contact the server."
      )

      setShowError(true)
      return false
    }
  }

  const enterFullscreen = async () => {
    if (!isTouchDevice) return

    if (document.fullscreenElement) return

    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen()
      }
    } catch (error) {
      console.log("Fullscreen unavailable:", error)
    }
  }

  const startTutorial = async () => {

    if (isSigningIn) return

    // Enter fullscreen on mobile
    enterFullscreen()

    try {

      setIsSigningIn(true)

      const didSignIn =
        await handleSignIn()

      if (!didSignIn) {
        return
      }

      setIsMainGuideline(true)

      setSelectedMainGuideline(2)

      setIsTutorialMode(true)

    } finally {

      setIsSigningIn(false)

    }
  }

  const startFreeRoam = () => {
    setIsMainGuideline(false)
    setSelectedMainGuideline(0)
    setIsTutorialMode(false)

    const canvas = document.querySelector("canvas")
    canvas?.requestPointerLock?.()
  }

  useEffect(() => {
    if (isSitting) {
      setShowArrowChair(false)
    }
  }, [
    isSitting,
    setShowArrowChair,
    setshowGogglesArrow,
  ])

  useEffect(() => {
    setShowLeftGloveArrow(safetyStep === 2)
  }, [safetyStep, setShowLeftGloveArrow])

  useEffect(() => {
    setShowRightGloveArrow(safetyStep === 3)
  }, [safetyStep, setShowRightGloveArrow])

  useEffect(() => {
    setShowRedLitmusArrow(
      selectedLesson === 3 && lessonStep === 6
    )
  }, [selectedLesson,lessonStep,setShowRedLitmusArrow])

  // useEffect(()=>{
  //   setShowArrowConicalArrow(
  //     lessonStep===6 && selectedLesson !==1 && selectedLesson!==7 && selectedLesson !==3 && selectedLesson !==8
  //   )
  // },[lessonStep,showConicalArrow])

  useEffect(()=>{
    setShowArrowConicalArrow(
      (selectedLesson===12.2 && lessonStep==72) ||
      (selectedLesson ===14 && lessonStep===6) ||
      (selectedLesson ==14.3 && lessonStep==106.1) ||
      (selectedLesson==11 && lessonStep==40) ||
      (selectedLesson===12.2 && lessonStep==96) 

    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowMethylArrow(
      (selectedLesson===12.2 && lessonStep==77) ||
      (selectedLesson===11.1 && lessonStep===45) ||
      (selectedLesson == 11.1 && lessonStep==58) ||
      (selectedLesson==12.2 && lessonStep==100.1)
    )
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    setShowSpoonArrow(
      (selectedLesson==1 && lessonStep===6) ||
      (selectedLesson===8 && lessonStep ===9) ||
      ([12,12.1].includes(selectedLesson) && [22,7].includes(lessonStep)) ||
      (selectedLesson === 9 && lessonStep ===7) ||
      (selectedLesson===13 && lessonStep===16) ||
      (selectedLesson ===14.1 && lessonStep ===26) ||
      (selectedLesson == 14.3 && lessonStep == 85)
    )
  },[lessonStep,showSpoonArrow])

  useEffect(()=>{
    setShowSaltContainerArrow(selectedLesson===1 && lessonStep===7)
  },[lessonStep,selectedLesson])

useEffect(() => {
  setShowTestube01Arrow(
    (selectedLesson === 8 && lessonStep === 8) ||
    (selectedLesson === 7 && lessonStep === 3) ||
    (selectedLesson === 8 && lessonStep === 32) ||
    (selectedLesson ===12 && lessonStep===3) ||
    (selectedLesson ===9 && lessonStep===6) ||
    (selectedLesson === 9 && lessonStep === 30) ||
    (selectedLesson == 14.3 && lessonStep === 110) ||
    (selectedLesson==10 && lessonStep == 21) ||
    (selectedLesson==10.2 && lessonStep == 48) ||
     (selectedLesson==10.3 && lessonStep==74) ||
     (selectedLesson==16 && lessonStep==7) ||
     (selectedLesson==16.2 && lessonStep==26)

  )
}, [selectedLesson, lessonStep])

useEffect(()=>{
  setShowThermometerArrow(
    (selectedLesson === 8 && lessonStep === 30) ||
    (selectedLesson === 9 && lessonStep === 28) ||
    (selectedLesson ==14.3 && lessonStep == 102)
  )
},[selectedLesson, lessonStep])

  useEffect(() => {
    setShowDropperArrow(
      (selectedLesson===7 && lessonStep===6) ||
      (selectedLesson==14.3 && lessonStep==115) ||
      (selectedLesson == 14.4 && lessonStep==147)
    )
  }, [selectedLesson,lessonStep,showDropperArrow]);

  useEffect(()=>{
    setshowGogglesArrow(safetyStep===1)
  },[safetyStep])

  useEffect(()=>{
    setShowPotassiumHydrogenCarbonateArrow(
      (selectedLesson===9 && lessonStep ===8)||
      (selectedLesson ===14.1 && lessonStep ===27)
    )
  },[selectedLesson,lessonStep])


useEffect(() => {
  const shouldShowHessGuideline =
    selectedLesson === 8 && ( lessonStep === 8 || lessonStep === 14 || lessonStep === 18 || lessonStep ===28 || lessonStep ===32 || lessonStep===39)

  setHessGuidelineNumber(
    shouldShowHessGuideline
  )
}, [selectedLesson, lessonStep])
  /*
    null means the user has not selected
    Tutorial Mode or Free Roam yet.
  */

//   if (isTutorialMode === null) {

//   return (
//     <>

//       {isSigningIn ? (

//         <Loader02/>

//       ) : (

//         selectedMainGuideline === 1 && (

//           <MainGuidelines
//             mainContent={mainContent[0]}
//             onButton1Click={startTutorial}
//             onButton2Click={startFreeRoam}
//           />

//         )

//       )}

//       {showError && <ErrorBox />}

//     </>
//   )

// }

  /*
    Free-roam mode
  */
  if (isTutorialMode === false) {
    return (
      <>
        {chairStep === 1 && (
          <DialogBox text="Press G to Slide Chair" />
        )}

        {chairStep === 2 && (
          <DialogBox text={
            <>
              Press <strong>E</strong> to <strong>Sit</strong>
            </>
          }
          />
        )}

        {clickedModel && (
          <InfoDialogBox clickedModel={clickedModel} />
        )}

        {isObjectInfo && (
          <InfoBox clickedModel={clickedModel} />
        )}

        <AllErrors />

        {isReactionTimerRunning && <ReactionTimer isRunning={isReactionTimerRunning}/>}
      </>
    )
  }

  /*
    Tutorial mode
  */

  useEffect(() => {
    setIsTutorialMode(true)
    setIsMainGuideline(true)
    setSelectedMainGuideline(2)
  }, [])
  

  return (
    <>    
    {/* <LessonDetails/> */}
    {/* <LessonSummary summaryData={saltDissolvingSummary}/> */}
    {!isSitting && selectedMainGuideline===5 && !isTouchDevice && <SideGuide/>}

    {isLessonStart && safetyStep===4 && <ResetLessonButton/>}
    
    {selectedMainGuideline === 2 && !isTouchDevice && (
      <MainGuidelines
        mainContent={mainContent[1]}
        onButton1Click={() =>
          setSelectedMainGuideline(3)
        }
      />
    )}
    {selectedMainGuideline === 2 && isTouchDevice && (
      <MainGuidelines
        mainContent={mainContent[1]}
        onButton1Click={() =>
          setSelectedMainGuideline(4)
        }
      />
    )}
    {selectedMainGuideline === 3 && (
      <MovementGuideline
        mainContent={mainContent[2]}
        onButton1Click={() =>
          setSelectedMainGuideline(4)
        }
      />
    )}

    {/* {selectedMainGuideline === 4 && (
        <MainGuidelines
          mainContent={mainContent[3]}
          onButton1Click={() => {
            startLab()
            setShowArrowChair(true)
          }}
        />
      )} */}

      {selectedMainGuideline === 4 &&<MouseGuide onButton1Click={()=>{
        startLab()
        setShowArrowChair(true)
      }}/>}

      {selectedMainGuideline === 5 &&
        chairStep === 0 &&
        showArrrowChair &&
        !isSitting && (
          <DialogBox text="Walk over to the chair indicated by the arrow" />
        )}

      {selectedMainGuideline === 5 && !isTouchDevice &&
        chairStep === 1 && (
          <DialogBox text={
            <>
              Press <strong>G</strong> to Slide the<strong> Chair</strong>
            </>
          } />
        )}

      {selectedMainGuideline === 5 && isTouchDevice && 
        chairStep === 1 && (
          <MobileDialogBox button1Text="Slide Chair" onbtnClick={()=>{setMobileChairSit(true)}}/>
        )}        

      {chairStep === 2 && !isTouchDevice && (
        <DialogBox text={
            <>
              Press <strong>E</strong> to <strong>Sit</strong>
            </>
          } />
      )}

      { isTouchDevice && 
        chairStep === 2 && (
          <MobileDialogBox button1Text="Sit" onbtnClick={()=>{setMobileChairSlide(true)}}/>
        )}    



      {(
        (labResetKey > 0 &&
          safetyStep === 4 &&
          isSitting &&
          selectedMainGuideline === 5) ||
        (selectedMainGuideline === 5 &&
          isSitting  &&
          safetyStep === 1)
      ) && (
        <LessonMenu />
      )}

    {safetyStep === 1 && !showLessonMenu && (
      <DialogBox
        text={
          <>
            Click the <strong>goggles</strong> to put them on.
          </>
        }
      />
    )}

    {safetyStep === 2 && (
      <DialogBox
        text={
          <>
            Click the <strong>left glove</strong> to put it on.
          </>
        }
      />
    )}

    {safetyStep === 3 && (
      <DialogBox
        text={
          <>
            Click the <strong>right glove</strong> to put it on.
          </>
        }
      />
    )}

      {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 2 && (
          <AcidInidicatorTest />
        )}

      {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 1 && (
          <SaltWaterTest/>
        )}

      {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 3 && (
          <AlkaliIndicatorTest />
        )}

      {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 4 && (
          <StarchIodineTest />
        )}

      {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 5 && (
          <CopperSulfate />
        )}

      {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 6 && (
          <AcidBaseNeutralization />
        )}

      {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 7 && (
          <ProteinIdentification />
        )}  


     {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 8 && (
          <EnthalpyHessLaw />
        )}

     {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 9 && (
          <EnthalpyHessReaction02 />
        )}

     {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 10 && (
          <HydrolysisLesson />
        )}       

      {
        selectedLesson == 10.2 && (<HydrolysisLesson02/>)
       }

      {
        selectedLesson == 10.3 && (<HydrolysisLesson03/>)
       }
      {
        selectedLesson == 10.4 && (<HydrolysisLesson04/>)
       }

      {
        selectedLesson == 10.5 && (<HydrolysisLesson05/>)
       }

     {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 11 && (
          <HCLTitration/>
        )}     


     {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 17 && (
          <AnalysisUnknownLesson />
        )}   

      {
        selectedLesson == 17.1 && (<AnalysisUnknownLesson02/>)
       }

     {selectedLesson ==10 && isReactionTimerRunning && <ReactionTimer isRunning={isReactionTimerRunning}/>}

      <AllErrors />

      {/* {clickedModel && (
        <InfoDialogBox clickedModel={clickedModel} />
      )} */}

      {isObjectInfo && (<InfoBox clickedModel={clickedModel} />)}

      {
        selectedLesson===11.1 && (
          <HCLTitration2/>
        )
      }

      {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson === 12 && (
          <SulfamicAcidNaOHTitration/>
        )}

       {
        selectedLesson===12.1 && (
          <SulfamicAcidNaOHTitration02/>
        )
       } 

       {
        selectedLesson===12.2 && (
          <SulfamicAcidNaOHTitration03/>
        )
       }

       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===13&& (
          <MolarVolumeLesson/>
        )
       }
       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===14 && (
          <ChlorinationLesson/>
        )
       }

       {
        selectedLesson==14.1 && (<ChlorinationLesson02/>)
       }

      {
        selectedLesson==14.2 && (<ChlorinationLesson03/>)
       }
      {
        selectedLesson==14.3 && (<ChlorinationLesson04/>)
       }
       {
        selectedLesson == 14.4 && (<ChlorinationLesson05/>)
       }

       {
        selectedLesson == 15.2 && (<FlameTest02/>)
       }

       {
        selectedLesson == 20.2 && <HalogenTestLesson03/>
       }

       {/* <EndothermicReactionSummary/> */}

       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===15 && (
          <FlameTest/>
        )
       }

       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===16 && (
          <EffectOfMolecularLesson/>
        )
       }

       {selectedLesson==16.2 && <EffectOfMolecularLesson02/>}

       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===18 && (
          <PotassiumDichromateLesson/>
        )
       }

       {
        selectedLesson==18.1 && <PotassiumDichromateLesson02/>
       }

       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===19 && (
          <FehlingLessonOrganic/>
        )
       }
       {
        selectedLesson==19.1 && <FehlingLessonOrganic02/>
       }


       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===20 && (
          <HalogenTestLesson/>
        )
       }
       {
        selectedLesson==20.1 && <HalogenTestLesson02/>
       }

       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===21 && (
          <SilverNitrateTestLesson/>
        )
       }

       {
        selectedLesson==21.1 && <SilverNitrateTestLesson02/>
       }

       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===22 && (
          <BariumChlorideLesson/>
        )
       }

       {
        selectedLesson==22.1 && <BariumChlorideLesson02/>
       }
       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===23 && (
          <CarbonateIonTest/>
        )
       }

       {safetyStep === 4 &&
        isLessonStart &&
        selectedLesson===24 && (
          <ChlorineWaterLesson/>
        )
       }
       {
        selectedLesson==24.1 && <ChlorineWaterLesson02/>
       }
        <AllExplanations/>

      {selectedLesson==14.4 && [144].includes(lessonStep) && <ReactionTimer right={'30%'} isRunning={true} onSkip={()=>{setLessonStep(145)}} onFinishReverse={()=>{setLessonStep(145)}}/>}

      {selectedLesson==10.5 && [98].includes(lessonStep) && <ReactionTimer right={'40%'} isRunning={true} onSkip={()=>{setLessonStep(99)}} onFinishReverse={()=>{setLessonStep(99)}}/>}

      {selectedLesson==10.5 && [103,104].includes(lessonStep) && <ReactionTimer right={'40%'} reverseBoolean={false} isRunning={true} stopTime={51}
      onClose={()=>{setLessonStep(104)}} speedUpBoolean={true} top={"5"}/>}

      {selectedLesson==10.5 && [110].includes(lessonStep) && <ReactionTimer right={'40%'} reverseBoolean={false} isRunning={true} stopTime={81}
      onClose={()=>{setLessonStep(111)}} speedUpBoolean={true} top={"5"}/>}

      {selectedLesson==10.5 && [117].includes(lessonStep) && <ReactionTimer right={'40%'} reverseBoolean={false} isRunning={true} stopTime={594}
      onClose={()=>{setLessonStep(118)}} speedUpBoolean={true} top={"5"}/>}

      {selectedLesson==16.2 && [32].includes(lessonStep) && <ReactionTimer right={'40%'} isRunning={true} onSkip={()=>{setLessonStep(33)}} onFinishReverse={()=>{setLessonStep(33)}}/>}

      {selectedLesson==16.2 && [37,38].includes(lessonStep) && <ReactionTimer right={'40%'} reverseBoolean={false} isRunning={true} stopTime={45}
      onClose={()=>{setLessonStep(38)}} speedUpBoolean={true} top={"5"}/>}

      {selectedLesson==16.2 && [43,44].includes(lessonStep) && <ReactionTimer right={'40%'} reverseBoolean={false} isRunning={true} stopTime={30}
      onClose={()=>{setLessonStep(44)}} speedUpBoolean={true} top={"5"}/>}

      {selectedLesson==16.2 && [49,50].includes(lessonStep) && <ReactionTimer right={'40%'} reverseBoolean={false} isRunning={true} stopTime={10}
      onClose={()=>{setLessonStep(50)}} speedUpBoolean={true} top={"5"}/>}



      {!isExplanationOpen && showErrorMsgNo ==0 && <SelectedObjectButton/> }   

      {selectedLesson==20.1 && [17].includes(lessonStep) && <ReactionTimer right={'40%'} reverseBoolean ={true} isRunning={true} 
      onSkip={()=>{setLessonStep(18)}} speedUpBoolean={false} top={"5"} onFinishReverse={() => {setLessonStep(18)}}/>}

      {selectedLesson==20.1 && [20].includes(lessonStep) && <ReactionTimer right={'40%'} reverseBoolean ={true} isRunning={true} 
      onSkip={()=>{setLessonStep(21)}} speedUpBoolean={false} top={"5"} left={"15%"} onFinishReverse={() => {setLessonStep(21)}}/>}

      {isTouchDevice && showMobilePourButton && !mobilePour && (
        <MobileDialogBox
          button1Text="Pour"
          onbtnClick={() => {
            setMobilePour(true)
          }}
          />
        )}

     {/* <FillBeakerBox/> */}

        {/* <ApparatusOverview
          title="Apparatus Overview"
          apparatusItems={[
            {
              id: "round-bottom-flask",

              name: "Round-bottom Flask",

              modelName:
                "round-bottom-flask",

              imagePath:
                "./round-bottom-flask.webp",

              description:
                "Used to heat liquids evenly during chemical reactions and distillation.",
            },

            {
              id: "volumetric-flask",

              name: "Volumetric Flask",

              modelName:
                "volumetric-flask",

              imagePath:
                "./volumetric-flask.webp",

              description:
                "Used to prepare an accurate volume of a solution.",
            },

            {
              id: "conical-flask",

              name: "Conical Flask",

              modelName:
                "conical-flask",

              imagePath:
                "./conical-flask.webp",

              description:
                "Used for mixing liquids without spilling during reactions.",
            },

            {
              id: "measuring-cylinder",

              name: "Measuring Cylinder",

              modelName:
                "measuring-cylinder",

              imagePath:
                "./measuring-cylinder.webp",

              description:
                "Used to measure the volume of liquids.",
            },

            {
              id: "burette",

              name: "Burette",

              modelName:
                "burette",

              imagePath:
                "./burette.webp",

              description:
                "Used to add precise volumes of liquid during titration.",
            },
          ]}
          onSelectApparatus={(apparatus) => {
            console.log(
              "Selected apparatus:",
              apparatus.modelName
            )
          }}
        />      */}
                {/* <ChlorinationSummary/> */}
        {/* {<SulfamicSummary/>} */}
        {/* <HCLTitrationSummary/> */}
       {/* <HessReactionOneResults/> */}
        {/* <ExothermicReactionSummary/>         */}
        {/* {<MolarVolumeResults/>} */}
       {/* {<HessCalculationStep25/>} */}
       {/* <TitreValueRecorded/> */}

       {/* <MolarVolumeSummary/> */}
        {showConfirmAnotherLesson && <ConfirmResetLesson button1Text={"Yes"} button2Text={"No"} text="Do You Want To Choose Another Lesson"/>}
       {showFeedBackForm && <FeedbackForm onSkip={()=>{setShowFeedBackForm(false)}} onSubmit={()=>{setShowFeedBackForm(false)}}/>}
      {/* {<FeedbackForm/>}  */}
      {/* <Loader01/> */}
      {showError && <ErrorBox />}
        {/* <HydrolysisSummary/>  */}

    </>
  )
}

export default UI