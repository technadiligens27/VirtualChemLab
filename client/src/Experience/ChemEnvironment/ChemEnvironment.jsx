import { useGLTF } from '@react-three/drei'
import { useContext, useEffect, useRef, useState } from 'react';
import { ModelContext } from '../../Contexts/ModelContext/ModelContext';
import ChairSlide from '../Interactions/ChairSlide/ChairSlide';
import { saveModelStartState } from "../resetModels/resetModels.jsx"
import { useAnimations} from "@react-three/drei"
import * as THREE from "three"
import { InteractionContext } from '../../Contexts/InteractionContext/InteractionContext.jsx';

const ChemEnvironment = () => {

  const {chairRef,gogglesRef,gloveleftRef,gloverightRef,normalBeakerRef,conicalBeakerRef,
         roundBeakerRef,graduatedBeakerRef,normalBeakerLiquidRef,conicalBeakerLiquidRef,spoonRef,
         saltRef,redLitmusRef,blueLitmusRef,testube01Ref,testube02Ref,testube03Ref,filterPaperRef,
         filterFoldedPaper,filterFoldedPaperRef,funnelRef,arrowChairRef,arrowNormalBeakerRef,
         arrowGogglesRef,arrowLeftGloveRef,arrowRightGloveRef,arrowRedLitmusRef,normalPrecipitateRef,
         arrowConicalFlaskRef,arrowSpoonRef,saltContainerRef,arrowSaltContainerRef,arrowDropperRef,
         mainDropperRef, arrowTestube01Ref,arrowTestube02Ref,dropperAnimationAction,setDropperAnimationAction,
         arrowPolystereneRef,mainPolystereneRef,pottasiumCarbonateContainerRef,arrowPottasiumCarbonateRef,
         digitalBalanceRef,arrowBalanceRef,balancePositionRef,trayPointRef,testube01CapRef,mainBuiretteRef,
         arrowBuirette,buretteClampRef,arrowBuretteClampRef,mainThermometerRef,arrowThermometerRef,mainPolysterene2Ref,
         thermometerLiquidRef,mainPolystereneLid,arrowLidPolysterene,potassiumHydrogenCarbonateRef,arrowPotassiumHydrogenCarbonateRef,
         kettleRef,arrowKettleRef,pipetteRef,iodobutaneBottleRef,bromobutaneBottleRef,chlorobutaneBottleRef,testube04Ref,testube05Ref,testube06Ref,
         volumetricRef,volumetricPipetteRef,arrowVolumetricPipette,volumetricBung,BuretteLiquidRef,phenopthalineBottleRef,
         sulfamicBottleRef,methylBottleRef,naohBottleRef,arrowVolumetricRef,arrowFunnelRef,arrowNaohBottleRef,
         arrowSulfamicRef,arrowMethylBottleRef,naohLiquidRef,waterBottleRef,arrowWaterBottleRef,buretteOriginalStateRef,
         boilingTube01Ref,arrowBoilingTube01Ref,arrowMeasuringCylnder,graduatedCylinder100Ref,deliveryTubeBungRef,
         arrowMeasuringCylnder50,arrowTestube03Ref,arrowBromobutanRef,testube03CapRef,conicalBungRef,conicalBeakerRef02,
         seperatingFunnelRef,arrowSeparatingFunnelRef,separatingFunnelBungRef,graduatedBeaker50OriginalStateRef, conicalFlask02OriginalStateRef,
         heatingMantleRef,tableConicalPos,arrowHeatingMantleRef,heatingMantleBeakerPosRef,clampHandleRef,distillationHeadRef,condensorRef,
         arrowCondensorRef,waterOutTubeRef,waterInTubeRef,heatingMantleSurfaceRef,graduatedPipetteRef,arrowGraduatedPipette,
         testube02OriginalStateRef,graduatedPipetteOriginalStateRef,seperatingFunnelOriginalStateRef,arrowHeatingMatRef,heatingMatRef,
         bunsenBurnerRef,arrowBunsenBurner,gasTubeRef,arrowNichromeWireRef,nichromeWireRef,powderContainer,metalSaltRef,nichromeWirePowderRef,
         airHoleRef,frontWallRef,bottomWallRef,leftWallRef,rightWallRef,backWallRef,topWallRef,
         labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,arrowIodobutaneRef,arrowPipetteRef,meniscusMeasuringCylinder50Ref,
         meniscusMeasuringCylinder100Ref,meniscusBuretteRef,iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,
         arrowChlorobutaneRef,arrowTestube04Ref,arrowTestube05Ref,arrowTestube06Ref,testube01RefOriginalStateRef,testube03RefOriginalStateRef,
         testube04RefOriginalStateRef,testube05RefOriginalStateRef,testube06RefOriginalStateRef,testubeRack01Ref,testube07Ref,
         pipetteRefOriginalStateRef,arrowAmmoniaBottleRef,ammoniaBottleRef,deliveryTubeRef02,testube03bungRef,ammoniaBottleCapRef
         
  } = useContext(ModelContext);

  const {setConcialGasAnimationAction,setDeliveryAnimationActions,distillationGasAnimationActions,setDistillationGasAnimationActions} = useContext(InteractionContext)

  const { scene, animations } = useGLTF(`${import.meta.env.BASE_URL}VirtualChemLab.glb`)
  const { actions, names } = useAnimations(animations, scene)

  const [isCompactScreen, setIsCompactScreen] = useState(() => window.innerWidth <= 1024)

  const hidePourObjects = (objectRef) => {
  if (!objectRef.current) return

  objectRef.current.traverse((child) => {
    if (child.name?.toLowerCase().includes("pour")) {
      child.visible = false
    }
  })
}

  const hideConicalGasObjects = (objectRef) => {
  if (!objectRef.current) return

  objectRef.current.traverse((child) => {
    if (child.name?.toLowerCase().includes("gas")) {
      child.visible = false
    }
  })
}

const hideBubblesObjects = (root) => {
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase() || ""

    if (childName.includes("bubble")) {
      child.visible = false

      child.traverse((labelChild) => {
        labelChild.visible = false
      })
    }
  })
}


const hideFlameObjects = (root) => {
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase() || ""

    if (childName.includes("flame")) {
      child.visible = false

      child.traverse((labelChild) => {
        labelChild.visible = false
      })
    }
  })
}

const hideLabelObjects = (root) => {
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase() || ""

    if (childName.includes("label")) {
      child.visible = false

      child.traverse((labelChild) => {
        labelChild.visible = false
      })
    }
  })
}

  const hidePrecipitateObjects = (root) => {
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase()

    if (childName?.includes("precipitate")) {
      child.visible = false
      // console.log("Precipitate hidden:", child.name)
    }
  })
}


 const hideBungObjects = (root) => {
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase()

    if (childName?.includes("bung")) {
      child.visible = false
      // console.log("Precipitate hidden:", child.name)
    }
  })
}



 const hidePowderObjects = (root) => {
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase()

    if (childName?.includes("powder")) {
      child.visible = false
      // console.log("Precipitate hidden:", child.name)
    }
  })
}

 const hideDropletObjects = (root) => {
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase()

    if (childName?.includes("droplet")) {
      child.visible = false
      // console.log("Precipitate hidden:", child.name)
    }
  })
}

const hideSaltBits = (root) => {
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase()

    if (childName?.includes("salt-pottasium-carbonate-bits")) {
      child.visible = false
      // console.log("Precipitate hidden:", child.name)
    }
  })
}

const hideLiquidObjects=(root)=>{
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase()

    if (childName?.includes("liquid")) {
      child.visible = false
      // console.log("Precipitate hidden:", child.name)
    }
  })
}

const hideCloudObjects=(root)=>{
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase()

    if (childName?.includes("cloud")) {
      child.visible = false
      // console.log("Precipitate hidden:", child.name)
    }
  })
}

const hideVerticalObjects=(root)=>{
  if (!root) return

  root.traverse((child) => {
    const childName = child.name?.toLowerCase()

    if (childName?.includes("vertical")) {
      child.visible = false
      // console.log("Precipitate hidden:", child.name)
    }
  })
}

  useEffect(() => {
  console.log("Available animations:", names)

  if (names.length === 0) {
    console.warn("No animations found in VirtualChemLab.glb")
    return
  }

  const action = actions[names[3]]

  const actionDeliveryGas01 = actions["delivery-gas-bubbleAction"]
  const actionDeliveryGas02 = actions["delivery-gas-bubbleAction.001"]
  const actionDeliveryGas03 = actions["delivery-gas-bubbleAction.002"]

  const actionDistillationGas01 = actions[names[0]]
  const actionDistillationGas02 = actions[names[1]]
  const actionDistillationGas03 = actions[names[2]]

  setDistillationGasAnimationActions({
    distillationGas01: actionDistillationGas01,
    distillationGas02: actionDistillationGas02,
    distillationGas03:actionDistillationGas03
  })

  setDeliveryAnimationActions({
    deliveryGas01 :actionDeliveryGas01 ,
    deliveryGas02 :actionDeliveryGas02 ,
    deliveryGas03 :actionDeliveryGas03
  })

  if (!action) return

  action.reset()
  action.setLoop(THREE.LoopOnce, 1)
  action.clampWhenFinished = true
  action.paused = true
  action.play()

  setDropperAnimationAction(action)

  return () => {
    action.stop()
    setDropperAnimationAction(null)
  }
}, [actions, names, setDropperAnimationAction])




  useEffect(() => {
    chairRef.current = scene.getObjectByName('main-chair')
    gogglesRef.current = scene.getObjectByName('Goggles');
    gloveleftRef.current = scene.getObjectByName('main-glove-left');
    gloverightRef.current = scene.getObjectByName('main-glove-right');

    frontWallRef.current = scene.getObjectByName('front-wall');
    leftWallRef.current = scene.getObjectByName('left-wall');
    bottomWallRef.current = scene.getObjectByName('bottom-wall');
    rightWallRef.current = scene.getObjectByName('right-wall');
    backWallRef.current = scene.getObjectByName('back-wall');
    topWallRef.current = scene.getObjectByName('top-wall');

    normalBeakerRef.current = scene.getObjectByName('main-normal-beaker');
    conicalBeakerRef.current = scene.getObjectByName('main-Conical-Flask');
    heatingMantleRef.current = scene.getObjectByName("heating-mantle")
    heatingMantleRef.current.visible = false
    heatingMantleBeakerPosRef.current =scene.getObjectByName("heating-mantle-beaker-pos");
    clampHandleRef.current = scene.getObjectByName("clamp-handle");
    condensorRef.current = scene.getObjectByName("condensor");
    graduatedPipetteRef.current = scene.getObjectByName("graduated-pipette")
    graduatedPipetteRef.current.visible = false
    
    airHoleRef.current = scene.getObjectByName('bunsen-air-hole');
    airHoleRef.current.visible = false
    
    hidePourObjects(normalBeakerRef)
    hidePourObjects(conicalBeakerRef)
    hidePourObjects(volumetricRef)
    hidePourObjects(testube01Ref)
    hidePourObjects(testube02Ref)
    hidePourObjects(testube03Ref)
    hidePourObjects(testube04Ref)
    hidePourObjects(testube05Ref)
    hidePourObjects(testube06Ref);
    hideConicalGasObjects(conicalBeakerRef)
    // hideConicalGasObjects(boilingTube01Ref)

    roundBeakerRef.current = scene.getObjectByName('main-Round-bottom-flask');
    roundBeakerRef.current.visible = false

    graduatedBeakerRef.current = scene.getObjectByName('main-graduated-cylinder');
    spoonRef.current = scene.getObjectByName('main-spoon');
    saltRef.current = scene.getObjectByName('main-salt')
    redLitmusRef.current = scene.getObjectByName('main-red-litmus')
    blueLitmusRef.current = scene.getObjectByName('main-blue-litmus');
    testube01Ref.current = scene.getObjectByName('main-testube-01');
    testube02Ref.current = scene.getObjectByName('main-testube-02');
    testube03Ref.current = scene.getObjectByName('main-testube-03');
    testube04Ref.current = scene.getObjectByName('main-testube-04');
    testube05Ref.current = scene.getObjectByName('main-testube-05');
    testube06Ref.current = scene.getObjectByName('main-testube-06');
    testube07Ref.current = scene.getObjectByName('main-testube-07')
    testube07Ref.current.visible = false    
    filterPaperRef.current = scene.getObjectByName('main-filter-paper');
    metalSaltRef.current = scene.getObjectByName("metal-salt");
    metalSaltRef.current.visible = false
    heatingMatRef.current = scene.getObjectByName("heating-mat");
    heatingMatRef.current.visible = false;

    labelIodobutaneRef.current = scene.getObjectByName("label-iodobutane");
    labelBromobutaneRef.current = scene.getObjectByName("label-bromobutane");
    labelChlorobutaneRef.current = scene.getObjectByName("label-chlorobutane");    

    iodobutanebottleCapRef.current = scene.getObjectByName("iodobutane-bottle-cap")
    bromobutanebottleCapRef.current = scene.getObjectByName("bromobutane-bottle-cap")
    chlorobutanebottleCapRef.current = scene.getObjectByName("chlorobutane-bottle-cap")

    nichromeWirePowderRef.current = scene.getObjectByName("nichrome-wire-powder")
    nichromeWirePowderRef.current.visible = false

    mainDropperRef.current = scene.getObjectByName('main-dropper');
    mainDropperRef.current.visible = false

    bunsenBurnerRef.current= scene.getObjectByName("bunsen-burner");
    nichromeWireRef.current = scene.getObjectByName("nichrome-wire")

    distillationHeadRef.current = scene.getObjectByName("distillation-head");

    seperatingFunnelRef.current = scene.getObjectByName("separating-funnel");
    seperatingFunnelRef.current.visible = false
    mainPolystereneRef.current = scene.getObjectByName('mainPolystyrene');
    mainPolysterene2Ref.current = scene.getObjectByName('mainPolysterene2')

    testube01CapRef.current = scene.getObjectByName('testube-cap')
    testube01CapRef.current.visible = false

    testube03CapRef.current = scene.getObjectByName('testube-cap-03')
    testube03CapRef.current.visible = false

    waterOutTubeRef.current = scene.getObjectByName("water-out-tube")
    waterOutTubeRef.current.visible = false

    waterInTubeRef.current = scene.getObjectByName("water-in-tube")
    waterInTubeRef.current.visible = false

    heatingMantleSurfaceRef.current = scene.getObjectByName("mantle-heat-surface")

    kettleRef.current = scene.getObjectByName('kettle')
    kettleRef.current.visible = false
    volumetricRef.current = scene.getObjectByName('volumetric-flask');
    volumetricPipetteRef.current = scene.getObjectByName('volumetric-pipette');
    volumetricBung.current = scene.getObjectByName('volumetric-bung');
    volumetricBung.current.visible = false;
    boilingTube01Ref.current = scene.getObjectByName("boiliing-tube-01");
    graduatedCylinder100Ref.current = scene.getObjectByName("main-graduated-cylinder-100")
    deliveryTubeBungRef.current = scene.getObjectByName("delivery-tube-bung");
    conicalBeakerRef02.current = scene.getObjectByName("main-Conical-Flask-02");
     conicalBeakerRef02.current.visible = false
    sulfamicBottleRef.current = scene.getObjectByName("sulfamic-bottle")
    methylBottleRef.current = scene.getObjectByName("methyl-dropper-bottle")
    naohBottleRef.current = scene.getObjectByName('NaOH-bottle');
    naohLiquidRef.current = scene.getObjectByName('NaOH-bottle-liquid');

    gasTubeRef.current = scene.getObjectByName("gas-tube");
    gasTubeRef.current.visible = false

    testubeRack01Ref.current=scene.getObjectByName('testube-rack-01');

    ammoniaBottleRef.current = scene.getObjectByName("ammonia-bottle");
    ammoniaBottleRef.current.visible = false

    ammoniaBottleCapRef.current =scene.getObjectByName('ammonia-bottle-cap')

    conicalBeakerLiquidRef.current=scene.getObjectByName('conical-liquid-25.');

    iodobutaneBottleRef.current = scene.getObjectByName('iodobutane-bottle');
    bromobutaneBottleRef.current = scene.getObjectByName('bromobutane-bottle')
    pipetteRef.current = scene.getObjectByName('pipette')
    // pipetteRef.current.visible = false
    chlorobutaneBottleRef.current = scene.getObjectByName('chlorobutane-bottle')
    // chlorobutaneBottleRef.current.visible = false

    filterFoldedPaperRef.current = scene.getObjectByName('main-folded-paper')
    filterFoldedPaperRef.current.visible = false;

    meniscusMeasuringCylinder50Ref.current = scene.getObjectByName("meniscus-measuring-cylinder-50");
    meniscusMeasuringCylinder50Ref.current.visible = false;

    meniscusMeasuringCylinder100Ref.current = scene.getObjectByName("meniscus-measuring-100");
    meniscusMeasuringCylinder100Ref.current.visible = false

    meniscusBuretteRef.current = scene.getObjectByName("burette-meniscus");
    meniscusBuretteRef.current.visible = false

    funnelRef.current = scene.getObjectByName('main-funnel');
    powderContainer.current = scene.getObjectByName("metal-salt-container");
    powderContainer.current.visible = false

    normalBeakerLiquidRef.current = scene.getObjectByName('main-normal-beaker-liquid');
    if (normalBeakerLiquidRef.current) {
        normalBeakerLiquidRef.current.visible = false;
    }    
    
    conicalBeakerLiquidRef.current = scene.getObjectByName('main-Conical-Flask-liquid');
    if (conicalBeakerLiquidRef.current) {
    conicalBeakerLiquidRef.current.visible = false;
  }

  // saltContainerRef.current = scene.getObjectByName('salt-container')
  pottasiumCarbonateContainerRef.current = scene.getObjectByName('pottasium-carbonate-container');
  potassiumHydrogenCarbonateRef.current = scene.getObjectByName('potassium-hydrogencarbonate')

  digitalBalanceRef.current = scene.getObjectByName('mainMassBalance');
  balancePositionRef.current = scene.getObjectByName('balance-position')
  trayPointRef.current = scene.getObjectByName('tray-point-empty');

  mainBuiretteRef.current = scene.getObjectByName('main-buirette');

if (pipetteRef.current && !pipetteRefOriginalStateRef.current) {
  pipetteRefOriginalStateRef.current = {
    position: pipetteRef.current.position.clone(),
    rotation: pipetteRef.current.rotation.clone(),
    quaternion: pipetteRef.current.quaternion.clone(),
    scale: pipetteRef.current.scale.clone(),
    parent: pipetteRef.current.parent,
  }
}



if (mainBuiretteRef.current && !buretteOriginalStateRef.current) {
  buretteOriginalStateRef.current = {
    position: mainBuiretteRef.current.position.clone(),
    rotation: mainBuiretteRef.current.rotation.clone(),
    quaternion: mainBuiretteRef.current.quaternion.clone(),
    scale: mainBuiretteRef.current.scale.clone(),
    parent: mainBuiretteRef.current.parent,
  }
}


if (graduatedBeakerRef.current && !graduatedBeaker50OriginalStateRef.current) {
    graduatedBeaker50OriginalStateRef.current = {
    position: graduatedBeakerRef.current.position.clone(),
    rotation:graduatedBeakerRef.current.rotation.clone(),
    quaternion: graduatedBeakerRef.current.quaternion.clone(),
    scale: graduatedBeakerRef.current.scale.clone(),
    parent: graduatedBeakerRef.current.parent,
  }
}

if (conicalBeakerRef02.current && ! conicalFlask02OriginalStateRef.current) {
    conicalFlask02OriginalStateRef.current = {
    position: conicalBeakerRef02.current.position.clone(),
    rotation:conicalBeakerRef02.current.rotation.clone(),
    quaternion: conicalBeakerRef02.current.quaternion.clone(),
    scale: conicalBeakerRef02.current.scale.clone(),
    parent: conicalBeakerRef02.current.parent,
  }
}
if (testube05Ref.current && !testube05RefOriginalStateRef.current) {
    testube05RefOriginalStateRef.current = {
    position: testube05Ref.current.position.clone(),
    rotation:testube05Ref.current.rotation.clone(),
    quaternion: testube05Ref.current.quaternion.clone(),
    scale: testube05Ref.current.scale.clone(),
    parent: testube05Ref.current.parent,
  }
}

if (testube03Ref.current && !testube03RefOriginalStateRef.current) {
    testube03RefOriginalStateRef.current = {
    position: testube03Ref.current.position.clone(),
    rotation:testube03Ref.current.rotation.clone(),
    quaternion: testube03Ref.current.quaternion.clone(),
    scale: testube03Ref.current.scale.clone(),
    parent: testube03Ref.current.parent,
  }
}
if (testube06Ref.current && !testube06RefOriginalStateRef.current) {
    testube06RefOriginalStateRef.current = {
    position: testube06Ref.current.position.clone(),
    rotation:testube06Ref.current.rotation.clone(),
    quaternion: testube06Ref.current.quaternion.clone(),
    scale: testube06Ref.current.scale.clone(),
    parent: testube06Ref.current.parent,
  }
}

if (testube01Ref.current && !testube01RefOriginalStateRef.current) {
    testube01RefOriginalStateRef.current = {
    position: testube01Ref.current.position.clone(),
    rotation:testube01Ref.current.rotation.clone(),
    quaternion: testube01Ref.current.quaternion.clone(),
    scale: testube01Ref.current.scale.clone(),
    parent: testube01Ref.current.parent,
  }
}
if (testube04Ref.current && !testube04RefOriginalStateRef.current) {
    testube04RefOriginalStateRef.current = {
    position: testube04Ref.current.position.clone(),
    rotation:testube04Ref.current.rotation.clone(),
    quaternion: testube04Ref.current.quaternion.clone(),
    scale: testube04Ref.current.scale.clone(),
    parent: testube04Ref.current.parent,
  }
}
if (testube02Ref.current && ! testube02OriginalStateRef.current) {
    testube02OriginalStateRef.current = {
    position: testube02Ref.current.position.clone(),
    rotation:testube02Ref.current.rotation.clone(),
    quaternion: testube02Ref.current.quaternion.clone(),
    scale: testube02Ref.current.scale.clone(),
    parent: testube02Ref.current.parent,
  }
}

if (seperatingFunnelRef.current && !seperatingFunnelOriginalStateRef.current) {
    seperatingFunnelOriginalStateRef.current = {
    position: seperatingFunnelRef.current.position.clone(),
    rotation:seperatingFunnelRef.current.rotation.clone(),
    quaternion: seperatingFunnelRef.current.quaternion.clone(),
    scale: seperatingFunnelRef.current.scale.clone(),
    parent: seperatingFunnelRef.current.parent,
  }
}

if (graduatedPipetteRef.current && !graduatedPipetteOriginalStateRef.current) {
    graduatedPipetteOriginalStateRef.current = {
    position: graduatedPipetteRef.current.position.clone(),
    rotation:graduatedPipetteRef.current.rotation.clone(),
    quaternion: graduatedPipetteRef.current.quaternion.clone(),
    scale: graduatedPipetteRef.current.scale.clone(),
    parent: graduatedPipetteRef.current.parent,
  }
}

  buretteClampRef.current = scene.getObjectByName('mainBuretteClamp');
  mainThermometerRef.current = scene.getObjectByName('mainThermometer');
  thermometerLiquidRef.current = scene.getObjectByName('Thermometer-liquid');
  mainPolystereneLid.current = scene.getObjectByName('polysterene-cup-lid');
  phenopthalineBottleRef.current = scene.getObjectByName('phenopthaline-dropper-bottle');
  conicalBungRef.current = scene.getObjectByName('conical-bung');
  
  separatingFunnelBungRef.current = scene.getObjectByName("separating-funnel-bung")
  separatingFunnelBungRef.current.visible = false

  waterBottleRef.current = scene.getObjectByName('water-bottle');
  naohBottleRef.current.visible = false

  deliveryTubeRef02.current =scene.getObjectByName('delivery-tube-02');
  deliveryTubeRef02.current.visible = false

  testube03bungRef.current = scene.getObjectByName('testube03-bung');
  testube03bungRef.current.visible = false
  
  hidePrecipitateObjects(scene)
  hideLiquidObjects(scene)
  hideSaltBits(scene)
  hidePowderObjects(scene)
  hideLabelObjects(scene)
  hideBungObjects(scene)
  hideCloudObjects(scene)
  hideVerticalObjects(scene);
  hideDropletObjects(scene);
  hideBubblesObjects(scene);
  hideFlameObjects(scene)

 thermometerLiquidRef.current.visible=true;
 naohLiquidRef.current.visible = true

  }, [scene])


  useEffect(() => {    

      arrowAmmoniaBottleRef.current = scene.getObjectByName("ammonia-bottle-arrow")
      arrowAmmoniaBottleRef.current.visible = false

      arrowChairRef.current = scene.getObjectByName('chair-arrow');
      arrowChairRef.current.visible = false

      arrowNormalBeakerRef.current = scene.getObjectByName('normalBeakerArrow');
      arrowNormalBeakerRef.current.visible = false;

      arrowGogglesRef.current = scene.getObjectByName('goggles-arrow');
      arrowGogglesRef.current.visible = false;

      arrowLeftGloveRef.current = scene.getObjectByName('gloves-left-arrow');
      arrowLeftGloveRef.current.visible = false;
      
      arrowRightGloveRef.current = scene.getObjectByName('gloves-right-arrow');
      arrowRightGloveRef.current.visible = false;
      
      arrowRedLitmusRef.current = scene.getObjectByName('red-litmus-arrow');
      arrowRedLitmusRef.current.visible = false;

      arrowConicalFlaskRef.current = scene.getObjectByName('conicalFlaskArrow');
      arrowConicalFlaskRef.current.visible = false

      arrowSpoonRef.current = scene.getObjectByName('spoon-arrow')
      arrowSpoonRef.current.visible = false

      arrowVolumetricPipette.current = scene.getObjectByName('volumetric-pipette-arrow')
      arrowVolumetricPipette.current.visible = false

      // arrowSaltContainerRef.current = scene.getObjectByName('salt-container-arrow');
      // arrowSaltContainerRef.current.visible = false;

      arrowDropperRef.current =  scene.getObjectByName('dropper-arrow');
      arrowDropperRef.current.visible = false;

      arrowTestube01Ref.current = scene.getObjectByName('testube-arrow-01')
      arrowTestube01Ref.current.visible = false;

      arrowTestube02Ref.current = scene.getObjectByName('testube-arrow-02')
      arrowTestube02Ref.current.visible = false;

      arrowPolystereneRef.current = scene.getObjectByName('main-polysterene-arrow');
      arrowPolystereneRef.current.visible = false;

      arrowPottasiumCarbonateRef.current = scene.getObjectByName('pottasium-carbonate-container-arrow');
      arrowPottasiumCarbonateRef.current.visible = false

      arrowBalanceRef.current = scene.getObjectByName('balance-arrow');
      arrowBalanceRef.current.visible = false

      arrowBuirette.current = scene.getObjectByName('buirette-arrow');
      arrowBuirette.current.visible = false;

      arrowBuretteClampRef.current = scene.getObjectByName('burette-clamp-arrow');
      arrowBuretteClampRef.current.visible = false

      arrowThermometerRef.current = scene.getObjectByName('thermometer-arrow');
      arrowThermometerRef.current.visible = false

      arrowLidPolysterene.current = scene.getObjectByName('polysterene-lid-arrow');
      arrowLidPolysterene.current.visible = false;

      arrowPotassiumHydrogenCarbonateRef.current = scene.getObjectByName('potassium-hydrogencarbonate-arrow')
      arrowPotassiumHydrogenCarbonateRef.current.visible = false;

      arrowKettleRef.current = scene.getObjectByName('kettle-arrow');
      arrowKettleRef.current.visible = false

      arrowVolumetricRef.current = scene.getObjectByName("volumetric-flask-arrow")
      arrowVolumetricRef.current.visible = false

      arrowFunnelRef.current = scene.getObjectByName("funnel-arrow")
      arrowFunnelRef.current.visible = false;

      arrowNaohBottleRef.current = scene.getObjectByName("naoh-bottle-arrow");
      arrowNaohBottleRef.current.visible = false;

      arrowSulfamicRef.current = scene.getObjectByName("sulfamic-bottle-arrow");
      arrowSulfamicRef.current.visible = false;

      arrowMethylBottleRef.current = scene.getObjectByName("methyl-dropper-arrow");
      arrowMethylBottleRef.current.visible = false

      arrowWaterBottleRef.current = scene.getObjectByName("water-bottle-arrow")
      arrowWaterBottleRef.current.visible = false;

      arrowBoilingTube01Ref.current = scene.getObjectByName("boiling-tube-arrow")
      arrowBoilingTube01Ref.current.visible = false

      arrowMeasuringCylnder.current = scene.getObjectByName("main-graduated-cylinder-arrow")
      arrowMeasuringCylnder.current.visible = false 

      arrowMeasuringCylnder50.current = scene.getObjectByName("main-graduated-cylinder-50-arrow")
      arrowMeasuringCylnder50.current.visible = false

      arrowTestube03Ref.current = scene.getObjectByName("testube-arrow-03")
      arrowTestube03Ref.current.visible = false;

      arrowBromobutanRef.current = scene.getObjectByName("bromobutane-bottle-arrow")
      arrowBromobutanRef.current.visible = false;

      arrowSeparatingFunnelRef.current = scene.getObjectByName("saperating-funnel-arrow");
      arrowSeparatingFunnelRef.current.visible = false;

      arrowHeatingMantleRef.current = scene.getObjectByName("arrow-heating-mantle");
      arrowHeatingMantleRef.current.visible = false;

      arrowCondensorRef.current = scene.getObjectByName("condensor-arrow");
      arrowCondensorRef.current.visible = false;

      arrowGraduatedPipette.current = scene.getObjectByName("graduated-pipette-arrow")
      arrowGraduatedPipette.current.visible = false;

      arrowHeatingMatRef.current = scene.getObjectByName("heating-mat-arrow");
      arrowHeatingMatRef.current.visible = false

      arrowBunsenBurner.current = scene.getObjectByName("bunsen-burner-arrow");
      arrowBunsenBurner.current.visible = false

      arrowNichromeWireRef.current = scene.getObjectByName("arrow-nichrome-wire");
      arrowNichromeWireRef.current.visible = false

      arrowIodobutaneRef.current = scene.getObjectByName('arrow-iodobutane')
      arrowIodobutaneRef.current.visible = false

      arrowPipetteRef.current = scene.getObjectByName('arrow-pipette')
      arrowPipetteRef.current.visible = false

      arrowChlorobutaneRef.current = scene.getObjectByName("chlorobutane-arrow")
      arrowChlorobutaneRef.current.visible = false

      arrowTestube04Ref.current = scene.getObjectByName('testube-04-arrow')
      arrowTestube04Ref.current.visible = false
      arrowTestube05Ref.current = scene.getObjectByName('testube-05-arrow')
      arrowTestube05Ref.current.visible = false
      arrowTestube06Ref.current = scene.getObjectByName('testube-06-arrow')
      arrowTestube06Ref.current.visible = false


  }, [scene])


  useEffect(()=>{
    tableConicalPos.current = scene.getObjectByName("conical-table-pos")
  },[scene])

  const hasSavedModelsRef = useRef(false)

useEffect(() => {
  if (hasSavedModelsRef.current) return

  const labModels = [



    normalBeakerRef,
    conicalBeakerRef,
    conicalBeakerRef02,
    roundBeakerRef,
    graduatedBeakerRef,

    normalBeakerLiquidRef,
    conicalBeakerLiquidRef,
    thermometerLiquidRef,
    BuretteLiquidRef,
    naohLiquidRef,

    spoonRef,
    saltRef,
    saltContainerRef,

    redLitmusRef,
    blueLitmusRef,

    testube01Ref,
    testube02Ref,
    testube03Ref,
    testube04Ref,
    testube05Ref,
    testube06Ref,

    testube01CapRef,
    testube03CapRef,

    filterPaperRef,
    filterFoldedPaperRef,
    funnelRef,

    mainDropperRef,

    mainPolystereneRef,
    mainPolysterene2Ref,
    mainPolystereneLid,

    pottasiumCarbonateContainerRef,
    potassiumHydrogenCarbonateRef,

    digitalBalanceRef,

    mainBuiretteRef,
    buretteClampRef,
    mainThermometerRef,

    kettleRef,
    pipetteRef,

    iodobutaneBottleRef,
    bromobutaneBottleRef,
    chlorobutaneBottleRef,

    volumetricRef,
    volumetricPipetteRef,
    volumetricBung,

    phenopthalineBottleRef,
    sulfamicBottleRef,
    methylBottleRef,
    naohBottleRef,
    waterBottleRef,

    boilingTube01Ref,
    graduatedCylinder100Ref,
    deliveryTubeBungRef,
    conicalBungRef,

    seperatingFunnelRef,
    separatingFunnelBungRef,

    heatingMantleRef,
    clampHandleRef,
    distillationHeadRef,
    condensorRef,
    heatingMantleSurfaceRef,
    heatingMatRef,

    waterInTubeRef,
    waterOutTubeRef,

    graduatedPipetteRef,

    bunsenBurnerRef,
    gasTubeRef,
    airHoleRef,
    
    nichromeWireRef,
    nichromeWirePowderRef,

    powderContainer,
    metalSaltRef,
    normalPrecipitateRef,
    testube07Ref,
    ammoniaBottleRef
  ]

  labModels.forEach((modelRef) => {
    if (modelRef.current) {
      saveModelStartState(modelRef.current)
    }
  })

  hasSavedModelsRef.current = true
}, [])


  return (
    <>
      <primitive
        object={scene}
        scale={isCompactScreen? 0.44: 0.5}
        position={[0, 0, 0]}
      />

    </>
  )
}

export default ChemEnvironment