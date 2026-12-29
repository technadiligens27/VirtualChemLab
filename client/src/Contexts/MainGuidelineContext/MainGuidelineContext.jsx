import { createContext, useState ,useRef, useContext} from "react"

export const MainGuidelineContext = createContext()

export const MainGuidelineProvider = ({ children }) => {
  const [isMainGuideline, setIsMainGuideline] = useState(true)
  const [selectedMainGuideline, setSelectedMainGuideline] = useState(1)

  const [showArrrowChair, setShowArrowChair] = useState(true)
  const [showNormalBeakerArrow, setShowNormalBeakerArrow] = useState(false)
  const [showGogglesArrow, setshowGogglesArrow] = useState(false)
  const [showLeftGloveArrow, setShowLeftGloveArrow] = useState(false)
  const [showRightGloveArrow, setShowRightGloveArrow] = useState(false)
  const [showConicalArrow, setShowArrowConicalArrow] = useState(false)
  const [showSpoonArrow, setShowSpoonArrow] = useState(false);
  const [showPolystereneArrow,setShowPolystereneArrow] = useState(false)

  const [showLessonMenu, setShowLessonMenu] = useState(false)
  const [selectedLesson, setSelectedLesson] = useState(null)

  const [lessonStep, setLessonStep] = useState(null)
  const [isLessonStart, setIsLessonStart] = useState(false)

  const [showErrorMsgNo, setShowErrorMsgNo] = useState(0)
  const [safetyStep, setSafetyStep] = useState(0)

  const [showRedLitmusArrow, setShowRedLitmusArrow] = useState(false)
  const [isTutorialMode, setIsTutorialMode] = useState(null)

  const [showSaltContainerArrow, setShowSaltContainerArrow] = useState(false);
  const [showTestube01Arrow,setShowTestube01Arrow] = useState(false)

  const [showDropperArrow,setShowDropperArrow] = useState(false);

  const [showPottasiumCarbonateArrow,setShowPottasiumCarbonateArrow] = useState(false)

  const [labResetKey, setLabResetKey] = useState(0)
  const labResetVersionRef = useRef(0);

  const [showBalanceArrow,setShowBalanceArrow] = useState(false)

  const [showBuretteArrow,setShowBuretteArrow] = useState(false);

  const [showThermometerArrow,setShowThermometerArrow] = useState(false);
  const [showVolumetricArrow,setShowVolumetricArrow] = useState(false);

  const [showVolumetricFlaskArrow,setShowVolumetricFlaskArrow] = useState(false)  

  const [showFunnelArrow, setShowFunnelArrow] = useState(false);

  const [showNaOHBBottleArrowRef,setShowNaOHBBottleArrowRef] = useState(false)

  const [showSulfamicArrow,setShowSulfamicArrow] = useState(false);
  const [showMethyArrow,setShowMethylArrow] = useState(false);

  const [showBuretteClampArrow,setShowBuretteClampArrow] = useState(false);

  const [showPotassiumHydrogenCarbonateArrow,setShowPotassiumHydrogenCarbonateArrow] = useState(false);
  const [showBoilingTube01Ref,setShowBoilingTube01Ref] = useState(false);

  const [showMeasuringCylinderArrow,setShowMeasuringCylinderArrow] = useState(false)
  const [showMeasuringCylinder50Arrow,setShowMeasuringCylinder50Arrow] = useState(false)

  const [showTestube03Arrow,setShowTestube03Arrow] = useState(false)
  const [showBromobutaneArrow,setshowBromobutaneArrow] = useState(false);

  const [showSeparatingFunnelArrow,setShowSeparatingFunnel] = useState(false);

  const [showHeatingMantleArrow,setShowHeatingMantleArrow] = useState(false);
  const [showCondensorArrow,setShowCondensorArrow] = useState(false)

  const [showTestube02Arrow,setShowTestube02Arrow] = useState(false);
  const [showGraduatedPippeteArrow,setShowGraduatedPippeteArrow] = useState(false);

  const [showHeatingMatArrow,setShowHeatingMatArow] = useState(false)

  const [isExplanationOpen,setIsExplanationOpen] = useState(false)

  const [showBunsenBurnerArrow,setShowBunsenBurnerArrow] = useState(false);
  const [showNichromeWireArrow,setShowNichromeWireArrow] = useState(false);

  const [showSummary,setShowSummary] = useState(false);
  const [showResult,setShowResult] = useState(false);

  const [showApparatus,setShowApparatus] = useState(false);
  const [showKettleArrow,setShowKettleArow] = useState(false);

  const [showIodobutaneArrow,setShowIodobutaneArrow] = useState(false);
  const [showPipetteArrow,setShowPipetteArrow] = useState(false);

  const [showChlorobutaneArrow,setShowChlorobutaneRef] = useState(false);

  const [showTestube04Arrow,setShowTestube04Arrow] = useState(false)
  const [showTestube05Arrow,setShowTestube05Arrow] = useState(false)
  const [showTestube06Arrow,setShowTestube06Arrow] = useState(false)

  const [showAmmoniaBottleArrow,setShowAmmoniaBottleArrow] = useState(false)



  const resetLessonGuidelines = () => {
    labResetVersionRef.current += 1
    setLabResetKey(labResetVersionRef.current)
    // Stop the current lesson
    setSelectedLesson(null)
    setLessonStep(null)
    setIsLessonStart(false)

    // Remove error messages
    setShowErrorMsgNo(0)

    // Reset lesson safety step
    setSafetyStep(4)

    // Hide all arrows
    setShowArrowChair(false)
    setShowNormalBeakerArrow(false)
    setshowGogglesArrow(false)
    setShowLeftGloveArrow(false)
    setShowRightGloveArrow(false)
    setShowArrowConicalArrow(false)
    setShowSpoonArrow(false)
    setShowRedLitmusArrow(false)
    setShowSaltContainerArrow(false)

    // Open the lesson menu
    setIsMainGuideline(true)
    setSelectedMainGuideline(5)
    setShowLessonMenu(true)
    setIsTutorialMode(true);
    setShowTestube01Arrow(false);
    setShowDropperArrow(false);
    setshowBromobutaneArrow(false);
    setShowSummary(false);
    setShowResult(false);
    setShowApparatus(false);
    setShowKettleArow(false);
    setShowIodobutaneArrow(false);
    setShowPipetteArrow(false);

    setShowTestube04Arrow(false)
    setShowTestube05Arrow(false)
    setShowTestube06Arrow(false)

    setShowAmmoniaBottleArrow(false)
    // Restart interaction components
    
  }

  return (
    <MainGuidelineContext.Provider
      value={{
        isMainGuideline,
        setIsMainGuideline,

        selectedMainGuideline,
        setSelectedMainGuideline,

        showArrrowChair,
        setShowArrowChair,

        showLessonMenu,
        setShowLessonMenu,

        selectedLesson,
        setSelectedLesson,

        lessonStep,
        setLessonStep,

        isLessonStart,
        setIsLessonStart,

        showNormalBeakerArrow,
        setShowNormalBeakerArrow,

        showErrorMsgNo,
        setShowErrorMsgNo,

        showGogglesArrow,
        setshowGogglesArrow,

        showLeftGloveArrow,
        setShowLeftGloveArrow,

        showRightGloveArrow,
        setShowRightGloveArrow,

        showRedLitmusArrow,
        setShowRedLitmusArrow,

        safetyStep,
        setSafetyStep,

        isTutorialMode,
        setIsTutorialMode,

        showConicalArrow,
        setShowArrowConicalArrow,

        showSpoonArrow,
        setShowSpoonArrow,

        showSaltContainerArrow,
        setShowSaltContainerArrow,

        labResetKey,
        setLabResetKey,

        resetLessonGuidelines,
        labResetVersionRef,

        showTestube01Arrow,
        setShowTestube01Arrow,

        showTestube03Arrow,
        setShowTestube03Arrow,

        showDropperArrow,
        setShowDropperArrow,

        showPolystereneArrow,
        setShowPolystereneArrow,

        showPottasiumCarbonateArrow,
        setShowPottasiumCarbonateArrow,

        showBalanceArrow,
        setShowBalanceArrow,

        showBuretteArrow,
        setShowBuretteArrow,

        showThermometerArrow,
        setShowThermometerArrow,

        showVolumetricArrow,
        setShowVolumetricArrow,

        showVolumetricFlaskArrow,
        setShowVolumetricFlaskArrow,

        showFunnelArrow, 
        setShowFunnelArrow,

        showNaOHBBottleArrowRef,
        setShowNaOHBBottleArrowRef,

        showSulfamicArrow,
        setShowSulfamicArrow,

        showMethyArrow,
        setShowMethylArrow,

        showBuretteClampArrow,
        setShowBuretteClampArrow,

        showPotassiumHydrogenCarbonateArrow,
        setShowPotassiumHydrogenCarbonateArrow,

        showBoilingTube01Ref,
        setShowBoilingTube01Ref,

        showMeasuringCylinderArrow,
        setShowMeasuringCylinderArrow,

        showMeasuringCylinder50Arrow,
        setShowMeasuringCylinder50Arrow,

        showBromobutaneArrow,
        setshowBromobutaneArrow,

        showSeparatingFunnelArrow,
        setShowSeparatingFunnel,

        showHeatingMantleArrow,
        setShowHeatingMantleArrow,

        showCondensorArrow,
        setShowCondensorArrow,

        showTestube02Arrow,
        setShowTestube02Arrow,

        showGraduatedPippeteArrow,
        setShowGraduatedPippeteArrow,

        isExplanationOpen,
        setIsExplanationOpen,

        showHeatingMatArrow,
        setShowHeatingMatArow,

        showBunsenBurnerArrow,
        setShowBunsenBurnerArrow,

        showNichromeWireArrow,
        setShowNichromeWireArrow,

        showSummary,
        setShowSummary,

        setShowResult,
        showResult,

        showApparatus,
        setShowApparatus,

        showKettleArrow,
        setShowKettleArow,

        showIodobutaneArrow,
        setShowIodobutaneArrow,

        showPipetteArrow,
        setShowPipetteArrow,

        showChlorobutaneArrow,
        setShowChlorobutaneRef,

        showTestube04Arrow,
        setShowTestube04Arrow,

        showTestube05Arrow,
        setShowTestube05Arrow,

        showTestube06Arrow,
        setShowTestube06Arrow,

        showAmmoniaBottleArrow,
        setShowAmmoniaBottleArrow
        

      }}
    >
      {children}
    </MainGuidelineContext.Provider>
  )
}