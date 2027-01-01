import { createContext, useRef, useState } from 'react'

export const ModelContext = createContext()

export const ModelProvider = ({ children }) => {

  const chairRef = useRef(null);
  const gogglesRef = useRef(null);
  const gloveleftRef = useRef(null);
  const gloverightRef = useRef(null);
  const normalBeakerRef = useRef(null);
  const conicalBeakerRef = useRef(null);
  const conicalBeakerRef02 = useRef(null);
  const roundBeakerRef = useRef(null);
  const graduatedBeakerRef = useRef(null);
  const spoonRef = useRef(null);
  const redLitmusRef = useRef(null);
  const blueLitmusRef = useRef(null);
  const testube01Ref = useRef(null);
  const testube02Ref = useRef(null);
  const testube03Ref = useRef(null);
  const testube04Ref = useRef(null);
  const testube05Ref = useRef(null);
  const testube06Ref = useRef(null);
  const testube07Ref = useRef(null);

  const ammoniaBottleRef = useRef(null);

  const filterPaperRef = useRef(null);
  const filterFoldedPaperRef = useRef(null);
  const funnelRef = useRef(null)
  const mainDropperRef = useRef(null);
  const mainPolystereneRef = useRef(null)
  const pottasiumCarbonateContainerRef = useRef(null)
  const digitalBalanceRef = useRef(null);
  const testube01CapRef = useRef(null);
  const testube03CapRef = useRef(null);
  const waterOutTubeRef = useRef(null);
  const waterInTubeRef = useRef(null);
  
  const mainBuiretteRef = useRef(null);
  const buretteClampRef = useRef(null);
  const mainThermometerRef = useRef(null);
  const mainPolysterene2Ref = useRef(null);
  const mainPolystereneLid = useRef(null);
  const potassiumHydrogenCarbonateRef = useRef(null);
  const kettleRef = useRef(null);
  const pipetteRef = useRef(null);
  const iodobutaneBottleRef = useRef(null);
  const bromobutaneBottleRef = useRef(null);
  const chlorobutaneBottleRef = useRef(null);
  const volumetricRef = useRef(null)
  const volumetricPipetteRef = useRef(null);
  const volumetricBung=useRef(null)
  const phenopthalineBottleRef= useRef(null);
  const sulfamicBottleRef = useRef(null);
  const methylBottleRef = useRef(null);
  const naohBottleRef = useRef(null);
  const waterBottleRef = useRef(null);
  const boilingTube01Ref = useRef(null);
  const graduatedCylinder100Ref = useRef(null)
  const deliveryTubeBungRef = useRef(null)
  const conicalBungRef = useRef(null);
  const seperatingFunnelRef = useRef(null);
  const separatingFunnelBungRef = useRef(null)
  const heatingMantleRef = useRef(null)
  const heatingMantleBeakerPosRef = useRef(null)
  const clampHandleRef = useRef(null);
  const distillationHeadRef = useRef(null);
  const condensorRef = useRef(null);
  const heatingMantleSurfaceRef = useRef(null);
  const graduatedPipetteRef = useRef(null);
  const heatingMatRef = useRef(null);
  const bunsenBurnerRef = useRef(null)
  const gasTubeRef = useRef(null);
  const nichromeWireRef = useRef(null);
  const powderContainer = useRef(null);
  const metalSaltRef = useRef(null);
  const nichromeWirePowderRef = useRef(null);
  const airHoleRef = useRef(null);
  const deliveryTubeRef02 = useRef(null);
  const testube03bungRef = useRef(null)

  const meniscusMeasuringCylinder50Ref = useRef(null)
  const meniscusMeasuringCylinder100Ref = useRef(null)
  const meniscusBuretteRef = useRef(null)

  const normalBeakerLiquidRef = useRef(null);
  const conicalBeakerLiquidRef = useRef(null);
  const thermometerLiquidRef = useRef(null);
  const BuretteLiquidRef = useRef(null);
  const naohLiquidRef = useRef(null);

  const labelIodobutaneRef = useRef(null)
  const labelBromobutaneRef = useRef(null);
  const labelChlorobutaneRef = useRef(null)

  const iodobutanebottleCapRef = useRef(null);
  const bromobutanebottleCapRef = useRef(null)
  const chlorobutanebottleCapRef = useRef(null)
  const ammoniaBottleCapRef = useRef(null)

  const testubeRack01Ref = useRef(null)


  const saltRef = useRef(null);

  const normalPrecipitateRef = useRef(null)

  const arrowVolumetricPipette = useRef(null)
  const arrowChairRef = useRef(null);
  const arrowNormalBeakerRef = useRef(null);
  const arrowConicalFlaskRef = useRef(null)
  const arrowGogglesRef = useRef(null);
  const arrowLeftGloveRef = useRef(null);
  const arrowRightGloveRef = useRef(null);
  const arrowRedLitmusRef = useRef(null);
  const arrowSpoonRef = useRef(null);
  const arrowSaltContainerRef = useRef(null);
  const arrowDropperRef = useRef(null)
  const arrowTestube01Ref = useRef(null)
  const arrowTestube02Ref = useRef(null)
  const arrowTestube03Ref = useRef(null)
  const arrowTestube04Ref = useRef(null)
  const arrowTestube05Ref = useRef(null)
  const arrowTestube06Ref = useRef(null)
  const arrowPolystereneRef = useRef(null)
  const arrowPottasiumCarbonateRef = useRef(null);
  const arrowBalanceRef = useRef(null);
  const arrowBuirette = useRef(null);
  const arrowBuretteClampRef = useRef(null);
  const arrowThermometerRef = useRef(null);
  const arrowLidPolysterene = useRef(null);
  const arrowPotassiumHydrogenCarbonateRef = useRef(null)
  const arrowKettleRef = useRef(null)
  const arrowVolumetricRef = useRef(null);
  const arrowFunnelRef = useRef(null);
  const arrowNaohBottleRef = useRef(null);
  const arrowSulfamicRef = useRef(null);
  const arrowMethylBottleRef = useRef(null);
  const arrowWaterBottleRef = useRef(null);
  const arrowBoilingTube01Ref = useRef(null);
  const arrowMeasuringCylnder = useRef(null);
  const arrowMeasuringCylnder50 = useRef(null);
  const arrowBromobutanRef = useRef(null);
  const arrowSeparatingFunnelRef = useRef(null);
  const arrowHeatingMantleRef = useRef(null);
  const arrowCondensorRef = useRef(null);
  const arrowGraduatedPipette = useRef(null);
  const arrowHeatingMatRef = useRef(null);
  const arrowBunsenBurner = useRef(null);
  const arrowNichromeWireRef = useRef(null);
  const arrowIodobutaneRef = useRef(null);
  const arrowPipetteRef = useRef(null);
  const arrowChlorobutaneRef = useRef(null);
  const arrowAmmoniaBottleRef = useRef(null)


  const tableConicalPos = useRef(null)



  const saltContainerRef = useRef(null)
  const balancePositionRef = useRef(null)
  const trayPointRef = useRef(null)

  const buretteOriginalStateRef = useRef(null)
  const conicalFlask02OriginalStateRef = useRef(null)
  const graduatedBeaker50OriginalStateRef = useRef(null);
  const testube02OriginalStateRef = useRef(null);
  const graduatedPipetteOriginalStateRef = useRef(null)
  const seperatingFunnelOriginalStateRef = useRef(null);
  const testube01RefOriginalStateRef = useRef(null)
  const testube02RefOriginalStateRef = useRef(null)
  const testube03RefOriginalStateRef = useRef(null)
  const testube04RefOriginalStateRef = useRef(null)
  const testube05RefOriginalStateRef = useRef(null)
  const testube06RefOriginalStateRef = useRef(null)
  const pipetteRefOriginalStateRef = useRef(null)

  const frontWallRef = useRef(null)
  const leftWallRef = useRef(null)
  const rightWallRef = useRef(null)
  const bottomWallRef = useRef(null)
  const topWallRef = useRef(null)
  const backWallRef = useRef(null)

  const [dropperAnimationAction,setDropperAnimationAction] = useState(null);

 
  return (
    <ModelContext.Provider
      value={{ 
        chairRef,
        gogglesRef,
        gloverightRef,gloveleftRef,
        normalBeakerRef,conicalBeakerRef,roundBeakerRef,graduatedBeakerRef,
        normalBeakerLiquidRef,conicalBeakerLiquidRef,
        spoonRef,saltRef,
        redLitmusRef,blueLitmusRef,
        testube01Ref,testube02Ref,testube03Ref,
        filterPaperRef,filterFoldedPaperRef,
        funnelRef,      
        mainDropperRef,  
        arrowChairRef,arrowNormalBeakerRef,
        arrowGogglesRef,arrowLeftGloveRef,arrowRightGloveRef,
        arrowRedLitmusRef,
        normalPrecipitateRef,
        arrowConicalFlaskRef,
        arrowSpoonRef,
        saltContainerRef,
        arrowSaltContainerRef,
        arrowDropperRef,
        arrowTestube01Ref,arrowTestube02Ref,
        dropperAnimationAction,setDropperAnimationAction,
        arrowPolystereneRef,mainPolystereneRef,
        pottasiumCarbonateContainerRef,
        arrowPottasiumCarbonateRef,
        digitalBalanceRef,arrowBalanceRef,
        balancePositionRef,trayPointRef,
        testube01CapRef,mainBuiretteRef,
        arrowBuirette,buretteClampRef,
        arrowBuretteClampRef,mainThermometerRef,
        arrowThermometerRef,
        mainPolysterene2Ref,thermometerLiquidRef,
        mainPolystereneLid,arrowLidPolysterene,
        potassiumHydrogenCarbonateRef,arrowPotassiumHydrogenCarbonateRef,
        kettleRef,arrowKettleRef,pipetteRef,
        iodobutaneBottleRef,bromobutaneBottleRef,
        chlorobutaneBottleRef,testube04Ref,testube05Ref,testube06Ref,
        volumetricRef,volumetricPipetteRef,arrowVolumetricPipette,
        volumetricBung,BuretteLiquidRef,phenopthalineBottleRef,
        sulfamicBottleRef,methylBottleRef,
        naohBottleRef,arrowVolumetricRef,
        arrowFunnelRef,arrowNaohBottleRef,
        arrowSulfamicRef,arrowMethylBottleRef,
        naohLiquidRef,waterBottleRef,arrowWaterBottleRef,
        buretteOriginalStateRef,boilingTube01Ref,
        arrowBoilingTube01Ref,arrowMeasuringCylnder,
        graduatedCylinder100Ref,deliveryTubeBungRef,
        arrowMeasuringCylnder50,arrowTestube03Ref,
        arrowBromobutanRef,testube03CapRef,conicalBungRef,
        conicalBeakerRef02,seperatingFunnelRef,arrowSeparatingFunnelRef,
        separatingFunnelBungRef, conicalFlask02OriginalStateRef,
        graduatedBeaker50OriginalStateRef,heatingMantleRef,tableConicalPos,
        arrowHeatingMantleRef,heatingMantleBeakerPosRef,clampHandleRef,
        distillationHeadRef,condensorRef,arrowCondensorRef,waterOutTubeRef,
        waterInTubeRef,heatingMantleSurfaceRef,graduatedPipetteRef,
        arrowGraduatedPipette,testube02OriginalStateRef,graduatedPipetteOriginalStateRef,
        seperatingFunnelOriginalStateRef,heatingMatRef,arrowHeatingMatRef,bunsenBurnerRef,
        arrowBunsenBurner,gasTubeRef,nichromeWireRef,
        arrowNichromeWireRef,powderContainer,metalSaltRef,nichromeWirePowderRef,
        airHoleRef,frontWallRef,bottomWallRef,leftWallRef,rightWallRef,backWallRef,topWallRef,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,arrowIodobutaneRef,arrowPipetteRef,
        meniscusMeasuringCylinder50Ref,meniscusMeasuringCylinder100Ref,meniscusBuretteRef,
        iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,
        arrowChlorobutaneRef,arrowTestube04Ref,arrowTestube05Ref,arrowTestube06Ref,testube01RefOriginalStateRef,
        testube02RefOriginalStateRef,testube03RefOriginalStateRef,testube04RefOriginalStateRef,testube05RefOriginalStateRef,
        testube06RefOriginalStateRef,testubeRack01Ref,testube07Ref,pipetteRefOriginalStateRef,
        arrowAmmoniaBottleRef,ammoniaBottleRef,deliveryTubeRef02,testube03bungRef,ammoniaBottleCapRef
      }}
    >
      {children}
    </ModelContext.Provider>
  )
}