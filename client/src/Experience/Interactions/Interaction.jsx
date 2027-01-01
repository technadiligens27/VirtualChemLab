import { useContext, useEffect } from "react";
import ChairSlide from "./ChairSlide/ChairSlide";
import GlovesPut from "./GlovesPut/GlovesPut";
import GogglesPut from "./GogglesPut/GogglesPut";
import ClickObject from "./ClickBeaker/ClickBeaker";
import FillUpBeaker from "./FillUpBeaker/FillUpBeaker";

import { InteractionContext } from "../../Contexts/InteractionContext/InteractionContext";
import { TransformControls } from "@react-three/drei";
import PouringMode from "./PouringMode/PouringMode";
import StirMode from "./StirMode/StirMode";
import FilterFunnelController from "./FilterFunnelController/FilterFunnelController";
import AllArrows from "../../UI/AllArrows/AllArrows";
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext";
import AddSaltToSpoon from "./AddSaltToSpoon/AddSaltToSpoon";
import AddPottasiumCarobnateToSpoon from "./AddPottasiumCarobnateToSpoon/AddPottasiumCarobnateToSpoon";
import PlaceDigitalBalance from "./PlaceDigitalBalance/PlaceDigitalBalance";
import WeighTestube from "./WeighTestube/WeighTestube";
import { ModelContext } from "../../Contexts/ModelContext/ModelContext";
import BalanceReading from "./BalanceReading/BalanceReading";
import ClampBurette from "./ClampBurette/ClampBurette";
import PlaceClampInCenter from "./PlaceClampInCenter/PlaceClampInCenter";
import PlaceBeakerNearClamp from "./PlaceBeakerNearClamp/PlaceBeakerNearClamp";
import PourFromBurette from "./PourFromBurrette/PourFromBurrette";
import PlaceThermometer from "./PlaceThermometer/PlaceThermometer";
import StirModePolysterene from "./StirModePolysterene/StirModePolysterene";
import FillThermometer from "./FillThermometer/FillThermometer";
import ReleaseGasBubbles from "../ReleaseGasBubbles/ReleaseGasBubbles";
import CoverPolysterene from "../../UI/CoverPolysterene/CoverPolysterene";
import StirUsingThermometer from "../StirUsingThermometer/StirUsingThermometer";
import PipetteMode from "./PipetteMode/PipetteMode";
import FillPipette from "./FillLiquid/FIllPipette/FIllPipette";
import PipetteDroplets from "./PipetteDroplets/PipetteDroplets";
import PlaceTestubeInBeaker from "./PlaceTestubeInBeaker/PlaceTestubeInBeaker";
import VolumetricPipetteMode from "./VolumetricPipetteMode/VolumetricPipetteMode";
import PhenopthalinePourMode from "./PhenopthalinePourMode/PhenopthalinePourMode";
import FillConicalBeaker from "./FillConicalBeaker/FillConicalBeaker";
import HCLTitrationReaction from "../AllReactions/HCLTitrationReaction/HCLTitrationReaction";
import CleanBeaker from "./CleanBeaker/CleanBeaker";
import ShowBeakerPrecipitate from "./ShowBeakerPrecipitate/ShowBeakerPrecipitate";
import SwirlModel from "./SwirlModel/SwirlModel";
import AddMoreLiquid from "./AddMoreLiquid/AddMoreLiquid";
import ScaleLiquid from "./ScaleLiquid/ScaleLiquid";
import FunnelMode from "./FunnelMode/FunnelMode";
import ClampModel from "./ClampModel/ClampModel";
import InvertCylinderModel from "./InvertCylinderModel/InvertCylinderModel";
import PlaceModelCentre from "./PlaceModelCentre/PlaceModelCentre";
import ConnectDeliveryTube from "./ConnectDeliveryTube/ConnectDeliveryTube";
import PourModeDeliveryTube from "./PourModeDeliveryTube/PourModeDeliveryTube";
import CalciumCarbonateMolarReaction from "../AllReactions/CalciumCarbonateMolarReaction/CalciumCarbonateMolarReaction";
import DeliveryTubeGasRise from "./DeliveryTubeGasRise/DeliveryTubeGasRise";
import ConicalGasCloud from "./ConicalGasCoud/ConicalGasCoud";
import ChlorinationLiquidColorChange from "./ChlorinationLiquidColorChange/ChlorinationLiquidColorChange";
import AddFunnelToModel from "./AddFunnelToModel/AddFunnelToModel";
import ChlorinationSeparatingFunnelColorChange from "./ChlorinationSeparatingFunnelColorChange/ChlorinationSeparatingFunnelColorChange";
import PourFromModel from "./Pouring/PourFromModel/PourFromModel";
import ShowPowderBottomOfModel from "./ShowPowderBottomOfModel/ShowPowderBottomOfModel";
import ControlLiquidOpacityofModel from "./ControlLiquidOpacityofModel/ControlLiquidOpacityofModel";
import PouringMode02 from "./PouringMode02/PouringMode02";
import KeepBackOnTable from "./KeepBackOnTable/KeepBackOnTable";
import PlaceModelinMantle from "./PlaceModelinMantle/PlaceModelinMantle";
import AdjustClampHandle from "./AdjustClampHandle/AdjustClampHandle";
import PlaceDistillationHead from "./PlaceDistillationHead/PlaceDistillationHead";
import InsertThermometer from "./InsertThermometer/InsertThermometer";
import InsertCondensor from "./InsertCondensor/InsertCondensor";
import FillCondensor from "./FillCondensor/FillCondensor";
import HeatingMantleSurfaceColourChange from "./HeatingMantleSurfaceColourChange/HeatingMantleSurfaceColourChange";
import DistillationGasAnimation from "./DistillationGasAnimation/DistillationGasAnimation";
import PourDropletsFromModel from "./PourDropletsFromModel/PourDropletsFromModel";
import FillConicalBeaker02 from "./FillConicalBeaker02Ref/FillConicalBeaker02Ref";
import DropperPlaced from "./DropperPlaced/DropperPlaced";
import PlaceModelInBeaker from "./PlaceModelInBeaker/PlaceModelInBeaker";
import ChlorideIonReaction from "../AllReactions/ChlorideIonReaction/ChlorideIonReaction";
import ModelFocusMode from "./AllModeFocusModes/ModelFocusMode/ModelFocusMode";
import AllModeFocusModes from "./AllModeFocusModes/AllModeFocusModes";
import PlaceModelInHeatingMat from "./PlaceModelInHeatingMat/PlaceModelInHeatingMat";
import DipMode from "./DipMode/DipMode";
import BunsenFlame from "./BunsenFlame/BunsenFlame";
import MoveModelByScrolling from "./MoveModelByScrolling/MoveModelByScrolling";
import PlaceModelNearModel from "./PlaceModelNearModel/PlaceModelNearModel";
import PowderBox from "../../UI/PowderBox/PowderBox";
import ShowPowderInEmptyContainer from "./showPowderInEmptyContainer/showPowderInEmptyContainer";
import OpenAirHole from "./OpenAirHole/OpenAirHole";
import ReactionTimer from "../../UI/ReactionTimer/ReactionTimer";
import IodobutaneHydolysisReaction from "../AllReactions/IodobutaneHydolysisReaction/IodobutaneHydolysisReaction";
import PipetteRubberAnimation from "./PipetteRubberAnimation/PipetteRubberAnimation";
import ColourChangeLiquid from "./ColourChangeLiquid/ColourChangeLiquid";
import PrecipitateFall from "./PrecipitateFall/PrecipitateFall";
import InsertDeliveryTube02 from "./InsertDeliveryTube02/InsertDeliveryTube02";
import TwoLayerLiquid from "./TwoLayerLiquid/TwoLayerLiquid";

const Interaction = () => {
  const {
    isFillUpBeaker,selectedRightHand,selectedLeftHand,fillBeakerHand,setIsDragging,isStirMode,isAddSalt,
    setIsAddSalt,isPottasiumCarobnateInSpoon,isBalancePlaced,isWeighTestube,isBuiretteClamped,
    setIsBuiretteClamped,isClampInCenter,isBeakerNearClamp,isPlaceThermometer,isPlacePolysterene,
     mainThermometerRef,setIsPolystereneStirMode,isPolystereneStirMode,showBubbles,isPolystereneCovered,setIsPolystereneCovered,
     isPotassiumHydrogenCarbonateInSpoon,isPipetteMode,fillPippette,pipetteDroplet,setFillPipette,TestubeInBeaker,setTestubeInBeaker,
     testubesInBeaker,isVolumetricPipetteMode,setIsVolumetricPipetteMode,setPourFromVolumetricPipette,isPhenopthalinePourMode
    ,showHCLTitrationReaction,isCleanBeaker,setIsCleanBeaker,isSulfamicInSpoon,isFillToMark,isFunnelMode,isClampTestube,
    isInvertCylinder,isModelCentre,setIsModelCentre,isDeliveryTubeConnected,setIsDeliveryTubeConnected,
    isPourModeDeliveryTube,setIsPourModeDeliveryTube,isMolarVolumeReaction,isAddFunnelToMode,isPotassiumTransferred,isPlaceInMantle,
    isAddDistillationHead,isInsertThermometer,isInsertCondensor,isFillCondensor,setIsFillCondensor,isMantleTurnedOn,isDropperPlaced,
    isAddWarmWater,isPlaceModelInBeaker,isChlorideIonReaction,isExplanationOpen,setIsExplanationOpen,isModelInHeatingMat,isDipMode,
    showBunsenFlame,showPowderBox,showPowderInContainer,isAddLiquid,isInsertTubesInBeaker,isDeliveryTube02
  } = useContext(InteractionContext);

  const {testube01Ref,testube02Ref,digitalBalanceRef,normalBeakerRef,mainPolystereneRef,iodobutaneBottleRef,
          bromobutaneBottleRef,testube03Ref,chlorobutaneBottleRef,testube04Ref,testube05Ref,testube06Ref,volumetricRef,
        conicalBeakerRef,phenopthalineBottleRef,mainBuiretteRef,funnelRef,methylBottleRef,
        naohBottleRef,boilingTube01Ref,conicalBeakerRef02,seperatingFunnelRef,graduatedBeakerRef,roundBeakerRef,
        tableConicalPos,heatingMantleRef,condensorRef,pipetteRef,graduatedPipetteRef,waterBottleRef,heatingMatRef,
        bunsenBurnerRef,nichromeWireRef,powderContainer,kettleRef,testubeRack01Ref,testube07Ref,ammoniaBottleRef
      } = useContext(ModelContext)

  const {lessonStep,isTutorialMode,safetyStep,setLessonStep,selectedLesson} = useContext(MainGuidelineContext)

  // useEffect(()=>{
  //   console.log("fillPippette:",fillPippette)
  // },[fillPippette])


  const clickBeakerOption=()=>{
    if(isTutorialMode){
      if(!(safetyStep ===1 || safetyStep ===2 || safetyStep ===3)){
      return <ClickObject/>
    }
    }else{
      return <ClickObject/>
    }
    
  }

  useEffect(()=>{
    console.log('selectedLeftHand:',selectedLeftHand);
    console.log('selectedRightHand:',selectedRightHand);

  },[isPlacePolysterene,isPolystereneStirMode,selectedLeftHand,selectedRightHand])

useEffect(() => {
  const handleKeyDown = (event) => {
    if ( event.key.toLowerCase() === "p" && (
      (selectedLesson === 14.3 && [107].includes(lessonStep))
      )
   ) {
      setIsFillCondensor(true)
    }
  }
  window.addEventListener("keydown",handleKeyDown)
  return () => {
    window.removeEventListener("keydown",handleKeyDown)
  }
}, [selectedLesson,lessonStep])

useEffect(()=>{
  console.log("fill Pipette2:",fillPippette)
  console.log("lessonStep:",lessonStep)
  console.log("selectedLesson:",selectedLesson)
},[fillPippette,lessonStep,selectedLesson])

  return (
    <>
      <GogglesPut/>
      <ChairSlide/>
      <GlovesPut/>
      {clickBeakerOption()}
      <FilterFunnelController/>
      <AllArrows/>
      <AllModeFocusModes/>

      {/* {selectedLeftHand?.name==="main-testube-02" && <ChlorideIonReaction modelRef={testube02Ref}/>} */}
        
      {isAddSalt && <AddSaltToSpoon/>}      
      {isPottasiumCarobnateInSpoon && <AddPottasiumCarobnateToSpoon/>}
      {isPotassiumHydrogenCarbonateInSpoon && <AddPottasiumCarobnateToSpoon/>}
      {isSulfamicInSpoon && <AddPottasiumCarobnateToSpoon/>}

      {isBalancePlaced && <PlaceDigitalBalance/>}
      {isWeighTestube && ([8,9,12].includes(selectedLesson)) &&<WeighTestube testubeRef={testube01Ref}/>}
      {isWeighTestube && ([13].includes(selectedLesson)) &&<WeighTestube testubeRef={testube03Ref}/>}

      {/* {selectedLeftHand &&selectedRightHand && (<PouringMode hand={"right"}/>)} */}
      {/* {selectedLeftHand &&selectedRightHand && (<PouringMode hand={'left'}/>)} */}
      {selectedLesson===8  && [40,17].includes(lessonStep) && <BalanceReading  balanceRef={digitalBalanceRef} isWeighTestube={isWeighTestube} finalMass={24.7}/>}

      {selectedLesson===9 &&  [14,35.5].includes(lessonStep)  &&  <BalanceReading   balanceRef={digitalBalanceRef}  isWeighTestube={isWeighTestube} finalMass={25.67}/>}

      {selectedLesson===12 && lessonStep===6 && <BalanceReading   balanceRef={digitalBalanceRef}  isWeighTestube={isWeighTestube} finalMass={21.72}/>}

      {selectedLesson===12 && (lessonStep===13 || lessonStep===14)  && <BalanceReading   balanceRef={digitalBalanceRef}  isWeighTestube={isWeighTestube} finalMass={24.22}/>}

      {selectedLesson===13 && lessonStep==24 && <BalanceReading   balanceRef={digitalBalanceRef}  isWeighTestube={isWeighTestube} finalMass={21.77}/>}

      {selectedLesson===13 && lessonStep==31 &&  <BalanceReading   balanceRef={digitalBalanceRef}  isWeighTestube={isWeighTestube} finalMass={21.72}/>}

      {isBuiretteClamped &&  <ClampBurette/>}
      
      {selectedLesson ==14.1 && isClampInCenter && <PlaceClampInCenter clampYOffset={6} 
        clampXScale = {0.8}
        clampYScale = {0.8}
        clampZScale = {0.8}/>
      }

      {selectedLesson ==14.2 && isClampInCenter && <PlaceClampInCenter      
        clampYOffset={6.5} 
        clampXScale = {0.8}
        clampYScale = {0.8}
        clampZScale = {0.8}
        clampScale={0.8}  />
      }

      {selectedLesson ==14.3  && lessonStep < 106.1   && isClampInCenter && <PlaceClampInCenter 
      
        clampYOffset={6.5} 
        clampXScale = {0.8}
        clampYScale = {0.8}
        clampZScale = {0.8}
        clampScale={0.8}  />} 

      {selectedLesson ==14.3  && lessonStep >= 106.1  && isClampInCenter && <PlaceClampInCenter 
      
        clampYOffset={6.5} 
        clampXOffset={-7}
        clampZOffset={4}
        clampXScale = {0.8}
        clampYScale = {0.8}
        clampZScale = {0.8}
        clampScale={0.8}
         mobileClampXOffset ={-8.5}  />} 


      {/* {selectedLesson ==14.3 && lessonStep>=100 && isClampInCenter && <PlaceClampInCenter 
      
        clampYOffset={6.5} 
        clampZOffset={3.5}
        clampXScale = {0.9}
        clampYScale = {0.8}
        clampZScale = {0.8}
        clampScale={0.8}  />}            */}

      {selectedLesson !==13 && selectedLesson !==14.1 && selectedLesson !==14.2 && isClampInCenter && <PlaceClampInCenter/>}
      {selectedLesson ===13 && isClampInCenter && <PlaceClampInCenter clampXOffset = {-5}/>}

      {selectedLesson!==15 && selectedRightHand?.name==='main-normal-beaker' &&isBeakerNearClamp && <PlaceBeakerNearClamp  xOffset={0.6} heightOffset ={-4} scaleOffset={0.45} beakerRef={normalBeakerRef}/>}
      {selectedRightHand?.name==='main-Conical-Flask' && isBeakerNearClamp && <PlaceBeakerNearClamp  xOffset={0.3} heightOffset ={-4} scaleOffset={0.45} beakerRef={conicalBeakerRef}/>}


      {(selectedLeftHand?.name==='main-normal-beaker' || selectedRightHand?.name==='main-normal-beaker') && isPlacePolysterene
         && isPlaceThermometer && <PlaceThermometer beakerParentRef={normalBeakerRef} beakerRef={mainPolystereneRef}/>}

      {(selectedLeftHand?.name==='main-normal-beaker' || selectedRightHand?.name==='main-normal-beaker') 
         && isPlaceThermometer && <PlaceThermometer  beakerRef={normalBeakerRef}/>}   

      {isPolystereneStirMode && (selectedLeftHand?.name === 'main-normal-beaker' ||  selectedRightHand?.name === 'main-normal-beaker')
       && isPlacePolysterene && <StirModePolysterene heightOffset={2}/>}   

       {selectedLesson ===8 && lessonStep===36 && <FillThermometer amount={0.522574}/>} 

       {selectedLesson ===9 && lessonStep===32 && <FillThermometer amount={0.406325}/>} 

       {showBubbles && <ReleaseGasBubbles modelRef={mainPolystereneRef}/>}  
       {selectedLesson==21 && lessonStep==14 && <ReleaseGasBubbles modelRef={testube03Ref}  riseDistance={1} sidewaysMovement={0.0} loopTimes={2} bubblePercentage={70}/>}
       {selectedLesson==22 && lessonStep==14 && <ReleaseGasBubbles modelRef={testube03Ref}  riseDistance={1} sidewaysMovement={0.0} loopTimes={2} bubblePercentage={70}/>}
       {selectedLesson==23 && lessonStep>=12 && <ReleaseGasBubbles modelRef={testube03Ref}  riseDistance={1} sidewaysMovement={0.0} loopTimes={2} bubblePercentage={80} bubbleZSpread={0.05}/>}
       {selectedLesson==23 && lessonStep>=12 && <ReleaseGasBubbles modelRef={testube07Ref}  riseDistance={1} sidewaysMovement={0.0} loopTimes={2} bubblePercentage={20} bubbleZSpread={0.05}/>}



       {isPolystereneCovered && <CoverPolysterene/>}

       {isPolystereneStirMode && (selectedLeftHand?.name === 'main-normal-beaker' ||  selectedRightHand?.name === 'main-normal-beaker')
       && isPlacePolysterene && <StirUsingThermometer/>}

       {(selectedLeftHand?.name === "iodobutane-bottle" && selectedRightHand?.name === "pipette") && isPipetteMode &&
       <PipetteMode pipetteModeRef={pipetteRef} modelRef={iodobutaneBottleRef} modelRefScale={0.7} pipetteModeRefScale={1}  yOffset={2.5}
  />}
      
       {(selectedLeftHand?.name === "main-testube-01" && selectedRightHand?.name === "pipette") &&
        isPipetteMode &&<PipetteMode pipetteModeRef={pipetteRef} modelRef={testube01Ref} yOffset={3} xOffset={-0.2} pipetteModeRefScale={1.2} modelRefYRotation={0.7}/>}

        {(selectedLeftHand?.name === "main-testube-02" && selectedRightHand?.name === "pipette") &&
        isPipetteMode &&<PipetteMode pipetteModeRef={pipetteRef} modelRef={testube02Ref} yOffset={3} xOffset={-0.2} 
        pipetteModeRefScale={1.2} modelRefYRotation={0.7}    />}

         {(selectedLeftHand?.name === "main-testube-03" && selectedRightHand?.name === "pipette") &&
        isPipetteMode &&<PipetteMode modelRefYRotation={0.7} pipetteModeRef={pipetteRef} modelRef={testube03Ref} yOffset={3} xOffset={-0.2} pipetteModeRefScale={1.2}/>}

       {(selectedLeftHand?.name === "bromobutane-bottle" && selectedRightHand?.name === "pipette") && isPipetteMode && 
       <PipetteMode  modelRef={bromobutaneBottleRef} pipetteModeRef={pipetteRef} modelRefScale={0.7} pipetteModeRefScale={1}  yOffset={2.5}/>}

        {(selectedLeftHand?.name === "chlorobutane-bottle" && selectedRightHand?.name === "pipette") && isPipetteMode &&
        <PipetteMode pipetteModeRef={pipetteRef} modelRef={chlorobutaneBottleRef}  modelRefScale={0.7} pipetteModeRefScale={1}  yOffset={2.5}/>}

        {(selectedLeftHand?.name === "ammonia-bottle" && selectedRightHand?.name === "pipette") && isPipetteMode &&
        <PipetteMode pipetteModeRef={pipetteRef} modelRef={ammoniaBottleRef}  modelRefScale={0.7} pipetteModeRefScale={1}  yOffset={2.5}/>}


       {![10.2,16,17,18,19,20,20.1,20.2,21,21.1,22,22.1,23,23.1,24,24.1].includes(selectedLesson) && fillPippette && isPipetteMode && (<FillPipette/>)} 
       {[10.2,16].includes(selectedLesson) && fillPippette && isPipetteMode && (<FillPipette amount={10}/>)} 
       {[17,18].includes(selectedLesson) && fillPippette && isPipetteMode && (<FillPipette amount={25} color="#D9822B" opacity={0.35}/>)} 
       {[19].includes(selectedLesson) && fillPippette && isPipetteMode && (<FillPipette amount={25} color="#0057B8" opacity={0.35}/>)} 
       {[20,20.1,20.2,21,21.1,22,22.1,23,23.1,24,24.1].includes(selectedLesson) && fillPippette && isPipetteMode && (<FillPipette amount={25} color="#ffffff" opacity={0.75}/>)} 

      {![17,18,19,20,20.1,20.2,21,21.1,22,22.1,23,23.1,24,24.1].includes(selectedLesson) && pipetteDroplet && <PipetteDroplets/>}

      {testubesInBeaker.tube1 && <PlaceTestubeInBeaker testubeRef={testube01Ref} hand="right" xPos={-1}            scale={0.8} />}
      {testubesInBeaker.tube2 && <PlaceTestubeInBeaker testubeRef={testube02Ref} hand="right" xPos={0}             scale={0.8} />}
      {testubesInBeaker.tube3 && <PlaceTestubeInBeaker testubeRef={testube03Ref} hand="right" xPos={1}             scale={0.8} />}
      {testubesInBeaker.tube4 && <PlaceTestubeInBeaker testubeRef={testube04Ref} hand="right" xPos={-2}  zPos={-1.5} scale={0.8} />}
      {testubesInBeaker.tube5 && <PlaceTestubeInBeaker testubeRef={testube05Ref} hand="right" xPos={0}  zPos={-1.5} scale={0.8} />}
      {testubesInBeaker.tube6 && <PlaceTestubeInBeaker testubeRef={testube06Ref} hand="right" xPos={-1}   zPos={-1.5}scale={0.8} />}

      {isInsertTubesInBeaker && selectedLesson==10.3 && <PlaceTestubeInBeaker testubeRef={testube01Ref} hand="right" xPos={-1} scale={0.8} /> }


      {isVolumetricPipetteMode && selectedLeftHand?.name === 'volumetric-pipette' && selectedRightHand?.name === 'main-normal-beaker' &&
        <VolumetricPipetteMode modelRef={normalBeakerRef} modelScale ={ 0.5} pipetteScale = {0.4}  modelYOffset={-1.5}/>
      }
      {isVolumetricPipetteMode && selectedLeftHand?.name === 'volumetric-pipette' && selectedRightHand?.name === 'volumetric-flask' &&
        <VolumetricPipetteMode  yOffset={3.5} modelRef={volumetricRef} modelScale ={ 0.6} pipetteScale = {0.3} decreaseAmount={0.2}  modelYOffset={-1.3}
         mobilePipetteScale={0.3} mobileModelYOffset={-0.5}
        />
      }
      {isVolumetricPipetteMode && selectedLeftHand?.name === 'volumetric-pipette' && selectedRightHand?.name === 'main-Conical-Flask' &&
        <VolumetricPipetteMode  yOffset={3} modelRef={conicalBeakerRef} modelScale ={ 0.5} pipetteScale = {0.4}  modelYOffset={-1.5}/>
      }

      {isVolumetricPipetteMode && selectedLeftHand?.name === 'volumetric-pipette' && selectedRightHand?.name === 'NaOH-bottle' &&
        <VolumetricPipetteMode  yOffset={3} modelRef={naohBottleRef} modelScale ={ 0.5} pipetteScale = {0.4}  modelYOffset={-2}/>
      }

      {
       selectedLeftHand?.name==="phenopthaline-dropper-bottle" && isPhenopthalinePourMode && <PhenopthalinePourMode modelRef={phenopthalineBottleRef} otherModelRef={conicalBeakerRef}/>
      }

      {
       selectedLeftHand?.name==="methyl-dropper-bottle" && isPhenopthalinePourMode && <PhenopthalinePourMode modelRef={methylBottleRef} otherModelRef={conicalBeakerRef}/>
      }

      {/* {showHCLTitrationReaction && <HCLTitrationReaction modelRef={conicalBeakerRef}/>} */}
      {isCleanBeaker && selectedRightHand?.name==="main-Conical-Flask" && <CleanBeaker
        modelRef={conicalBeakerRef}
        onDone={() => setIsCleanBeaker(false)}
      />}

      {selectedLesson === 12 &&
        lessonStep === 20 && (
          <ShowBeakerPrecipitate
            modelRef={
              normalBeakerRef
            }
            fullOpacity={1}
            duration={4}
          />
        )}


      {selectedLesson ===12.1 && (lessonStep ===32 || lessonStep===38) && <SwirlModel modelRef={normalBeakerRef} useTargetSwirls={true}/> }

      {selectedLesson ===14 && lessonStep ===15 && <SwirlModel modelRef={conicalBeakerRef02} useTargetSwirls={true} targetSwirls={3}/> }
      {selectedLesson ===14 && lessonStep ===17 && <SwirlModel modelRef={conicalBeakerRef02} useTargetSwirls={true} targetSwirls={3}/> }
      {selectedLesson ===14 && lessonStep ===21 && <SwirlModel modelRef={conicalBeakerRef02} useTargetSwirls={true} targetSwirls={3}/> }
      {selectedLesson ===14.1 && lessonStep == 32 && <SwirlModel modelRef={conicalBeakerRef02} useTargetSwirls={true} targetSwirls={3}/> }
      {selectedLesson ===14.1 && [53,56].includes(lessonStep) && <SwirlModel modelRef={seperatingFunnelRef} useTargetSwirls={true} targetSwirls={3}/> }
      {selectedLesson ===14.2 && [72,76].includes(lessonStep) && <SwirlModel modelRef={seperatingFunnelRef} useTargetSwirls={true} targetSwirls={5}/> }
      {selectedLesson ===14.3 && [92].includes(lessonStep) && <SwirlModel modelRef={conicalBeakerRef02} useTargetSwirls={true} targetSwirls={5}/> }
      {selectedLesson ===15 && [13].includes(lessonStep) && <SwirlModel modelRef={normalBeakerRef} useTargetSwirls={true} targetSwirls={3}/>};

      {selectedLesson ===17.1 && [16].includes(lessonStep) && <SwirlModel modelRef={testube01Ref} useTargetSwirls={true} targetSwirls={3}/>};
      {selectedLesson ===17.1 && [19].includes(lessonStep) && <SwirlModel modelRef={testube02Ref} useTargetSwirls={true} targetSwirls={3}/>};
      {selectedLesson ===17.1 && [22].includes(lessonStep) && <SwirlModel modelRef={testube03Ref} useTargetSwirls={true} targetSwirls={3}/>};

      {selectedLesson ===24.1 && [26].includes(lessonStep) && <SwirlModel modelRef={testube01Ref} useTargetSwirls={true} targetSwirls={3}/>};
      {selectedLesson ===24.1 && [26].includes(lessonStep) && <SwirlModel modelRef={testube02Ref} useTargetSwirls={true} targetSwirls={3}/>};
      {selectedLesson ===24.1 && [26].includes(lessonStep) && <SwirlModel modelRef={testube03Ref} useTargetSwirls={true} targetSwirls={3}/>};

      {selectedLesson===12.1 && lessonStep===43 && <ScaleLiquid modelRef={volumetricRef} finalLiquidAmount={1}/>}

      {selectedLesson == 24.1 && lessonStep >= 27 && (
        <>
          <TwoLayerLiquid
            modelRef={testube01Ref}
            bottomColor="#F8F6D8"
            topColor="#E88A20"
            layerSplit={0.75}
          />

          <TwoLayerLiquid
            modelRef={testube02Ref}
            bottomColor="#D4E56A"
            topColor="#FFFFFF"
            layerSplit={0.75}

          />

          <TwoLayerLiquid
            modelRef={testube03Ref}
            bottomColor="#D4E56A"
            topColor="#FFFFFF"
            layerSplit={0.75}
            startDelay={2}

          />
        </>
      )}


      {selectedLeftHand?.name==="main-buirette"&& isFunnelMode && <FunnelMode 
        modelRef={mainBuiretteRef} 
        funnelRef={funnelRef} 
        modelScale ={0.6}
        modelYOffset={-1}
        funnelYOffset={0.5}
        hand={'left'}
        />
      }    
 
      {selectedLesson==13 && isClampTestube && <ClampModel modelRef={boilingTube01Ref} modelScale={0.8} hand={"left"}/>}
      {selectedLesson==14.1 && isClampTestube && <ClampModel modelRef={seperatingFunnelRef} clampYOffset={-1} clampScale={0.8}  modelScale={0.85} hand={"right"}/>}
      {[14.2,14.3].includes(selectedLesson) && isClampTestube && <ClampModel modelRef={seperatingFunnelRef} clampYOffset={-1} clampScale={0.8}  modelScale={0.85} />}
      {/* {selectedLesson==14.3 && isClampTestube && <ClampModel modelRef={seperatingFunnelRef} clampYOffset={-1} clampScale={0.8}  modelScale={0.85} />} */}

      { isInvertCylinder && (<InvertCylinderModel/>)} 
      {selectedLesson==13 && isModelCentre && (<PlaceModelCentre modelRef={normalBeakerRef}/>)}
      {selectedLesson==14.1 && isModelCentre && (<PlaceModelCentre  modelYScale={0.8} modelXScale={0.9} modelXOffset={-0.2} modelRef={normalBeakerRef}/>)}
      {selectedLesson==14.2 && lessonStep<83 && isModelCentre && (<PlaceModelCentre  modelYScale={0.8} modelXScale={0.9} modelXOffset={0.6} modelRef={normalBeakerRef}/>)}
      {[14.2,14.3].includes(selectedLesson) && lessonStep>=83 && lessonStep<98 && isModelCentre &&
       (<PlaceModelCentre  modelYScale={0.8} modelXScale={0.9} modelXOffset={-0.3} modelZOffset={0} modelRef={conicalBeakerRef02}/>)}

      {selectedLesson==10.5 && isModelCentre && (<PlaceModelCentre modelXScale = {1.3} modelXOffset={-1} modelRef={normalBeakerRef}/>)}
      {selectedLesson==16.2 && isModelCentre && (<PlaceModelCentre modelXScale = {1.3} modelXOffset={-1} modelRef={normalBeakerRef}/>)}

      {/* {selectedLesson==14.3 && lessonStep>=85 && lessonStep<98 &&  isModelCentre && (<PlaceModelCentre  modelYScale={0.8} modelXScale={0.9} modelXOffset={-0.3} modelZOffset={0} modelRef={conicalBeakerRef02}/>)} */}
      {selectedLesson==14.3 && lessonStep>=98 && lessonStep<106.1 &&isModelCentre && (<PlaceModelCentre modelZScale={0.8}  modelYScale={0.9} modelXScale={0.8} modelXOffset={-0.1} modelZOffset={2.5} 
       modelRef={heatingMantleRef}/>)}

      {[14.3,14.4].includes(selectedLesson) && lessonStep>=106.1 && isModelCentre && (<PlaceModelCentre modelZScale={0.8}  modelYScale={0.9} modelXScale={0.8} modelXOffset={-5} modelZOffset={2.5}
        modelRef={heatingMantleRef}  mobileModelXOffset={-7}/>)}

      {selectedLesson==14.3 && lessonStep>=107 && lessonStep<110 &&isModelCentre &&  
      (<PlaceModelCentre modelZScale={1}  modelYScale={1} modelXScale={1} modelXOffset={6} modelZOffset={2.5} mobileModelXOffset={5.5}  modelRef={conicalBeakerRef02}/>)}

      {[15,15.2].includes(selectedLesson) && lessonStep >=3 && isModelCentre && (<PlaceModelCentre modelXScale={1} modelZScale={1} modelYScale={1} modelYOffset={0} modelXOffset={-1} modelRef={heatingMatRef}/>)}

      {[17,17.1,19,19.1,20,20.1,23,23.1].includes(selectedLesson) && lessonStep >=3 && isModelCentre && (<PlaceModelCentre modelXScale={1.5} modelZScale={1.5} modelYScale={1.5} modelYOffset={0} modelXOffset={1} modelRef={testubeRack01Ref}/>)}

      {[17,19,20,20.1,21,22,24].includes(selectedLesson) && lessonStep >=10 && lessonStep<11 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={-2.5} modelRef={pipetteRef}/>)}
      {[17,19,20,21,22,24].includes(selectedLesson) && lessonStep >=11 && lessonStep<13 &&isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={-0.5} modelRef={pipetteRef}/>)}
      {[17,19,20,21,22,24].includes(selectedLesson) && lessonStep >=13 && lessonStep<14 &&isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={1.8} modelRef={pipetteRef}/>)}
      {[19].includes(selectedLesson) && lessonStep >=14 && lessonStep<15 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={3.3} modelRef={pipetteRef}/>)}

      {[18,18.1].includes(selectedLesson) && lessonStep >=3 && isModelCentre && (<PlaceModelCentre modelXScale={1.5} modelZScale={1.5} modelYScale={1.5} modelYOffset={0} modelXOffset={1} modelRef={testubeRack01Ref}/>)}
      {[18].includes(selectedLesson) && lessonStep >=9 && lessonStep<11 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={-2.3} modelRef={pipetteRef}/>)}
      {[18].includes(selectedLesson) && lessonStep >=11 && lessonStep<13 &&isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={0} modelRef={pipetteRef}/>)}
      {[18].includes(selectedLesson) && lessonStep >=13 && lessonStep<14 &&isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={2} modelRef={pipetteRef}/>)}
  
      {[20.1].includes(selectedLesson) && lessonStep >=28 && lessonStep<30 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={-2.3} modelRef={pipetteRef}/>)}
      {[20.1].includes(selectedLesson) && lessonStep >=30 && lessonStep<32 &&isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={0} modelRef={pipetteRef}/>)}
      {[20.1].includes(selectedLesson) && lessonStep >=32 && lessonStep<33 &&isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={2} modelRef={pipetteRef}/>)}  

      {[20.2].includes(selectedLesson) && lessonStep >=3 && isModelCentre && (<PlaceModelCentre modelXScale={1.5} modelZScale={1.5} modelYScale={1.5} modelYOffset={0} modelXOffset={1} modelRef={testubeRack01Ref}/>)}
      {[20.2].includes(selectedLesson) && lessonStep >=39 && lessonStep<41 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={-2.3} modelRef={pipetteRef}/>)}
      {[20.2].includes(selectedLesson) && lessonStep >=41 && lessonStep<43 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={0} modelRef={pipetteRef}/>)}
      {[20.2].includes(selectedLesson) && lessonStep >=43 && lessonStep<44 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={2} modelRef={pipetteRef}/>)}

      {[21,21.1,,22,22.1,24,24.1].includes(selectedLesson) && lessonStep >=3 && isModelCentre && (<PlaceModelCentre modelXScale={1.5} modelZScale={1.5} modelYScale={1.5} modelYOffset={0} modelXOffset={1} modelRef={testubeRack01Ref}/>)}
      {[21.1,22.1,24.1].includes(selectedLesson) && lessonStep >=21 && lessonStep<22 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={-2.3} modelRef={pipetteRef}/>)}
      {[21.1,22.1,24.1].includes(selectedLesson) && lessonStep >=22 && lessonStep<24 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={0} modelRef={pipetteRef}/>)}
      {[21.1,22.1,24.1].includes(selectedLesson) && lessonStep >=24 && lessonStep<26 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={2} modelRef={pipetteRef}/>)}

      {[21.1].includes(selectedLesson) && lessonStep >=33 && lessonStep<34 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={-2.3} modelRef={pipetteRef}/>)}
      {[21.1].includes(selectedLesson) && lessonStep >=39 && lessonStep<40 && isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={-2.3} modelRef={pipetteRef}/>)}

      {[23].includes(selectedLesson) && lessonStep >=10 && lessonStep<11 &&isModelCentre && (<PlaceModelCentre modelXScale={2} modelZScale={2} modelYScale={2} modelYOffset={6} modelXOffset={2} modelRef={pipetteRef}/>)}


      { [18.1,20.1].includes(selectedLesson) && lessonStep >=16 &&  <FillThermometer amount={0.727127}/>}  
      { [19.1].includes(selectedLesson) && lessonStep >=17 &&  <FillThermometer amount={0.727127}/>}  

      {selectedLesson==23 && isDeliveryTube02 && (<InsertDeliveryTube02 
      modelRef={testube03Ref} 
       deliveryTubeYOffset={1.5} 
       otherModelRef={testube07Ref}
       otherModelXOffset={1.5}
       otherModelYOffset={-1.5}

       />)}

      {[18.1,20.1].includes(selectedLesson) && lessonStep >=16 && <InsertThermometer 
        modelRef={normalBeakerRef} 
        thermometerXOffset={-2} 
        thermometerZOffset={0} 
        thermometerYOffset={-1}
        thermometerScale={1.1}
        />}
      {[19.1].includes(selectedLesson) && lessonStep >=17 && <InsertThermometer 
        modelRef={normalBeakerRef} 
        thermometerXOffset={-2} 
        thermometerZOffset={0} 
        thermometerYOffset={-1}
        thermometerScale={1.1}
        />}
      {isDeliveryTubeConnected && (<ConnectDeliveryTube  modelRef= {boilingTube01Ref}/>)}

      {selectedLesson==13 && isPourModeDeliveryTube && (<PourModeDeliveryTube modelRef={testube03Ref} otherModelRef={boilingTube01Ref}/>)}
      {selectedLesson==14.1 && [37,38,39].includes(lessonStep) && isPourModeDeliveryTube && (<PourModeDeliveryTube 
      modelScale={0.35} 
      modelRef={conicalBeakerRef02} 
      otherModelRef={seperatingFunnelRef}
      modelXOffset={0.8}
      modelYOffset={0.35}
      />
    
    )
      
      }
      {[14.1,14.2].includes(selectedLesson) && [48,49,66,67,68].includes(lessonStep) && isPourModeDeliveryTube && (<PourModeDeliveryTube 
      modelRef={graduatedBeakerRef} 
      otherModelRef={seperatingFunnelRef}
      modelYOffset={-0.5}
      modelXOffset={1}
      />)}

      {/* {selectedLeftHand?.name==="boiliing-tube-01" && (<CalciumCarbonateMolarReaction modelRef={boilingTube01Ref}/>)} */}

      {selectedLesson===13 && lessonStep>=28 && (<CalciumCarbonateMolarReaction modelRef={boilingTube01Ref}/>)}
      {/* {selectedLesson===13 && lessonStep==28 && (<DeliveryTubeGasRise/>)} */}

      {selectedLesson===14 && [19,23].includes(lessonStep) && <ConicalGasCloud/>}
      {selectedLesson==14 && lessonStep >=24 && (<ChlorinationLiquidColorChange modelRef={conicalBeakerRef02}/>)}

      {selectedLesson==14.1 && isAddFunnelToMode && (<AddFunnelToModel modelRef={seperatingFunnelRef}/>)  }
      {selectedLesson==14.2 && isAddFunnelToMode && (<AddFunnelToModel modelRef={seperatingFunnelRef}/>)  }

      {selectedLesson==14.1 && lessonStep ==41 && (<ChlorinationSeparatingFunnelColorChange 
      modelRef={seperatingFunnelRef}/>)}

      {selectedLesson==14.1 && lessonStep ==49 && (<ChlorinationSeparatingFunnelColorChange 
      modelRef={seperatingFunnelRef}
      upperLiquidColor = {"#F4D35E"}
      bottomLiquidColor = {"#DCEFF7"}
      
      />)}

      {/* {selectedLesson==14.1 && lessonStep ==53 && (<ChlorinationSeparatingFunnelColorChange 
      modelRef={seperatingFunnelRef}
      upperLiquidColor = {"#DDE6A6"}
      bottomLiquidColor = {"#DDE6A6"}      
      />)} */}

      {/* {selectedLesson==14.1 && lessonStep >=53 && lessonStep<58 && (<ChlorinationSeparatingFunnelColorChange 
      modelRef={seperatingFunnelRef}
      upperLiquidColor = {"#F2C230"}
      bottomLiquidColor = {"#8FD3F4"}
      
      />)}       */}

        {selectedLesson === 14.1 &&
          lessonStep > 53 &&
          lessonStep !== 56 && (
            <ChlorinationSeparatingFunnelColorChange
              modelRef={seperatingFunnelRef}
              upperLiquidColor="#F2C230"
              bottomLiquidColor="#8FD3F4"
              colorChangeDelay={0}
              colorChangeDuration={0.5}
            />
        )}
        

      {selectedLesson === 14.2 &&
        lessonStep >= 73 &&
        lessonStep < 82 &&
        lessonStep !== 76 && (
          <ChlorinationSeparatingFunnelColorChange
            modelRef={seperatingFunnelRef}
            upperLiquidColor="#F4D35E"
            bottomLiquidColor="#DCEFF7"
            liquidOpacity={0.35}
            colorChangeDelay={0}
            colorChangeDuration={0.5}
          />
      )}

      {[14.2,14.3,14.4].includes(selectedLesson) && lessonStep>82
        && (
          <ChlorinationSeparatingFunnelColorChange
            modelRef={seperatingFunnelRef}
            upperLiquidColor="#F4D35E"
            bottomLiquidColor="#F4D35E"
            liquidOpacity={0.35}
            colorChangeDelay={0}
            colorChangeDuration={0.5}
          />
      )}



      {
        selectedLesson==14.3 && isPotassiumTransferred && lessonStep<106.3 && <ShowPowderBottomOfModel modelRef={conicalBeakerRef02}/>
      }   
      {
        selectedLesson==14.3 && lessonStep==93 && <ControlLiquidOpacityofModel modelRef={conicalBeakerRef02} endOpacity = {0.2} endColor="#F4D35E"/>
      }

      {
        selectedLesson==14 && [8,13].includes(lessonStep) && <PouringMode02 
        pourModelRef={graduatedBeakerRef}
         receiveModelRef={conicalBeakerRef02}
         pourModelXOffset = {1.7}
         pourModelYOffset = {-0.9}
         pourModelScale={0.7}
         receiveModelScale={0.8}
         hand={"right"}
         receiveModelXOffset = {-1.0}
        //  pourModelYRotation = {Math.PI}

         
         />
      }

      {
        selectedLesson==14.3 && lessonStep==96 && <PouringMode02 
        pourModelRef={conicalBeakerRef02}
         receiveModelRef={roundBeakerRef}
         pourModelXOffset = {-1.7}
         pourModelYOffset = {-0.5}
         pourModelScale={0.7}
         receiveModelScale={0.9}
         hand={"right"}
         pourModelYRotation = {Math.PI}
          mobilePourModelXOffset={-1.3}

         
         />
      }

      {
        selectedLesson==14.3 && lessonStep<106.1 && isPlaceInMantle && (
          <PlaceModelinMantle modelRef={roundBeakerRef}/>
        )
      }
      {
        selectedLesson==14.3 && lessonStep>=106.1 && isPlaceInMantle && (
          <PlaceModelinMantle modelRef={roundBeakerRef} modelXOffset={0}/>
        )
      }
      {
        selectedLesson ==14.3 && lessonStep==100 && (
          <AdjustClampHandle yOffset={-2}/>
        )
      }
      {
        isAddDistillationHead && lessonStep<115 && (
          <PlaceDistillationHead modelRef={roundBeakerRef}/>
        )
      }
      {
       selectedLesson==14.3 && lessonStep<106.1 && isInsertThermometer && <InsertThermometer modelRef={roundBeakerRef}/>
      }
      {
       selectedLesson==14.3 && lessonStep>=106.1 && lessonStep<115 &&  isInsertThermometer && <InsertThermometer mobileThermometerXOffset={-0.2} modelRef={roundBeakerRef}/>
      }


      {
        isInsertCondensor && lessonStep<106.1 && lessonStep<115 && <InsertCondensor modelRef={roundBeakerRef} mobileModelXOffset={.4}/>
      }

      {
        isInsertCondensor && lessonStep>=106.1 && lessonStep<115 && <InsertCondensor modelRef={roundBeakerRef} condensorXOffset={3.3} />
      }
      {
        isFillCondensor && <FillCondensor amount={1}/>
      }
      {
        isCleanBeaker && selectedLesson==14.3 && <CleanBeaker modelRef={conicalBeakerRef02}  onDone={() => setIsCleanBeaker(false)}/>
      }
      {
        isMantleTurnedOn && selectedLesson==14.3 && <HeatingMantleSurfaceColourChange/>
      }
      {
        selectedLesson==14.3 && lessonStep==109 && <FillThermometer amount={0.75} startDelay={0.5} fillSpeed={1} startingAmount={0.5}/>
      }
      {
        selectedLesson==14.3 && lessonStep==109 && <DistillationGasAnimation startDelay = {3000}/>
      }
      {
        selectedLesson==14.3 && lessonStep==109 && <PourDropletsFromModel fallDistance={1.5} startDelay = {6} modelRef={condensorRef} loopTimes={5}/>
      }      
      {selectedLesson==14.3 && lessonStep>=109 && lessonStep<112 && (
        <FillConicalBeaker02 startDelay={7} modelRef={conicalBeakerRef02}  amount={0.4}  colorUpper="#ffffff" colorBottom="#ffffff"/>
      )}      
      {
        selectedLesson==14.3 && lessonStep==112 && <PouringMode02 
        pourModelRef={conicalBeakerRef02}
         receiveModelRef={testube01Ref}
         pourModelXOffset = {-1.2}
         pourModelYOffset = {-0.5}
         pourModelScale={0.8}
         receiveModelScale={0.7}
         hand={"right"}
         pourModelYRotation = {Math.PI}
         receiveModelXOffset ={0}
         mobilePourModelXOffset = {-0.9}        
         />
      }

      {
        selectedLesson==14.3 && lessonStep==131 && <PouringMode02 
        pourModelRef={graduatedBeakerRef}
         receiveModelRef={testube02Ref}
         pourModelXOffset = {2.2}
         pourModelYOffset = {-1.5}
         pourModelScale={1}
         receiveModelScale={0.7}
         hand={"right"}
         receiveModelXOffset ={-1} 
         mobilePourModelXOffset = {1.8}        
         mobilePourModelYOffset = {-1}        
        
         />
      }
      
      {
        selectedLesson==15 && lessonStep==11 && <PouringMode02 
        pourModelRef={waterBottleRef}
         receiveModelRef={normalBeakerRef}
         pourModelXOffset = {-1.5}
         pourModelYOffset = {-1.5}
         pourModelScale={1}
         receiveModelScale={0.7}
         hand={"left"}
         pourModelYRotation = {0}
         receiveModelXOffset ={-2}         
         />
      }             

      {
       selectedLesson==14.3 && lessonStep<121  && isDropperPlaced && <DropperPlaced 
        beakerRef={testube01Ref} 
        dropperScale={0.9} 
        dropperYOffset={2.1} 
        beakerScale = {1}
      
      />
      }

      {
       selectedLesson==14.3 && [123,124,125,126].includes(lessonStep)  && isDropperPlaced && <DropperPlaced 
        beakerRef={testube02Ref} 
        dropperScale={0.9} 
        dropperYOffset={2.1} 
        beakerScale = {1}
      
      />
      }

      {
        selectedLeftHand?.name == "main-testube-02" && selectedRightHand?.name == "graduated-pipette" && isPipetteMode && (
          <PipetteMode modelRef={testube02Ref} pipetteModeRef={graduatedPipetteRef} pipetteModeRefScale={0.6} modelRefScale={1} yOffset={3.5}  />
        )
      }

      {
        selectedLesson == 14.4 && isAddWarmWater && (
          <FillConicalBeaker modelRef={normalBeakerRef} amount={0.5} color={"#0073a0"} opacity={0.35}/>
        )
      }
      {isPlaceModelInBeaker &&  ![10.3,20.1] &&   <PlaceModelInBeaker modelRef={testube02Ref} yOffset={0.7}/>}  
      {isPlaceModelInBeaker && [10.3,10.4,10.5].includes(selectedLesson) && <PlaceModelInBeaker modelRef={testube01Ref} yOffset={0.7}  xOffset={1}/>}
      {isPlaceModelInBeaker && [10.3,10.4,10.5].includes(selectedLesson) && <PlaceModelInBeaker modelRef={testube02Ref} yOffset={0.7}  xOffset={0}/>}
      {isPlaceModelInBeaker && [10.3,10.4,10.5].includes(selectedLesson) && <PlaceModelInBeaker modelRef={testube03Ref} yOffset={0.7}  xOffset={-1}/>}
      {isPlaceModelInBeaker && [10.5].includes(selectedLesson)&& lessonStep>97 && <PlaceModelInBeaker modelRef={testube04Ref} yOffset={0.7} xOffset={-1}  zOffset={0.7 }/>}
      {isPlaceModelInBeaker && [10.5].includes(selectedLesson)&&lessonStep>97   && <PlaceModelInBeaker modelRef={testube05Ref} yOffset={0.7} xOffset={0} zOffset={0.7}/>}
      {isPlaceModelInBeaker && [10.5].includes(selectedLesson)&&lessonStep>97  && <PlaceModelInBeaker modelRef={testube06Ref} yOffset={0.7} xOffset={1} zOffset={0.7}/>}

      {isPlaceModelInBeaker && [16.2].includes(selectedLesson) && lessonStep>30 && <PlaceModelInBeaker modelRef={testube01Ref} yOffset={0.7}  xOffset={1}/>}
      {isPlaceModelInBeaker && [16.2].includes(selectedLesson) && lessonStep>30 && <PlaceModelInBeaker modelRef={testube02Ref} yOffset={0.7}  xOffset={0}/>}
      {isPlaceModelInBeaker && [16.2].includes(selectedLesson) && lessonStep>30 && <PlaceModelInBeaker modelRef={testube03Ref} yOffset={0.7}  xOffset={-1}/>}
      {isPlaceModelInBeaker && [16.2].includes(selectedLesson)&& lessonStep>31 && <PlaceModelInBeaker modelRef={testube04Ref} yOffset={0.7} xOffset={-1}  zOffset={0.7 }/>}
      {isPlaceModelInBeaker && [16.2].includes(selectedLesson)&&lessonStep>31   && <PlaceModelInBeaker modelRef={testube05Ref} yOffset={0.7} xOffset={0} zOffset={0.7}/>}
      {isPlaceModelInBeaker && [16.2].includes(selectedLesson)&&lessonStep>31  && <PlaceModelInBeaker modelRef={testube06Ref} yOffset={0.7} xOffset={1} zOffset={0.7}/>}

      {isPlaceModelInBeaker && [18.1].includes(selectedLesson) && lessonStep>16 && <PlaceModelInBeaker modelRef={testube01Ref} yOffset={0.7}  xOffset={1}/>}
      {isPlaceModelInBeaker && [18.1].includes(selectedLesson) && lessonStep>16 && <PlaceModelInBeaker modelRef={testube02Ref} yOffset={0.7}  xOffset={0}/>}
      {isPlaceModelInBeaker && [18.1].includes(selectedLesson) && lessonStep>16 && <PlaceModelInBeaker modelRef={testube03Ref} yOffset={0.7}  xOffset={-1}/>}

      {isPlaceModelInBeaker && [19.1].includes(selectedLesson) && lessonStep>17 && <PlaceModelInBeaker modelRef={testube01Ref} yOffset={0.7}  xOffset={1.1}/>}
      {isPlaceModelInBeaker && [19.1].includes(selectedLesson) && lessonStep>17 && <PlaceModelInBeaker modelRef={testube02Ref} yOffset={0.7}  xOffset={0.1}/>}
      {isPlaceModelInBeaker && [19.1].includes(selectedLesson) && lessonStep>17 && <PlaceModelInBeaker modelRef={testube03Ref} yOffset={0.7}  xOffset={-0.9}/>}
      {isPlaceModelInBeaker && [19.1].includes(selectedLesson) && lessonStep>17 && <PlaceModelInBeaker modelRef={testube07Ref} yOffset={0.7}  xOffset={-1.9}/>}

      {isPlaceModelInBeaker && [20.1].includes(selectedLesson) && lessonStep>=16 && <PlaceModelInBeaker modelRef={testube01Ref} yOffset={0.7}  xOffset={1}/>}
      {isPlaceModelInBeaker && [20.1].includes(selectedLesson) && lessonStep>=16 && <PlaceModelInBeaker modelRef={testube02Ref} yOffset={0.7}  xOffset={0}/>}
      {isPlaceModelInBeaker && [20.1].includes(selectedLesson) && lessonStep>=16 && <PlaceModelInBeaker modelRef={testube03Ref} yOffset={0.7}  xOffset={-1}/>}

      {selectedLesson==18.1 && lessonStep==17 && <ColourChangeLiquid
          modelRef={testube01Ref}
          colorTo="#228B22"
          opacity={0.35}
          colorChangeSpeed={0.2}
          startDelay={4}
        />}

      {selectedLesson==19.1 && lessonStep>=18 && <PrecipitateFall
       modelRef={testube07Ref}/>}

       {/* {
        selectedLesson==19.1 && lessonStep>=18 && <ShowPowderBottomOfModel powderScale={1} modelRef={testube07Ref} powderColor="#B7410E"
        endOpacity={0.3} startDelay={7}/>
       } */}

    {selectedLesson==19.1 && lessonStep>=18 &&       <ColourChangeLiquid
        modelRef={testube07Ref}
        colorTo="#A8D5E5"
        opacity={0.35}
        colorChangeSpeed={0.2}
        startDelay={4}
      />}

    {selectedLesson==20.2 && lessonStep>=44 &&       <ColourChangeLiquid
        modelRef={testube03Ref}
        colorTo="#e5ad34"
        opacity={0.35}
        colorChangeSpeed={0.2}
        startDelay={3}
      />}
    {selectedLesson === 21.1 && lessonStep >= 26 && (
      <ColourChangeLiquid
        modelRef={testube01Ref}
        colorTo="#EBD39B"
        opacity={0.45}
        colorChangeSpeed={0.2}
        startDelay={1}
      />
    )}

    {selectedLesson === 21.1 && lessonStep >= 40 && (
      <ColourChangeLiquid
        modelRef={testube01Ref}
        colorTo="#ffffff"
        opacity={0.55}
        colorChangeSpeed={0.2}
        startDelay={1}
      />
    )}

{selectedLesson === 21.1 && lessonStep >= 26 && lessonStep<40 && (
  <PrecipitateFall
    modelRef={testube01Ref}
    startDelay={1}
    bubbleColor="#CEB477"
    bubbleOpacity={1}
    xRandomness={0.0001}
  />
)}      
{selectedLesson === 22.1 && lessonStep >= 26 &&  (
  <PrecipitateFall
    modelRef={testube02Ref}
    startDelay={1}
    bubbleColor="#FFFFFF"
    bubbleOpacity={1}
    xRandomness={0.0001}
/>
)}   

{/* {selectedLesson==22.1 && lessonStep>26 && 
<ShowPowderBottomOfModel
    modelRef={testube02Ref}
    powderScale={1}
    powderYOffset={-0.1}
    powderColor="#FFFFFF"
    endOpacity={0.7}
    startDelay={2}
/>} */}
    {selectedLesson === 22.1 && lessonStep >= 26 && (
      <ColourChangeLiquid
        modelRef={testube02Ref}
        colorTo="#F5F5F5"
        opacity={0.55}
        colorChangeSpeed={2}
        startDelay={1}
    />
    )}
    {selectedLesson === 23 && lessonStep >= 12 && (
      <ColourChangeLiquid
        modelRef={testube07Ref}
        colorTo="#F5F5F5"
        opacity={0.85}
        colorChangeSpeed={0.5}
        startDelay={5}
    />
    )}

{selectedLesson === 24 && lessonStep >= 14 && (
  <>
    <ColourChangeLiquid
      modelRef={testube01Ref}
      colorTo="#D9822B"
      opacity={0.35}
      colorChangeSpeed={1}
      startDelay={2}
    />

    <ColourChangeLiquid
      modelRef={testube02Ref}
      colorTo="#D4E56A"
      opacity={0.35}
      colorChangeSpeed={1}
      startDelay={2}
    />

    <ColourChangeLiquid
      modelRef={testube03Ref}
      colorTo="#D4E56A"
      opacity={0.35}
      colorChangeSpeed={1}
      startDelay={2}
    />
  </>
)}

       {selectedLesson==24 && lessonStep>=14 && <ReleaseGasBubbles modelRef={testube03Ref}  riseDistance={1} sidewaysMovement={0.0} loopTimes={3} bubblePercentage={20} bubbleZSpread={0.05}/>}

      {selectedLesson==20.2 && lessonStep>=44 && <PrecipitateFall
      startDelay={2}
      bubbleColor={"#D6BD85"}
      bubbleOpacity={0.85}
      xRandomness={0.0001}
      
       modelRef={testube03Ref}/>}

{selectedLesson==20.2 && lessonStep>=45 && <ShowPowderBottomOfModel modelRef={testube03Ref} powderScale={0.75} powderYOffset={-0.1} powderColor="#D6BD85" endOpacity={0.35}/>}


      {selectedLeftHand?.name==="main-testube-02" && isChlorideIonReaction && <ChlorideIonReaction modelRef={testube02Ref}/>}
      {/* {
       selectedLesson==14.3 && lessonStep>=98 && <KeepBackOnTable modelRef={conicalBeakerRef02} modelTablePosRef={tableConicalPos}/>
      } */}
      {
        [14,14.1].includes(selectedLesson) && lessonStep >=25 && (<ChlorinationLiquidColorChange modelRef={conicalBeakerRef02}/>)
      }

      {
        selectedLesson===11 && lessonStep==21 && <PouringMode02
          pourModelRef = {waterBottleRef}
          receiveModelRef = {volumetricRef}
          hand={"left"}
          pourModelXOffset = {-2.5}
          pourModelYOffset = {-2.5}
          pourModelZOffset = {0}
          mobilePourModelXOffset = {-2}
          mobilePourModelYOffset = {-2.3}
        
        />
      }

      {
        selectedLesson===12.1 && [28,34,40].includes(lessonStep) && <PouringMode02
          pourModelRef = {normalBeakerRef}
          receiveModelRef = {volumetricRef}
          hand={"left"}
          pourModelXOffset = {-2.3}
          pourModelYOffset = {0.1}
          pourModelZOffset = {0}        
          receiveModelXOffset ={0}
          pourModelScale={0.9}
          receiveModelScale={0.9}
          receiveModelYOffset={-0.5}
          mobilePourModelXOffset={-1.8}
        />
      }  

      {
        selectedLesson===12.2 && [57].includes(lessonStep) && <PouringMode02
          pourModelRef = {volumetricRef}
          receiveModelRef = {mainBuiretteRef}
          hand={"right"}
          pourModelXOffset = {1.45}
          pourModelYOffset = {-0.2}
          pourModelZOffset = {0}        
          receiveModelXOffset ={0}
          pourModelScale={0.8}
          receiveModelScale={0.8}
          receiveModelYOffset={-0.5}
          receiveModelBaseX={-0.8}
          mobilePourModelXOffset={1.2}
          mobilePourModelYOffset={0}

        />
      }       

      {
        selectedLesson===12 && [19].includes(lessonStep) && <PouringMode02
          pourModelRef = {testube01Ref}
          receiveModelRef = {normalBeakerRef}
          hand={"right"} 
          pourModelXOffset = {0.55}
          pourModelYOffset = {-0.2}
          pourModelZOffset = {0}        
          receiveModelXOffset ={0}
          pourModelScale={0.8}
          receiveModelScale={0.8}
          receiveModelYOffset={-0.5}
          receiveModelBaseX={-0.8}
        />
      }  


      {
        selectedLesson===10 && [6].includes(lessonStep) && <PouringMode02
          pourModelRef = {kettleRef}
          receiveModelRef = {normalBeakerRef}
          hand={"right"} 
          pourModelXOffset = {0.85}
          pourModelYOffset = {0.6}
          pourModelZOffset = {0}        
          receiveModelXOffset ={0}
          pourModelScale={0.8}
          receiveModelScale={0.8}
          receiveModelYOffset={-0.5}
          receiveModelBaseX={-0.8}
        />
      }  

      {
        [10,10.4].includes(selectedLesson) &&
        [23, 30, 36, 83,88,93].includes(lessonStep) && (
          <PouringMode02
            pourModelRef={graduatedBeakerRef}

            receiveModelRef={
              lessonStep == 93 ?
              testube06Ref :
              lessonStep == 88 ?
              testube05Ref :
              lessonStep === 83
                ? testube04Ref
                : lessonStep === 23
                  ? testube01Ref
                  : lessonStep === 30
                    ? testube02Ref
                    : testube03Ref
            }

            hand={"right"}
            pourModelXOffset={2.2}
            pourModelYOffset={-1}
            pourModelZOffset={0}
            receiveModelXOffset={0}
            pourModelScale={0.8}
            receiveModelScale={0.8}
            receiveModelYOffset={-0.5}
            receiveModelBaseX={-0.8}
            mobilePourModelXOffset={1.6}
            mobilePourModelYOffset={-0.8}

          />
        )
      }

      {
        selectedLesson===13 && [3.5].includes(lessonStep) && <PouringMode02
          pourModelRef = {graduatedBeakerRef}
          receiveModelRef = {boilingTube01Ref}
          hand={"right"} 
          pourModelXOffset = {1}
          pourModelYOffset = {-0.8}
          pourModelZOffset = {0}        
          receiveModelXOffset ={0}
          pourModelScale={0.8}
          receiveModelScale={0.8}
          receiveModelYOffset={0}
          receiveModelBaseX={-0.8}
        />
      }

      {selectedLesson === 10.5 &&
        [102, 109,116].includes(lessonStep) && (
          <PouringMode02
            pourModelRef={lessonStep === 102 ? testube04Ref : lessonStep===116 ? testube06Ref : testube05Ref}
            receiveModelRef={lessonStep === 102 ?  testube01Ref : lessonStep===116 ? testube03Ref : testube02Ref}
            hand="right"
            pourModelXOffset={2.2}
            pourModelYOffset={-0.8}
            pourModelZOffset={0}
            receiveModelXOffset={0}
            pourModelScale={0.8}
            receiveModelScale={0.8}
            receiveModelYOffset={0}
            receiveModelBaseX={-0.8}
            mobilePourModelXOffset={1.8}

          />
      )}


      {selectedLesson === 16.2 &&
        [36,42,48].includes(lessonStep) && (
          <PouringMode02
            pourModelRef={lessonStep === 36 ? testube04Ref : lessonStep===42 ? testube05Ref : testube06Ref}
            receiveModelRef={lessonStep === 36 ?  testube01Ref : lessonStep===42 ? testube02Ref : testube03Ref}
            hand="right"
            pourModelXOffset={2.2}
            pourModelYOffset={-0.8}
            pourModelZOffset={0}
            receiveModelXOffset={0}
            pourModelScale={0.8}
            receiveModelScale={0.8}
            receiveModelYOffset={0}
            receiveModelBaseX={-0.8}
            mobilePourModelXOffset={1.8}

          />
      )}


    {selectedLesson === 16.2 &&
      lessonStep>=37 && (
          <IodobutaneHydolysisReaction
          modelRef={testube01Ref}
          modelYRotation={-1}

          totalTime={45}
          finalLiquidColor="#E8D8AC"
          finalLiquidOpacity={0.6}

          liquidColorStartPercentage={90}
          liquidColorTransitionTime={5}

          powderMeshName="bubble-iodobutane"
          powderColor="#DFD2AC"
          powderPercentage={100}
          powderScale={1}

          powderMinScale={0.5}
          powderMaxScale={1.2}

          powderGrowthEnabled={true}
          powderGrowthDuration={0.8}

          powderAppearanceStartPercentage={100}
          powderAppearanceDuration={0}

          powderfallDistance={0.15}
          powderFallSpeed={0.025}

          powderXrange={0.05}
          powderYrange={0.4}
          powderZrange={0.1}

          powderFloatEnabled={true}
          powderFloatSpeed={1}
          powderFloatX={0.015}
          powderFloatY={0.055}
          powderFloatZ={0.055}
        />
    )}

    {selectedLesson === 16.2 &&
      lessonStep>=49 && (
          <IodobutaneHydolysisReaction
          modelRef={testube03Ref}
          modelYRotation={-1}

          totalTime={10}
          finalLiquidColor="#E8D8AC"
          finalLiquidOpacity={0.6}

          liquidColorStartPercentage={90}
          liquidColorTransitionTime={1}

          powderMeshName="bubble-chlorobutane"
          powderColor="#DFD2AC"
          powderPercentage={100}
          powderScale={1}

          powderMinScale={0.5}
          powderMaxScale={1.2}

          powderGrowthEnabled={true}
          powderGrowthDuration={0.8}

          powderAppearanceStartPercentage={100}
          powderAppearanceDuration={0}

          powderfallDistance={0.15}
          powderFallSpeed={0.025}

          powderXrange={0.05}
          powderYrange={0.4}
          powderZrange={0.1}

          powderFloatEnabled={true}
          powderFloatSpeed={1}
          powderFloatX={0.015}
          powderFloatY={0.055}
          powderFloatZ={0.055}
        />
    )}


    {selectedLesson === 16.2 &&
      lessonStep>=43 && (
        <IodobutaneHydolysisReaction
          modelRef={testube02Ref}
          modelYRotation={-1}

          totalTime={30}
          finalLiquidColor="#E8D8AC"
          finalLiquidOpacity={0.4}

          liquidColorStartPercentage={90}
          liquidColorTransitionTime={5}

          powderMeshName="bubble-bromobutane"
          powderColor="#DFD2AC"
          powderPercentage={100}
          powderScale={1}

          powderMinScale={0.5}
          powderMaxScale={1.2}

          powderGrowthEnabled={true}
          powderGrowthDuration={0.8}

          powderAppearanceStartPercentage={100}
          powderAppearanceDuration={0}

          powderfallDistance={0.15}
          powderFallSpeed={0.025}

          powderXrange={0.05}
          powderYrange={0.4}
          powderZrange={0.07}

          powderFloatEnabled={true}
          powderFloatSpeed={1}
          powderFloatX={0.015}
          powderFloatY={0.055}
          powderFloatZ={0.055}
        />
    )}


      {selectedLesson==10.5 && lessonStep>=103 && <IodobutaneHydolysisReaction modelRef={testube01Ref}/>}

    {selectedLesson === 10.5 &&
      lessonStep>=110 && (
        <IodobutaneHydolysisReaction
          modelRef={testube02Ref}
          modelYRotation={-1}

          totalTime={85}
          finalLiquidColor="#E8D8AC"
          finalLiquidOpacity={0.6}

          liquidColorStartPercentage={90}
          liquidColorTransitionTime={5}

          powderMeshName="bubble-bromobutane"
          powderPercentage={100}
          powderScale={1}

          powderMinScale={0.5}
          powderMaxScale={1.2}

          powderGrowthEnabled={true}
          powderGrowthDuration={0.8}

          powderAppearanceStartPercentage={100}
          powderAppearanceDuration={0}

          powderfallDistance={0.15}
          powderFallSpeed={0.025}

          powderXrange={0.05}
          powderYrange={0.4}
          powderZrange={0.1}

          powderFloatEnabled={true}
          powderFloatSpeed={1}
          powderFloatX={0.015}
          powderFloatY={0.055}
          powderFloatZ={0.055}
        />
    )}

{selectedLesson === 10.5 &&
  lessonStep >= 117 && (
    <IodobutaneHydolysisReaction
      modelRef={testube03Ref}
      modelYRotation={-1}

      totalTime={594}
      finalLiquidColor="#FFFFFF"
      finalLiquidOpacity={0.4}

      liquidColorStartPercentage={90}
      liquidColorTransitionTime={5}

      powderMeshName="bubble-chlorobutane"
      powderPercentage={100}
      powderScale={1}

      powderMinScale={0.5}
      powderMaxScale={1.2}

      powderGrowthEnabled={true}
      powderGrowthDuration={0.8}

      powderAppearanceStartPercentage={100}
      powderAppearanceDuration={0}

      powderfallDistance={0.15}
      powderFallSpeed={0.025}

      powderXrange={0.05}
      powderYrange={0.4}
      powderZrange={0.1}

      powderFloatEnabled={true}
      powderFloatSpeed={1}
      powderFloatX={0.015}
      powderFloatY={0.055}
      powderFloatZ={0.055}
    />
)}

      {[15,15.2].includes(selectedLesson) && isModelInHeatingMat && <PlaceModelInHeatingMat modelRef={bunsenBurnerRef}/>}

      {[15,15.2].includes(selectedLesson)  && selectedLeftHand?.name=="nichrome-wire" && selectedRightHand?.name ==="main-normal-beaker"  && 
      isDipMode && <DipMode dipModelScale={0.8} recieveModelScale={0.8} yOffset={2} xOffset={1.3}
       DipmodelRef={nichromeWireRef} recieveModelRef={normalBeakerRef}  recieveModelYOffset={-0.8}/> }

      {[15.2].includes(selectedLesson)  && selectedLeftHand?.name=="nichrome-wire" && selectedRightHand?.name ==="metal-salt-container"  && 
      isDipMode && <DipMode dipModelScale={0.8} recieveModelScale={0.8} yOffset={4} xOffset={0.95}
       DipmodelRef={nichromeWireRef} recieveModelRef={powderContainer}  recieveModelYOffset={-0.8}
       compactXOffset={0.7} compactYOffset={3.7}
       /> }



      {[15,15.2].includes(selectedLesson) && showBunsenFlame && lessonStep>=18 && <BunsenFlame/>}
      {[15,15.2].includes(Number(selectedLesson)) &&  [19,20,32,33].includes(lessonStep) && <PlaceModelNearModel
        zRotation={Math.PI/2} 
        xOffset={-7} 
        yOffset={6.5}
        modelRef={nichromeWireRef}
        modelRefScale={[1.5,1.5,1.5]}
        otherModelRefScale={[1.3,1.3,1.3]}
        otherModelRef={bunsenBurnerRef}
        isAttachedToCamera={true}      
      />}

      {[15,15.2].includes(Number(selectedLesson)) && [19,20,32].includes(lessonStep) && <MoveModelByScrolling modelRef={nichromeWireRef} distance={3.5} speed={0.5}/>}

      {showPowderInContainer && <ShowPowderInEmptyContainer/>}

      {isAddLiquid && <FillConicalBeaker modelRef={graduatedBeakerRef} amount={0.105068} color="#f3f4f6" opacity={0.38}/>}  

      {/* {selectedLesson==15 && lessonStep===18.1 && <OpenAirHole/>} */}

        {/* {selectedLesson==17 && lessonStep>=10 && <PipetteRubberAnimation modelRef={pipetteRef}/>} */}


    </>
  );
};

export default Interaction;