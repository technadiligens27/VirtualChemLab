import { useContext, useEffect, useMemo, useRef, useState } from "react"
import { advance, useThree } from "@react-three/fiber"
import { Html } from "@react-three/drei"
import * as THREE from "three"
import './ClickBeaker.css'
import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"
import HoldLeft from "../HoldLeft/HoldLeft"
import HoldRight from "../HoldRight/HoldRight"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import ClickHitbox from "../ClickHitbox/ClickHitbox"

const ClickObject = () => {
  const {
    selectedLeftHand,
    setSelectedLeftHand,
    selectedRightHand,
    setSelectedRightHand,

    isFillBeakerBoxOpen,
    setIsFillBeakerBoxOpen,

    setIsFillUpBeaker,
    setFillBeakerHand,

    isDragging,

    isStirMode,
    setIsStirMode,
    setIsLitmusMode,
    isLitmusMode,

    isFilterFolded,
    setIsFilterFolded,

    isFilterInFunnel,
    setIsFilterInFunnel,

    isFunnelMode,
    setIsFunnelMode,
    clickedModel,setClickedModel,
    isObjectInfo,setIsObjectInfo,
    spoonHasSalt, setSpoonHasSalt,
    setIsAddSalt,
    isDropperPlaced,setIsDropperPlaced,
    isPlacePolysterene,setIsPlacePolysterene,
    setIsPottasiumCarobnateInSpoon,setIsPourIntoTestube,
    isPourIntoTestube,setIsWeighTestube,isWeighTestube,
    isClampInCenter,setIsClampInCenter,setIsPlaceThermometer,
    isPlaceThermometer,setIsPolystereneStirMode,isPolystereneStirMode,setIsPotassiumHydrogenCarbonateInSpoon,
    isThermometerRisen,setIsThermometerRisen,setIsPolystereneCovered,isPolystereneCovered,
    fillBeakerModel,setFillBeakerModel,isPipetteMode,setIsPipetteMode,setTestubesInBeaker,isVolumetricPipetteMode,
    setIsVolumetricPipetteMode,isPhenopthalinePourMode,setIsPhenopthalinePourMode,isCleanBeaker,setIsCleanBeaker,
    isSulfamicInSpoon,setIsSulfamicInSpoon,isFillToMark,setIsFillToMark,isPottasiumCarobnateInSpoon,isPotassiumHydrogenCarbonateInSpoon,
    isClampTestube,setIsClampTestube,setIsModelCentre,isDeliveryTubeConnected,setIsDeliveryTubeConnected,
    isPourModeDeliveryTube,setIsPourModeDeliveryTube,setIsAddFunnelToMode,isAddFunnelToMode,
    setIsPlaceInMantle,setIsAddDistillationHead,isAddWarmWater,setIsAddWarmWater,isPlaceModelInBeaker,setIsPlaceModelInBeaker,
    isModelInHeatingMat,setIsModelInHeatingMat,setIsDipMode,setShowBunsenFlame,setIsAirHoleOpen,selectedObjectName,setSelectedObjectName,
    setIsInsertTubesInBeaker,isDeliveryTube02,setIsDeliveryTube02
  } = useContext(InteractionContext)

  const {
    normalBeakerRef,
    conicalBeakerRef,
    roundBeakerRef,

    spoonRef,
    redLitmusRef,
    blueLitmusRef,

    testube01Ref,
    testube02Ref,
    testube03Ref,
    testube04Ref,
    testube05Ref,
    testube06Ref,

    filterPaperRef,
    filterFoldedPaperRef,
    saltContainerRef,

    funnelRef,mainDropperRef,
    mainPolystereneRef,
    pottasiumCarbonateContainerRef,
    digitalBalanceRef,
    mainBuiretteRef,
    buretteClampRef,
    mainThermometerRef,
    mainPolysterene2Ref,
    thermometerLiquidRef,
    potassiumHydrogenCarbonateRef,
    kettleRef,pipetteRef,iodobutaneBottleRef,
    bromobutaneBottleRef,chlorobutaneBottleRef,volumetricPipetteRef,
    volumetricRef,volumetricBung,phenopthalineBottleRef,
    sulfamicBottleRef,methylBottleRef,naohBottleRef,waterBottleRef,conicalFlask02OriginalStateRef,
    boilingTube01Ref,graduatedCylinder100Ref,graduatedBeakerRef,conicalBungRef,graduatedPipetteRef,
    conicalBeakerRef02,seperatingFunnelRef,separatingFunnelBungRef,heatingMantleRef,condensorRef,waterOutTubeRef,waterInTubeRef,
    heatingMatRef,bunsenBurnerRef,gasTubeRef,nichromeWireRef,powderContainer,testube01RefOriginalStateRef,
    testube04RefOriginalStateRef,testube02OriginalStateRef,testube05RefOriginalStateRef,testube03RefOriginalStateRef,testube06RefOriginalStateRef,
    testubeRack01Ref,ammoniaBottleRef
  } = useContext(ModelContext)

  const { lessonStep,setSelectedLesson,setShowErrorMsgNo, isMainGuideline,selectedLesson,isTutorialMode,setLessonStep,safetyStep} =
    useContext(MainGuidelineContext)

 const {isBalancePlaced,setIsBalancePlaced,isBuiretteClamped,setIsBuiretteClamped,setIsInvertCylinder,setIsInsertThermometer,
  isBeakerNearClamp,setIsBeakerNearClamp,setIsInsertCondensor,setIsMantleTurnedOn,setShowPowderBox,setIsAddLiquid} = useContext(InteractionContext)  

  const { camera, gl, scene } = useThree()

  const [selectedObject, setSelectedObject] = useState(null)

  const flatOriginalTransformRef = useRef(null)
  const foldedOriginalTransformRef = useRef(null);
  const thermometerOriginalTransformRef = useRef(null)

  const testube01RackRef = useRef(null)  
  const testube02RackRef = useRef(null)
  const testube03RackRef = useRef(null)
  const testube04RackRef = useRef(null)
  const testube05RackRef = useRef(null)
  const testube06RackRef = useRef(null)

  const selectableObjects = useMemo(
    () => [
      {
        name: "main-normal-beaker",
        ref: normalBeakerRef,
      },
      {
        name: "main-Conical-Flask",
        ref: conicalBeakerRef,
      },
      {
        name: "main-Round-bottom-flask",
        ref: roundBeakerRef,
      },
      {
        name: "main-graduated-cylinder",
        ref: graduatedBeakerRef,
      },
      {
        name: "main-spoon",
        ref: spoonRef,
      },
      {
        name: "main-red-litmus",
        ref: redLitmusRef,
      },
      {
        name: "main-blue-litmus",
        ref: blueLitmusRef,
      },
      {
        name: "main-testube-01",
        ref: testube01Ref,
      },
      {
        name: "main-testube-02",
        ref: testube02Ref,
      },
      {
        name: "main-testube-03",
        ref: testube03Ref,
      },
            {
        name: "main-testube-04",
        ref: testube04Ref,
      },
      {
        name: "main-testube-05",
        ref: testube05Ref,
      },
      {
        name: "main-testube-06",
        ref: testube06Ref,
      },
      {
        name: "main-filter-paper",
        ref: filterPaperRef,
      },
      {
        name: "main-folded-paper",
        ref: filterFoldedPaperRef,
      },
      {
        name: "main-funnel",
        ref: funnelRef,
      },
      {
        name: "salt-container",
        ref:saltContainerRef
      },

      {
        name: "main-dropper",
        ref:mainDropperRef
      },

      {
        name:'mainPolysterene',
       ref:mainPolystereneRef
      },
      {
        name:'pottasium-carbonate-container',
        ref:pottasiumCarbonateContainerRef
      },
      {
        name:'mainMassBalance',
        ref:digitalBalanceRef
      },
      {
        name:'main-buirette',
        ref:mainBuiretteRef
      },
      {
        name:'mainBuretteClamp',
        ref:buretteClampRef
      },
      {
        name:'mainThermometer',
        ref: mainThermometerRef
      },
      {
        name:'mainPolysterene2',
        ref:mainPolysterene2Ref
      },
      {
        name : 'potassium-hydrogencarbonate',
        ref:potassiumHydrogenCarbonateRef
     },

      {
        name:'kettle',
        ref:kettleRef
      },
      {
        name:'pipette',
        ref:pipetteRef
      },
      {
        name:'iodobutane-bottle',
        ref:iodobutaneBottleRef
      },
      {
        name:'bromobutane-bottle',
        ref:bromobutaneBottleRef
      },
      {
        name:'chlorobutane-bottle',
        ref:chlorobutaneBottleRef
      },
      {
        name:'volumetric-flask',
        ref:volumetricRef
      },
      {
        name:"volumetric-pipette",
        ref:volumetricPipetteRef
      },
      {
        name:"phenopthaline-dropper-bottle",
        ref:phenopthalineBottleRef
      },
      {
        name:"sulfamic-bottle",
        ref:sulfamicBottleRef
      },
      {
        name:"methyl-dropper-bottle",
        ref:methylBottleRef
      },
      {
        name:"NaOH-bottle",
        ref:naohBottleRef
      },
      {
        name:"water-bottle",
        ref:waterBottleRef
      },
      {
        name:"boiliing-tube-01",
        ref:boilingTube01Ref
      },
      {
        name:"main-graduated-cylinder-100",
        ref:graduatedCylinder100Ref
      },
      {
        name:"main-Conical-Flask-02",
        ref:conicalBeakerRef02
      },
      {
        name:"separating-funnel",
        ref:seperatingFunnelRef
      },
      {
        name:"heating-mantle",
        ref:heatingMantleRef
      },
      {
        name:"condensor",
        ref:condensorRef
      },
      {
        name:"graduated-pipette",
        ref:graduatedPipetteRef
      },
      {
        name:"heating-mat",
        ref:heatingMatRef
      },
      {
        name:"bunsen-burner",
        ref:bunsenBurnerRef
      },
      {
        name:"nichrome-wire",
        ref:nichromeWireRef
      },
      {
        name:"metal-salt-container",
        ref:powderContainer
      },
      {
        name:"testube-rack-01",
        ref:testubeRack01Ref
      },
      {
        name:"ammonia-bottle",
        ref:ammoniaBottleRef
      }
      ],
    [
      seperatingFunnelRef,bunsenBurnerRef,nichromeWireRef,ammoniaBottleRef,
      normalBeakerRef,powderContainer,
      conicalBeakerRef,testubeRack01Ref,
      roundBeakerRef,
      graduatedBeakerRef,
      spoonRef,
      redLitmusRef,
      blueLitmusRef,
      testube01Ref,
      testube02Ref,
      testube03Ref,
      filterPaperRef,
      filterFoldedPaperRef,
      funnelRef,
      mainDropperRef,
      mainPolystereneRef,
      pottasiumCarbonateContainerRef,
      digitalBalanceRef,
      mainBuiretteRef,
      buretteClampRef,
      mainPolysterene2Ref,
      potassiumHydrogenCarbonateRef,
      kettleRef,pipetteRef,
      bromobutaneBottleRef,
      chlorobutaneBottleRef,
      testube04Ref,testube05Ref,testube06Ref,
      volumetricPipetteRef,volumetricRef,
      volumetricPipetteRef,phenopthalineBottleRef,
      sulfamicBottleRef,methylBottleRef,
      naohBottleRef,waterBottleRef,condensorRef,
      boilingTube01Ref,graduatedCylinder100Ref,
      conicalBeakerRef02,heatingMantleRef,graduatedPipetteRef,
      heatingMatRef
    ]
  )

  const isSpoon = (name) => name === "main-spoon"

  const isFunnel = (name) => name === "main-funnel"

  const isLitmus = (name) => name?.toLowerCase().includes("litmus")

  const isDropper = (name) =>name === "main-dropper"

  const isTestTube = (name) => name === "main-testube-01" || name === "main-testube-02" || name === "main-testube-03" 
                                        || name === "main-testube-04" || name === "main-testube-05" || name === "main-testube-06"

  const isFlatFilterPaper = (name) =>
    name?.toLowerCase().includes("filter-paper")

  const isFoldedFilterPaper = (name) =>
    name?.toLowerCase().includes("folded-paper")

  const isAnyFilterPaper = (name) =>
    isFlatFilterPaper(name) || isFoldedFilterPaper(name)

  const getHandData = (hand) => {
    return hand === "left" ? selectedLeftHand : selectedRightHand
  }

  const setHandData = (hand, data) => {
    if (hand === "left") {
      setSelectedLeftHand(data)
    }

    if (hand === "right") {
      setSelectedRightHand(data)
    }
  }

  const clearHandData = (hand) => {
    if (hand === "left") {
      setSelectedLeftHand(null)
    }

    if (hand === "right") {
      setSelectedRightHand(null)
    }
  }

  const isClickedInsideObject = (clickedObject, mainObject) => {
    let current = clickedObject

    while (current) {
      if (current === mainObject) return true
      current = current.parent
    }

    return false
  }
  

  const copyTransform = (fromObject, toObject) => {
    if (!fromObject || !toObject) return

    toObject.position.copy(fromObject.position)
    toObject.rotation.copy(fromObject.rotation)
    toObject.scale.copy(fromObject.scale)
  }

  const applyTransform = (object, transform) => {
    if (!object || !transform) return

    if (transform.parent) {
      transform.parent.add(object)
    } else {
      scene.add(object)
    }

    object.position.copy(transform.position)
    object.rotation.copy(transform.rotation)
    object.scale.copy(transform.scale)
  }

  const saveOriginalFilterTransforms = () => {
    if (filterPaperRef.current && !flatOriginalTransformRef.current) {
      flatOriginalTransformRef.current = {
        parent: filterPaperRef.current.parent,
        position: filterPaperRef.current.position.clone(),
        rotation: filterPaperRef.current.rotation.clone(),
        scale: filterPaperRef.current.scale.clone(),
      }
    }

    if (
      filterFoldedPaperRef.current &&
      !foldedOriginalTransformRef.current
    ) {
      foldedOriginalTransformRef.current = {
        parent: filterFoldedPaperRef.current.parent,
        position: filterFoldedPaperRef.current.position.clone(),
        rotation: filterFoldedPaperRef.current.rotation.clone(),
        scale: filterFoldedPaperRef.current.scale.clone(),
      }
    }
  }

  const updateFilterPaperVisibility = () => {
    if (!filterPaperRef.current || !filterFoldedPaperRef.current) return

    const flatPaper = filterPaperRef.current
    const foldedPaper = filterFoldedPaperRef.current

    if (isFilterInFunnel) {
      flatPaper.visible = false
      foldedPaper.visible = true
      return
    }

    if (isFilterFolded) {
      flatPaper.visible = false
      foldedPaper.visible = true
    } else {
      flatPaper.visible = true
      foldedPaper.visible = false
    }
  }

  console.log(selectedObject?.name)

  useEffect(() => {
    saveOriginalFilterTransforms()
  }, [filterPaperRef, filterFoldedPaperRef])

  useEffect(() => {
    updateFilterPaperVisibility()
  }, [
    isFilterFolded,
    isFilterInFunnel,
    filterPaperRef,
    filterFoldedPaperRef,
  ])

  const foldFilterPaper = (hand) => {
    const flatPaper = filterPaperRef.current
    const foldedPaper = filterFoldedPaperRef.current

    if (!flatPaper || !foldedPaper) return

    const handData = getHandData(hand)

    copyTransform(flatPaper, foldedPaper)

    flatPaper.visible = false
    foldedPaper.visible = true

    const originalTransform = flatOriginalTransformRef.current

    const newHandData = {
      hand,
      name: "main-folded-paper",
      ref: filterFoldedPaperRef,

      originalParent: originalTransform?.parent || handData?.originalParent,
      originalPosition:
        originalTransform?.position?.clone() ||
        handData?.originalPosition?.clone(),
      originalRotation:
        originalTransform?.rotation?.clone() ||
        handData?.originalRotation?.clone(),
    }

    setHandData(hand, newHandData)

    setIsFilterFolded(true)
    setSelectedObject(null)
  }

  const unfoldFilterPaper = (hand) => {
    const flatPaper = filterPaperRef.current
    const foldedPaper = filterFoldedPaperRef.current

    if (!flatPaper || !foldedPaper) return

    const originalTransform = flatOriginalTransformRef.current

    copyTransform(foldedPaper, flatPaper)

    foldedPaper.visible = false
    flatPaper.visible = true

    applyTransform(foldedPaper, foldedOriginalTransformRef.current)

    const newHandData = {
      hand,
      name: "main-filter-paper",
      ref: filterPaperRef,

      originalParent: originalTransform?.parent || flatPaper.parent,
      originalPosition:
        originalTransform?.position?.clone() || flatPaper.position.clone(),
      originalRotation:
        originalTransform?.rotation?.clone() || flatPaper.rotation.clone(),
    }

    setHandData(hand, newHandData)

    setIsFilterFolded(false)
    setSelectedObject(null)
  }

  const handlePlaceBeaker = () => {
    if(selectedLesson==9 && lessonStep !==23){
      setShowErrorMsgNo(1)
      return
    }
    if(selectedLesson===8 && lessonStep!==26){
      setShowErrorMsgNo(1)
      return
    }

    
  setIsBeakerNearClamp(true);
  setSelectedObject(null);
}

  useEffect(()=>{
    setSelectedObjectName(selectedObject?.name)
  },[selectedObject])

  const handlePlaceBeakerRemove = ()=>{
    if(selectedLesson==9 && lessonStep!==25){
      setShowErrorMsgNo(1)
      return
    }
    setIsBeakerNearClamp(false)
    if(lessonStep===28 && selectedLesson===8){
      setLessonStep(28.5);
      moveObjectToLeftHand()
    }

    if(lessonStep===25 && selectedLesson===9){
      setLessonStep(26);
      moveObjectToLeftHand()
    }

    if(lessonStep===53 && selectedLesson===11.1){
      setLessonStep(54);      
    }

    if(lessonStep===70 && selectedLesson===11.1){
      setLessonStep(71);      
    }

    if(lessonStep===85 && selectedLesson===12.2){
      setLessonStep(87);      
    }

    setSelectedObject(null)
  }

  const handleCleanBeaker = ()=>{
    setIsCleanBeaker(true);
    setSelectedObject(null)
  }

  const moveObjectToLeftHand = () => {
  if (!selectedObject?.isHolding) return
  if (selectedLeftHand) {
    console.log("Left hand is already full")
    return
  }

  const currentHandData =
    selectedObject.hand === "right"
      ? selectedRightHand
      : selectedLeftHand

  if (!currentHandData) return

  setSelectedLeftHand({
    ...currentHandData,
    hand: "left",
  })

  if (selectedObject.hand === "right") {
    setSelectedRightHand(null)
  }

  setSelectedObject(null)

  console.log(
    currentHandData.name,
    "moved to left hand"
  )
}

  const moveObjectToRightHand = () => {
    if (!selectedObject?.isHolding) return

    if (selectedRightHand) {
      console.log("Right hand is already full")
      return
    }

    const currentHandData =
      selectedObject.hand === "left"
        ? selectedLeftHand
        : selectedRightHand

    if (!currentHandData) return

    setSelectedRightHand({
      ...currentHandData,
      hand: "right",
    })

    if (selectedObject.hand === "left") {
      setSelectedLeftHand(null)
    }

    setSelectedObject(null)

    console.log(
      currentHandData.name,
      "moved to right hand"
    )
  }

  useEffect(()=>{
    if(selectedLesson==11.1 && lessonStep==66){
      setIsClampInCenter(true)
    }
  },[selectedLesson,lessonStep])


  const handlePlaceBuretteInCentre = () => {

    if([12,12.1,12.2].includes(selectedLesson) && ![82,101].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }

    if([11,11.1].includes(selectedLesson) && ![50,57,67].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }

    console.log("Place burette in centre")
    setIsClampInCenter(true)
    setSelectedObject(null)

    // Add placement state here
    // setIsBuretteInCentre(true)
  }


  const placeFilterInFunnel = (hand) => {
    const foldedPaper = filterFoldedPaperRef.current
    const flatPaper = filterPaperRef.current

    if (!foldedPaper) return

    if (flatPaper) {
      flatPaper.visible = false
    }

    foldedPaper.visible = true
    foldedPaper.scale.set(1, 1, 1)

    setIsFilterInFunnel(true)
    setIsFilterFolded(true)

    clearHandData(hand)

    setSelectedObject(null)
  }

  const removeFilterFromFunnel = (funnelHand) => {
    const foldedPaper = filterFoldedPaperRef.current
    const flatPaper = filterPaperRef.current

    if (!foldedPaper) return

    const targetHand = funnelHand === "right" ? "left" : "right"

    const isTargetHandBusy =
      targetHand === "left" ? selectedLeftHand : selectedRightHand

    if (isTargetHandBusy) {
      console.log("Opposite hand is already full")
      return
    }

    const originalTransform = flatOriginalTransformRef.current

    if (flatPaper) {
      flatPaper.visible = false
    }

    foldedPaper.visible = true
    foldedPaper.scale.set(1, 1, 1)

    const newHandData = {
      hand: targetHand,
      name: "main-folded-paper",
      ref: filterFoldedPaperRef,

      originalParent: originalTransform?.parent || foldedPaper.parent,
      originalPosition:
        originalTransform?.position?.clone() || foldedPaper.position.clone(),
      originalRotation:
        originalTransform?.rotation?.clone() || foldedPaper.rotation.clone(),
    }

    setIsFilterInFunnel(false)
    setIsFilterFolded(true)

    setHandData(targetHand, newHandData)

    setSelectedObject(null)
  }

  const handleFilterVisibilityAfterKeepBack = (handData) => {
    if (isFilterFolded && isFoldedFilterPaper(handData.name)) {
      const flatPaper = filterPaperRef.current
      const foldedPaper = filterFoldedPaperRef.current

      if (flatPaper && foldedPaper) {
        flatPaper.visible = false
        foldedPaper.visible = true
      }
    }

    if (!isFilterFolded && isFlatFilterPaper(handData.name)) {
      const flatPaper = filterPaperRef.current
      const foldedPaper = filterFoldedPaperRef.current

      if (flatPaper && foldedPaper) {
        flatPaper.visible = true
        foldedPaper.visible = false
        applyTransform(foldedPaper, foldedOriginalTransformRef.current)
      }
    }
  }

  const handleModeAfterKeepBack = (handData) => {
    if (isLitmus(handData.name)) {
      setIsLitmusMode(false)
    }

    if (isSpoon(handData.name)) {
      setIsStirMode(false)
    }
  }

  
  useEffect(()=>{
    console.log("selectedLesson:",selectedLesson)
  },[selectedLesson])




 const keepBackOnTable = (hand) => {
  const handData = getHandData(hand)

  // =====================================================
  // GENERAL LESSON STEP VALIDATION
  // =====================================================

  if([24,24.1].includes(selectedLesson)){
    if(![15,28].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }

  if([23,23.1].includes(selectedLesson)){
    if(![0,12].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }
  if([22,22.1].includes(selectedLesson)){
    if(![0,15,27].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }

  if([21,21.1,21.2].includes(selectedLesson)){
    if(![0,15,27].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }

  if([20,20.1,20.2].includes(selectedLesson)){
    if(![0,44].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }

  if([19,19.1].includes(selectedLesson)){
    if(![19].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }
  if([18,18.1].includes(selectedLesson)){
    if(![0,17.5].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }

  if([17,17.1].includes(selectedLesson)){
    if(![0,17,20,23].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }
    if([16,16.1,16.2].includes(selectedLesson)){
    if(![10,17,24,38,44,50].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }

  if([15,15.2].includes(selectedLesson)){
    if(![0,12,24].includes(lessonStep)){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }
  }

  if ([12, 12.1, 12.2].includes(selectedLesson)) {
    if (![0,13,21,25,50,51,59,62,71,76,81,88,95,100,100.5].includes(lessonStep)) {
      setShowErrorMsgNo(1)
      return
    }
  }

  if ([11, 11.1].includes(selectedLesson)) {
    if (![11,16,23,39,44,49,62].includes(lessonStep)) {
      setShowErrorMsgNo(1)
      return
    }
  }

  if (selectedLesson === 9) {
    if (![5, 14, 15].includes(lessonStep)) {
      setShowErrorMsgNo(1)
      return
    }
  }

  if ([14,14.1,14.2,14.3,14.4].includes(selectedLesson)) {
    if (![10,14,24,33,50,69,93,97,113,120,126,132,140,146].includes(lessonStep)) {
      setShowErrorMsgNo(1)
      return
    }
  }

  if (selectedLesson === 8) {
    if (![7,15,17,42].includes(lessonStep)) {
      setShowErrorMsgNo(1)
      return
    }
  }

  if (selectedLesson === 13) {
    if (![3.7,21].includes(lessonStep)) {
      setShowErrorMsgNo(1)
      return
    }
  }

  // =====================================================
  // LESSON 10 SPECIAL VALIDATION
  // =====================================================

  if ([10,10.2,10.3,10.4,10.5].includes(selectedLesson)) {
    if (![8,9,14,17,18,25,32,39,40,47,52,79,95,104,111,118].includes(lessonStep)) {
      setShowErrorMsgNo(1)
      return
    }
  }

  if (!handData?.ref?.current) return

  // =====================================================
  // EXPECTED OBJECT VALIDATION
  // =====================================================

  const expectedObjects = {
    // =========================
    // LESSON 8
    // =========================
    8: {
      15: "main-spoon",
      17: "main-testube-01",
      42: "mainThermometer",
    },

    // =========================
    // LESSON 9
    // =========================
    9: {
      5: "main-normal-beaker",
      14: "main-spoon",
      15: "main-testube-01",
    },

    // =========================
    // LESSON 10
    // =========================
    10: {
      8: "main-normal-beaker",
      9: "kettle",

      14: "main-testube-01",
      17: "main-testube-02",
      18: "main-testube-03",

      25: "main-testube-01",
      32: "main-testube-02",

      39: "main-testube-03",
      40: "main-graduated-cylinder",

    },
   10.2: {

      47: "iodobutane-bottle",
      52: "main-testube-01",
      57: "bromobutane-bottle",
      62: "main-testube-02",
      67: "chlorobutane-bottle",

      72: "main-testube-03",
      73: "pipette",

    },

   10.3: {
      79: "main-normal-beaker",
    },
   10.4: {
      95: "main-graduated-cylinder",
    },
   10.5: {
      104: "main-testube-01",
      111: "main-testube-02",
      118:"main-testube-03"
    },
    // =========================
    // LESSON 11
    // =========================
    11: {
      11: "main-normal-beaker",
      16: "volumetric-pipette",
      23: "water-bottle",
      39: "volumetric-flask",
      44: "volumetric-pipette",
    },

    // =========================
    // LESSON 11.1
    // =========================
    11.1: {
      49: "methyl-dropper-bottle",
      62: "methyl-dropper-bottle",
    },

    // =========================
    // LESSON 12
    // =========================
    12: {
      13: "main-spoon",
      21: "main-testube-01",
    },

    // =========================
    // LESSON 12.1
    // =========================
    12.1: {
      25: "main-spoon",
    },

    // =========================
    // LESSON 12.2
    // =========================
    12.2: {
      50: "main-normal-beaker",
      51: "volumetric-flask",
      59: "volumetric-flask",
      62: "main-funnel",
      71: "NaOH-bottle",
      76: "volumetric-pipette",
      81: "methyl-dropper-bottle",
      88: "main-Conical-Flask",
      95: "NaOH-bottle",
      100: "volumetric-pipette",
      100.5 :  "methyl-dropper-bottle"
    },

    // =========================
    // LESSON 13
    // =========================
    13: {
      3.7: "main-graduated-cylinder",
      21: "main-spoon",
    },

    // =========================
    // LESSON 14
    // =========================
    14: {
      10: "main-Conical-Flask",
      24: "main-graduated-cylinder",
    },

    // =========================
    // LESSON 14.1
    // =========================
    14.1: {
      33: "main-spoon",
      50: "main-graduated-cylinder",
    },

    // =========================
    // LESSON 14.2
    // =========================
    14.2: {
      69: "main-graduated-cylinder",
    },

    // =========================
    // LESSON 14.3
    // =========================
    14.3: {
      93: "main-spoon",
      97: "main-Conical-Flask-02",
      113: "main-Conical-Flask-02",
      120: "main-testube-01",
      126: "main-dropper",
      132: "main-graduated-cylinder",
    },

    // =========================
    // LESSON 14.4
    // =========================
    14.4: {
      140: "graduated-pipette",
      146: "main-normal-beaker",
    },

    15:{
      12:"water-bottle",
      24:"main-normal-beaker"
    },

    16: {
      10: "main-testube-01",
      17: "main-testube-02",
      24: "main-testube-03",
      38:"main-testube-01",
      44:"main-testube-02",
      50:"main-testube-03"
    },

    17.1: {
      17: "main-testube-01",
      20:"main-testube-02",
      23:"main-testube-03"
    },

    18.1: {
      17.5:"main-normal-beaker"
    },
    19.1: {
      19:"main-normal-beaker"
    },
    21: {
      15:"testube-rack-01"
    },
    21.1: {
      27:"testube-rack-01"
    },
   22: {
      15:"testube-rack-01"
    },

   22.1: {
      27:"testube-rack-01"
    },
   23: {
      13:"main-testube-03"
    },
   24: {
      15:"testube-rack-01"
    },
   24.1: {
      28:"testube-rack-01"
    },



  }


  
  const expectedObject =
    expectedObjects[selectedLesson]?.[
      lessonStep
    ]

  if ( expectedObject &&handData.name !== expectedObject) {
    setShowErrorMsgNo(1)
    return
  }

  // =====================================================
  // LESSON STEP CHANGES
  // =====================================================
  if (handData.name === "testube-rack-01" && selectedLesson === 24.1 && lessonStep === 28) {
    setLessonStep(29);
  }
  if (handData.name === "testube-rack-01" && selectedLesson === 24 && lessonStep === 15) {
    setLessonStep(16);
    setSelectedLesson(24.1)
  }

  if (handData.name === "main-testube-03" && selectedLesson === 23 && lessonStep === 13) {
    setLessonStep(14);
  }

  if (handData.name === "testube-rack-01" && selectedLesson === 22.1 && lessonStep === 27) {
    setLessonStep(28);
  }
  if (handData.name === "testube-rack-01" && selectedLesson === 22 && lessonStep === 15) {
    setLessonStep(16);
    setSelectedLesson(22.1)
  }

  if (handData.name === "testube-rack-01" && selectedLesson === 21.1 && lessonStep === 27) {
    setLessonStep(28);
  }
  
  if (handData.name === "testube-rack-01" && selectedLesson === 21 && lessonStep === 15) {
    setLessonStep(16);
    setSelectedLesson(21.1)
  }

  if (handData.name === "main-normal-beaker" && selectedLesson === 19.1 && lessonStep === 19) {
    setLessonStep(20)
  }

  if (handData.name === "main-normal-beaker" && selectedLesson === 18.1 && lessonStep === 17.5) {
    setLessonStep(18)
  }
  if (handData.name === "main-testube-03" && selectedLesson === 17.1 && lessonStep === 23) {
    setLessonStep(24)
  }

  if (handData.name === "main-testube-02" && selectedLesson === 17.1 && lessonStep === 20) {
    setLessonStep(21)
  }

  if (handData.name === "main-testube-01" && selectedLesson === 17.1 && lessonStep === 17) {
    setLessonStep(18)
  }


  if (handData.name === "main-testube-03" && selectedLesson === 16.2 && lessonStep === 50) {
    setLessonStep(50.5)
  }


  if (handData.name === "main-testube-02" && selectedLesson === 16.2 && lessonStep === 44) {
    setLessonStep(44.5)
  }

  if (handData.name === "main-testube-01" && selectedLesson === 16.2 && lessonStep === 38) {
    setLessonStep(38.5)
  }

  if (handData.name === "main-testube-03" && selectedLesson === 16 && lessonStep === 24) {
    setLessonStep(25)
  }

  if (handData.name === "main-testube-01" && selectedLesson === 16 && lessonStep === 24) {
    setLessonStep(25)
  }

  if (handData.name === "main-testube-01" && selectedLesson === 16 && lessonStep === 10) {
    setLessonStep(11)
  }
  if (handData.name === "main-testube-02" && selectedLesson === 16 && lessonStep === 17) {
    setLessonStep(18)
  }
  if (
    handData.name === "main-normal-beaker" &&
    selectedLesson === 19.1 &&
    lessonStep === 19
  ) {
    setLessonStep(20)
  }
  if (
    handData.name === "main-normal-beaker" &&
    selectedLesson === 15 &&
    lessonStep === 24
  ) {
    setLessonStep(25)
  }

  if (
    handData.name === "water-bottle" &&
    selectedLesson === 15 &&
    lessonStep === 12
  ) {
    setLessonStep(13)
  }



  if (
    handData.name === "graduated-pipette" &&
    selectedLesson === 14.4 &&
    lessonStep === 140
  ) {
    setLessonStep(141)
  }

  if (
    handData.name === "main-dropper" &&
    selectedLesson === 14.3 &&
    lessonStep === 126
  ) {
    setLessonStep(127)
  }

  if (
    handData.name === "main-spoon" &&
    selectedLesson === 14.3 &&
    lessonStep === 93
  ) {
    setLessonStep(94)
  }

  if (
    handData.name === "main-spoon" &&
    selectedLesson === 13 &&
    lessonStep === 21
  ) {
    setLessonStep(22)
  }

  if (
    handData.name ===
      "main-graduated-cylinder" &&
    selectedLesson === 14.3 &&
    lessonStep === 132
  ) {
    setLessonStep(133)
  }

  if (
    handData.name ===
      "main-graduated-cylinder" &&
    selectedLesson === 14.2 &&
    lessonStep === 69
  ) {
    setLessonStep(70)
  }

  if (
    handData.name ===
      "main-graduated-cylinder" &&
    selectedLesson === 14.1 &&
    lessonStep === 50
  ) {
    setLessonStep(51)
  }

  if (
    handData.name ===
      "main-graduated-cylinder" &&
    selectedLesson === 14 &&
    lessonStep === 24
  ) {
    setLessonStep(25)
    setSelectedLesson(14.1)
  }

  if (
    handData.name ===
      "main-graduated-cylinder" &&
    selectedLesson === 13 &&
    lessonStep === 3.7
  ) {
    setLessonStep(4)
  }

  if (
    handData.name ===
      "methyl-dropper-bottle" &&
    selectedLesson === 12.2 &&
    lessonStep === 81
  ) {
    setLessonStep(83)
  }

  if (
    handData.name === "main-spoon" &&
    selectedLesson === 12 &&
    lessonStep === 13
  ) {
    setLessonStep(14)
  }

  if (
    handData.name === "main-spoon" &&
    selectedLesson === 8 &&
    lessonStep === 15
  ) {
    setLessonStep(16)
  }

  if (
    handData.name === "main-spoon" &&
    selectedLesson === 14.1 &&
    lessonStep === 33
  ) {
    setLessonStep(34)
  }

  if (
    handData.name === "main-spoon" &&
    selectedLesson === 12.1 &&
    lessonStep === 25
  ) {
    setLessonStep(26)
  }

  if (
    handData.name === "main-spoon" &&
    selectedLesson === 9 &&
    lessonStep === 14
  ) {
    setLessonStep(15)
  }

  if (
    selectedLesson === 14.4 &&
    lessonStep === 146 &&
    handData.name === "main-normal-beaker"
  ) {
    setLessonStep(147)
  }

  if (
    selectedLesson === 9 &&
    lessonStep === 5 &&
    handData.name === "main-normal-beaker"
  ) {
    setLessonStep(6)
  }

  if (
    selectedLesson === 12.2 &&
    lessonStep === 71 &&
    handData.name === "NaOH-bottle"
  ) {
    setLessonStep(72)
  }

  if (
    selectedLesson === 12.2 &&
    lessonStep === 95 &&
    handData.name === "NaOH-bottle"
  ) {
    setLessonStep(96)
  }

  if (
    selectedLesson === 10.4 &&
    lessonStep === 95 &&
    handData.name === "main-graduated-cylinder"
  ) {
    setLessonStep(96)
    setSelectedLesson(10.5)
  }

  if (
    selectedLesson === 10 &&
    lessonStep === 8 &&
    handData.name === "main-normal-beaker"
  ) {
    setLessonStep(9)
  }

  if (
    selectedLesson === 11 &&
    lessonStep === 23 &&
    handData.name === "water-bottle"
  ) {
    setLessonStep(23.5)
  }

  if (
    selectedLesson === 10 &&
    lessonStep === 9 &&
    handData.name === "kettle"
  ) {
    setLessonStep(19)
  }

  if (
    selectedLesson === 12.2 &&
    lessonStep === 100.5 &&
    handData.name === "methyl-dropper-bottle"
  ) {
    setLessonStep(102)
  }

  // =====================================================
  // SPECIAL HAND CONDITION
  // =====================================================

  if (
    hand === "left" &&
    selectedLesson === 8 &&
    lessonStep === 7
  ) {
    setLessonStep(8)
  }

  // =====================================================
  // POUR INTO TEST TUBE
  // =====================================================

  if (
    handData.name === "main-spoon" &&
    isPourIntoTestube
  ) {
    setIsPourIntoTestube(false)
  }

  // =====================================================
  // TEST TUBES
  // =====================================================

  if (
    handData.name === "main-testube-01" &&
    selectedLesson === 10 &&
    lessonStep === 14
  ) {
    setLessonStep(15)
  }

  if (
    handData.name === "main-testube-01" &&
    selectedLesson === 14.3 &&
    lessonStep === 120
  ) {
    setLessonStep(121)
  }

  if (
    handData.name ===
      "volumetric-pipette" &&
    selectedLesson === 12.2 &&
    lessonStep === 76
  ) {
    setLessonStep(77)
  }

  if (
    handData.name ===
      "volumetric-pipette" &&
    selectedLesson === 12.2 &&
    lessonStep === 100
  ) {
    setLessonStep(100.1)
  }

  if (
    handData.name === "main-testube-01" &&
    selectedLesson === 10 &&
    lessonStep === 25
  ) {
    setLessonStep(26)
  }

  if (
    handData.name === "main-testube-01" &&
    selectedLesson === 12 &&
    lessonStep === 21
  ) {
    setLessonStep(22)
    setSelectedLesson(12.1)
  }

  if (
    handData.name === "main-testube-02" &&
    selectedLesson === 10 &&
    lessonStep === 17
  ) {
    setLessonStep(18)
  }

  if (
    handData.name === "main-testube-02" &&
    selectedLesson === 10 &&
    lessonStep === 32
  ) {
    setLessonStep(33)
  }

  if (
    handData.name === "main-testube-02" &&
    selectedLesson === 10 &&
    lessonStep === 62
  ) {
    setLessonStep(63)
  }
  if (
    handData.name === "main-normal-beaker" &&
    selectedLesson === 10.3 &&
    lessonStep === 79
  ) {
    setLessonStep(80)
    setSelectedLesson(10.4)
  }
  if (
    handData.name === "main-testube-03" &&
    selectedLesson === 10 &&
    lessonStep === 18
  ) {
    setLessonStep(19)
  }

  if (
    handData.name === "main-graduated-cylinder" &&
    selectedLesson === 10 &&
    lessonStep === 40
  ) {
    setLessonStep(41)
  }
  if (
    handData.name === "main-testube-01" &&
    selectedLesson === 10.5 &&
    lessonStep === 104
  ) {
    setLessonStep(105)
  }
  if (
    handData.name === "main-testube-03" &&
    selectedLesson === 10.5 &&
    lessonStep === 118
  ) {
    setLessonStep(119)
  }

  if (
    handData.name === "main-testube-02" &&
    selectedLesson === 10.5 &&
    lessonStep ===111
  ) {
    setLessonStep(112)
  }

  if (
    handData.name === "pipette" &&
    selectedLesson === 10.2 &&
    lessonStep === 73
  ) {
    setSelectedLesson(10.3)
    setLessonStep(74)
  }

  if (
    handData.name === "main-testube-01" &&
    selectedLesson === 10 &&
    lessonStep === 52
  ) {
    setLessonStep(53)
  }

  if (
    handData.name === "main-testube-01" &&
    selectedLesson === 10 &&
    lessonStep === 78
  ) {
    setLessonStep(79)
  }

  if (
    handData.name === "main-testube-01" &&
    selectedLesson === 10 &&
    lessonStep === 113
  ) {
    setLessonStep(114)
  }

  if (
    handData.name === "main-testube-04" &&
    selectedLesson === 10 &&
    lessonStep === 114
  ) {
    setLessonStep(115)
  }

  if (
    handData.name ===
      "main-graduated-cylinder" &&
    selectedLesson === 10 &&
    lessonStep === 40
  ) {
    setLessonStep(41)
    setSelectedLesson(10.2)
  }

  if (
    handData.name === "iodobutane-bottle" &&
    selectedLesson === 10.2 &&
    lessonStep === 47
  ) {
    setLessonStep(48)
  }

  if (
    handData.name === "bromobutane-bottle" &&
    selectedLesson === 10.2 &&
    lessonStep === 57
  ) {
    setLessonStep(58)
  }

  if (
    handData.name ===
      "chlorobutane-bottle" &&
    selectedLesson === 10.2 &&
    lessonStep === 67
  ) {
    setLessonStep(68)
  }

  if (
    handData.name === "main-testube-03" &&
    selectedLesson === 10 &&
    lessonStep === 81
  ) {
    setLessonStep(82)
  }

  if (
    handData.name === "main-normal-beaker" &&
    selectedLesson === 10 &&
    lessonStep === 88
  ) {
    setLessonStep(89)
  }

  if (
    handData.name === "main-testube-05" &&
    selectedLesson === 10 &&
    lessonStep === 95
  ) {
    setLessonStep(96)
  }

  if (
    handData.name === "main-normal-beaker" &&
    selectedLesson === 11 &&
    lessonStep === 11
  ) {
    setLessonStep(12)
  }

  if (
    handData.name === "main-normal-beaker" &&
    selectedLesson === 12.2 &&
    lessonStep === 50
  ) {
    setLessonStep(51)
  }

  if (
    handData.name === "main-testube-02" &&
    selectedLesson === 10 &&
    lessonStep === 121
  ) {
    setLessonStep(122)
  }

  if (
    handData.name === "main-testube-03" &&
    selectedLesson === 10 &&
    lessonStep === 122
  ) {
    setLessonStep(123)
  }

  // =====================================================
  // VOLUMETRIC EQUIPMENT
  // =====================================================

  if (
    handData.name ===
      "volumetric-pipette" &&
    selectedLesson === 11 &&
    lessonStep === 16
  ) {
    setLessonStep(17)
  }

  if (
    handData.name === "volumetric-flask" &&
    selectedLesson === 11 &&
    lessonStep === 39
  ) {
    setLessonStep(40)
  }

  if (
    handData.name === "volumetric-flask" &&
    selectedLesson === 12.2 &&
    lessonStep === 59
  ) {
    setLessonStep(60)
  }

  if (
    handData.name === "volumetric-flask" &&
    selectedLesson === 12.2 &&
    lessonStep === 51
  ) {
    setLessonStep(52)
  }

  if (
    handData.name ===
      "volumetric-pipette" &&
    selectedLesson === 11 &&
    lessonStep === 44
  ) {
    setLessonStep(45)
    setSelectedLesson(11.1)
  }

  // =====================================================
  // DROPPER BOTTLES
  // =====================================================

  if (
    handData.name ===
      "methyl-dropper-bottle" &&
    selectedLesson === 11.1 &&
    lessonStep === 49
  ) {
    setLessonStep(51)
  }

  if (
    handData.name ===
      "methyl-dropper-bottle" &&
    selectedLesson === 11.1 &&
    lessonStep === 62
  ) {
    setLessonStep(63)
  }

  // =====================================================
  // FUNNEL / CONICAL FLASK
  // =====================================================

  if (
    handData.name === "main-funnel" &&
    selectedLesson === 12.2 &&
    lessonStep === 62
  ) {
    setLessonStep(63)
  }

  if (
    handData.name ===
      "main-Conical-Flask" &&
    selectedLesson === 12.2 &&
    lessonStep === 88
  ) {
    setLessonStep(89)
  }

  if (
    handData.name ===
      "main-Conical-Flask" &&
    selectedLesson === 14 &&
    lessonStep === 10
  ) {
    setLessonStep(11)
  }

  if (
    handData.name ===
      "main-Conical-Flask-02" &&
    selectedLesson === 14.3 &&
    lessonStep === 113
  ) {
    setLessonStep(114)
  }


  if (
    handData.name ===
      "main-Conical-Flask-02" &&
    selectedLesson === 14.3 &&
    lessonStep === 113
  ) {
    setLessonStep(114)
  }



  if (
    handData.name ===
      "main-Conical-Flask-02" &&
    selectedLesson === 14.3 &&
    lessonStep === 97
  ) {
    setLessonStep(98)
  }

  // =====================================================
  // WEIGH TEST TUBE
  // =====================================================

  if (
    handData.name === "main-testube-01" &&
    isWeighTestube
  ) {
    if (
      lessonStep === 17 &&
      selectedLesson === 8
    ) {
      setLessonStep(18)
    }

    if (
      lessonStep === 15 &&
      selectedLesson === 9
    ) {
      setLessonStep(16)
    }
  }

  // =====================================================
  // THERMOMETER
  // =====================================================

  if (handData.name === "mainThermometer") {
    if (
      lessonStep === 42 &&
      selectedLesson === 8
    ) {
      setLessonStep(43)
    }
  }

// =====================================================
// RETURN OBJECT TO TABLE
// =====================================================

const object = handData.ref.current

handData.originalParent.add(object)

object.position.copy(
  handData.originalPosition
)

object.rotation.copy(
  handData.originalRotation
)

const targetScale =
  [21,21.1,22,22.1,24,24.1].includes(selectedLesson) && [15,27,28].includes(lessonStep) && handData.name === "testube-rack-01"
    ? 1.5
    : 1

object.scale.set(
  targetScale,
  targetScale,
  targetScale
)

object.updateMatrixWorld(true)

clearHandData(hand)
setSelectedObject(null)

requestAnimationFrame(() => {

  object.scale.set(
    targetScale,
    targetScale,
    targetScale
  )

  object.updateMatrixWorld(true)

  console.log(
    "Final table scale:",
    object.scale.toArray()
  )
})
}

useEffect(() => {
  if (selectedLesson === 11 && lessonStep === 12 && selectedRightHand?.name === "main-normal-beaker") {
    keepBackOnTable("right")
  }
}, [selectedLesson,lessonStep,selectedRightHand])

  const getWorldPopupPosition = (objectRef) => {
    const worldPosition = new THREE.Vector3()
    objectRef.current.getWorldPosition(worldPosition)

    return [worldPosition.x, worldPosition.y + 1, worldPosition.z]
  }

  const selectHeldObject = (handData, hand) => {
    setSelectedObject({
      name: handData.name,
      ref: handData.ref,
      position: getWorldPopupPosition(handData.ref),
      isHolding: true,
      hand,
    })

    setSelectedObjectName(handData.name)
  }

  const selectTableObject = (selectedItem) => {
    setSelectedObject({
      name: selectedItem.name,
      ref: selectedItem.ref,
      position: getWorldPopupPosition(selectedItem.ref),
      isHolding: false,
    })
  }




const autoPickUpObject = (
  hand,
  modelRef,
  objectName,
  originalStateRef = null
) => {

  const model = modelRef?.current

  if (!model) return

  if (hand !== "left" && hand !== "right") return

  if (hand === "left" && selectedLeftHand) return

  if (hand === "right" && selectedRightHand) return

  if (selectedLeftHand?.ref?.current === model) return

  if (selectedRightHand?.ref?.current === model) return

  const original = originalStateRef?.current

  const handData = {
    hand,
    name: objectName,
    ref: modelRef,

    originalParent:
      original?.parent || model.parent,

    originalPosition:
      original?.position.clone() || model.position.clone(),

    originalRotation:
      original?.rotation.clone() || model.rotation.clone(),
  }

  model.visible = true

  setHandData(hand, handData)

  setSelectedObject(null)

  console.log("Automatically picked up:", objectName, hand)

}
useEffect(() => {
  if (selectedLesson === 20.2 && lessonStep === 44) {
    autoPickUpObject("left", testubeRack01Ref, "testube-rack-01", testubeRack01Ref)
  }
  if (selectedLesson === 21 && lessonStep === 14) {
    autoPickUpObject("left", testubeRack01Ref, "testube-rack-01", testubeRack01Ref)
  }
  if (selectedLesson === 21.1 && lessonStep === 26) {
    autoPickUpObject("left", testubeRack01Ref, "testube-rack-01", testubeRack01Ref)
  }
  if (selectedLesson === 21.1 && lessonStep === 40) {
    autoPickUpObject("left", testubeRack01Ref, "testube-rack-01", testubeRack01Ref)
  }
  if (selectedLesson === 22 && lessonStep === 14) {
    autoPickUpObject("left", testubeRack01Ref, "testube-rack-01", testubeRack01Ref)
  }
  if (selectedLesson === 22.1 && lessonStep === 26) {
    autoPickUpObject("left", testubeRack01Ref, "testube-rack-01", testubeRack01Ref)
  }
  if (selectedLesson === 23 && lessonStep === 12) {
    autoPickUpObject("left", testube03Ref, "main-testube-03", testube03Ref)
  }  
  if (selectedLesson === 24 && lessonStep === 14) {
    autoPickUpObject("left", testubeRack01Ref, "testube-rack-01", testubeRack01Ref)
  }
  if (selectedLesson === 24.1 && lessonStep === 26) {
    autoPickUpObject("left", testubeRack01Ref, "testube-rack-01", testubeRack01Ref)
  }  
}, [selectedLesson, lessonStep])

  const handleHoldingObjectClick = (clickedObject) => {
    const isLeftHoldingClickedObject =
      selectedLeftHand?.ref?.current &&
      isClickedInsideObject(
        clickedObject,
        selectedLeftHand.ref.current
      )

    const isRightHoldingClickedObject =
      selectedRightHand?.ref?.current &&
      isClickedInsideObject(
        clickedObject,
        selectedRightHand.ref.current
      )


    if (isLeftHoldingClickedObject) {
      const objectName =
        selectedLeftHand.name


      // Disable click for specific held object
      // if (
      //   objectName === "separating-funnel"
      // ) {
      //   setSelectedObject(null)
      //   return true
      // }

      // if([12,12.1,12.2].includes(selectedLesson)){
      //   if(objectName==="main-testube-01" && lessonStep===11){
      //     setSelectedObject(null)
      //     return
      //   }
      // }

      selectHeldObject(
        selectedLeftHand,
        "left"
      )

      return true
    }


    if (isRightHoldingClickedObject) {
      const objectName =
        selectedRightHand.name


      // Disable click for specific held object
      // if (
      //   objectName === "separating-funnel"
      // ) {
      //   setSelectedObject(null)
      //   return true
      // }


      selectHeldObject(
        selectedRightHand,
        "right"
      )

      return true
    }


    return false
  }


  const handleTableObjectClick = (clickedObject) => {
    const selectedItem = selectableObjects.find((item) => {
      if (!item.ref?.current) return false

      return isClickedInsideObject(
        clickedObject,
        item.ref.current
      )
    })

    if (!selectedItem) {
      setSelectedObject(null)
      return
    }

    const objectName = selectedItem.name
    if(![15,15.2].includes(selectedLesson) &&  objectName==="nichrome-wire"){
      setSelectedObject(null)
      return
    }
    if(selectedLesson==13 && lessonStep==17 && objectName==="mainBuretteClamp"){
      setSelectedObject(null)
      return
    }



    if(selectedLesson ===15 && ["volumetric-pipette","pipette"].includes(objectName)){
      setSelectedObject(null)
      return
    }



    if([11,11.1].includes(selectedLesson)){
      if(lessonStep==15 && objectName==="volumetric-flask"){
        setSelectedObject(null)
        return
      }
      if(lessonStep>=45 && objectName==="main-buirette"){
        setSelectedObject(null)
        return
      }
    }

    if([8,9].includes(selectedLesson)){
      if([13].includes(lessonStep) && objectName==="main-testube-01"){
        setSelectedObject(null)
        return
      }
    }

    if(selectedLesson===13 && [23,24,17].includes(lessonStep) && ["mainBuretteClamp", "boiliing-tube-01"].includes(objectName)){
      setSelectedObject(null)
      return
    }  

    if([14.4].includes(selectedLesson) && objectName==="main-Round-bottom-flask"){
      setSelectedObject(null)
      return
    }

    if([14.3].includes(selectedLesson) && [85,86].includes(lessonStep) && objectName==="mainBuretteClamp"){
      setSelectedObject(null)
      return
    }
    
    if([14,14.1,14.2,14.3].includes(selectedLesson) && ["mainMassBalance","volumetricPipetteRef","main-buirette"].includes(objectName)){
      setSelectedObject(null)
      return
    }


    if(selectedLesson===14){
      if(objectName === "main-Conical-Flask"){
        setSelectedObject(null)
        return
      }
    }

    if ([12, 12.1, 12.2,12.3,12.4].includes(selectedLesson)) {
      if (["kettle", "main-dropper","water-bottle"].includes(objectName)) {
        setSelectedObject(null)
        return
      }

      if ( lessonStep >= 3 && ["main-glove-left", "main-glove-right", "Goggles"].includes(objectName)) {
        setSelectedObject(null)
        return
      }

      if((lessonStep===55 || lessonStep===26 || lessonStep===51 || lessonStep===14 || lessonStep===6 || lessonStep >=50) && objectName==="mainMassBalance"){
        setSelectedObject(null)
        return
      }

      if(lessonStep===52 && objectName==="volumetric-pipette"){
        setSelectedObject(null)
        return
      }

    }

    if([11,11.1].includes(selectedLesson) && objectName==="NaOH-bottle"){
      setSelectedObject(null)
      return
    }
    if(selectedLesson===13 && [24,31].includes(lessonStep) && ["mainMassBalance"].includes(objectName)){
      setSelectedObject(null)
      return
    }  
    if(selectedLesson===13 && objectName==="kettle"){
      setSelectedObject(null)
      return
    }    
    if(selectedLesson===13 && [13,14,23,24,25,26].includes(lessonStep) && objectName==="main-normal-beaker"){
      setSelectedObject(null)
      return
    }


  
  
    // if(selectedLesson===13 && objectName==="main-graduated-cylinder"){
    //   setSelectedObject(null)
    //   return
    // }

    if (
      selectedLesson === 10 &&
      objectName === "mainMassBalance"
    ) {
      setSelectedObject(null)
      return
    }

    setClickedModel(objectName)

    selectTableObject(selectedItem)
  }

  useEffect(() => {
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

const handleClick = (event) => {
  mouse.x =
    (event.clientX / window.innerWidth) * 2 - 1

  mouse.y =
    -(event.clientY / window.innerHeight) * 2 + 1

  raycaster.setFromCamera(mouse, camera)

const clickableObjects = selectableObjects
  .map((item) => item.ref?.current)
  .filter((object) => object?.visible)
  const intersects =
    raycaster.intersectObjects(
      clickableObjects,
      true
    )

  if (intersects.length === 0) {
    setSelectedObject(null)
    return
  }


  

  // Find the first valid selectable object
  // instead of blindly using intersects[0]
  let validClickedObject = null

  for (const hit of intersects) {
    const matchedItem =
      selectableObjects.find((item) => {
        if (!item.ref?.current) {
          return false
        }

        return isClickedInsideObject(
          hit.object,
          item.ref.current
        )
      })

    if (!matchedItem) {
      continue
    }

    // Ignore water bottle during lessons 12 / 12.1 / 12.2
    if (
      [12, 12.1, 12.2].includes(
        selectedLesson
      ) &&
      matchedItem.name ===
        "water-bottle"
    ) {
      continue
    }

    validClickedObject =
      hit.object

    break
  }

  if (!validClickedObject) {
    setSelectedObject(null)
    return
  }

  const clickedHoldingObject =
    handleHoldingObjectClick(
      validClickedObject
    )

  if (clickedHoldingObject) {
    return
  }

  handleTableObjectClick(
    validClickedObject
  )
}

    gl.domElement.addEventListener("click", handleClick)

    return () => {
      gl.domElement.removeEventListener("click", handleClick)
    }
  }, [
    camera,
    gl,
    selectableObjects,
    selectedLeftHand,
    selectedRightHand,
    safetyStep,
    selectedLesson,lessonStep
  ])

  const validateRightHandPick = (objectName) => {
    if (!isMainGuideline) return true

     if([24,24.1].includes(selectedLesson)){
      if(![4].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([4].includes(lessonStep) && objectName !== "pipette"){
        setShowErrorMsgNo(1)
        return
      }
      
    }  



     if([23,23.1].includes(selectedLesson)){
      if(![4].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([4].includes(lessonStep) && objectName !== "pipette"){
        setShowErrorMsgNo(1)
        return
      }
      
    }  
     if([22,22.1].includes(selectedLesson)){
      if(![4].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([4].includes(lessonStep) && objectName !== "pipette"){
        setShowErrorMsgNo(1)
        return
      }
      
    }  

     if([21,21.1,21.2].includes(selectedLesson)){
      if(![4].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([4].includes(lessonStep) && objectName !== "pipette"){
        setShowErrorMsgNo(1)
        return
      }
      
    }  

     if([20,20.1,20.2].includes(selectedLesson)){
      if(![4,21].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([4,21].includes(lessonStep) && objectName !== "pipette"){
        setShowErrorMsgNo(1)
        return
      }

      
    }  

     if([19,19.1].includes(selectedLesson)){
      if(![4].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([4].includes(lessonStep) && objectName !== "pipette"){
        setShowErrorMsgNo(1)
        return
      }
    }     

     if([18,18.1].includes(selectedLesson)){
      if(![3,4].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([3].includes(lessonStep) && objectName !== "pipette"){
        setShowErrorMsgNo(1)
        return
      }
      if([4].includes(lessonStep) && objectName !== "iodobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
    }  
    

     if([17,17.1].includes(selectedLesson)){
      if(![4].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([4].includes(lessonStep) && objectName !== "pipette"){
        setShowErrorMsgNo(1)
        return
      }

    }  


     if([16,16.1,16.2].includes(selectedLesson)){
      if(![4].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([4].includes(lessonStep) && objectName !== "pipette"){
        setShowErrorMsgNo(1)
        return
      }



    }   

    if([15,15.2].includes(selectedLesson)){
      if(![6,25].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }

      if([6].includes(lessonStep) && objectName !== "main-normal-beaker"){
        setShowErrorMsgNo(1)
        return
      }

      if([25].includes(lessonStep) && objectName !== "metal-salt-container"){
        setShowErrorMsgNo(1)
        return
      }

    }

    if([12,12.1,12.2].includes(selectedLesson)){
      if(![7,22,26,53,55,63,72,89,96].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([7,22].includes(lessonStep) && objectName !=="main-spoon"){
        setShowErrorMsgNo(1)
        return
      }       
      if([26].includes(lessonStep) && objectName !=="volumetric-flask"){
        setShowErrorMsgNo(1)
        return
      }       
      if([53].includes(lessonStep) && objectName !=="main-funnel"){
        setShowErrorMsgNo(1)
        return
      }
      if([55].includes(lessonStep) && objectName !=="volumetric-flask"){
        setShowErrorMsgNo(1)
        return
      }       
      if([63].includes(lessonStep) && objectName !=="NaOH-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([72,96].includes(lessonStep) && objectName !=="main-Conical-Flask"){
        setShowErrorMsgNo(1)
        return
      }       
      
    }

    if(selectedLesson===11){
      if(![3,12,40].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([3].includes(lessonStep) && objectName !=="main-normal-beaker"){
          setShowErrorMsgNo(1)
          return false
      }
      if([12].includes(lessonStep) && objectName !=="volumetric-flask"){
          setShowErrorMsgNo(1)
          return false
      }
      if([40].includes(lessonStep) && objectName !=="main-Conical-Flask"){
          setShowErrorMsgNo(1)
          return false
      }

    }

    if(selectedLesson==9){
      if(![3,7,19,28,30].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }

      if([3].includes(lessonStep)){
        if(objectName !=="mainPolysterene"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([7].includes(lessonStep)){
        if(objectName !=="main-spoon"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([19].includes(lessonStep)){
        if(objectName !=="main-normal-beaker"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([28].includes(lessonStep)){
        if(objectName !=="mainThermometer"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([30].includes(lessonStep)){
        if(objectName !=="main-testube-01"){
          setShowErrorMsgNo(1)
          return false
        }
      }

    }


    if([8].includes(selectedLesson)){
      if(![4,9,21,30,32].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return false 
      }

      if([4].includes(lessonStep)){
        if(objectName !=="mainPolysterene"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([9].includes(lessonStep)){
        if(objectName !=="main-spoon"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([21].includes(lessonStep)){
        if(objectName !=="main-normal-beaker"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([30].includes(lessonStep)){
        if(objectName !=="mainThermometer"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([32].includes(lessonStep)){
        if(objectName !=="main-testube-01"){
          setShowErrorMsgNo(1)
          return false
        }
      }

    }

    if([14,14.1,14.3,14.4].includes(selectedLesson)){
      if(![3,26,34,44,62,85,94,110,115,127,133,141,147].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return false 
      }  
      
      if([34].includes(lessonStep) && selectedObject.name !=="separating-funnel"){
        setShowErrorMsgNo(1)
        return false         
      }    


      if([133].includes(lessonStep) && selectedObject.name !=="graduated-pipette"){
        setShowErrorMsgNo(1)
        return false         
      }

      if([3,44,62].includes(lessonStep) && selectedObject.name !=="main-graduated-cylinder"){
        setShowErrorMsgNo(1)
        return false         
      }
      if([26,85].includes(lessonStep) && selectedObject.name !=="main-spoon"){
        setShowErrorMsgNo(1)
        return false         
      }       
      if([110].includes(lessonStep) && selectedObject.name !=="main-testube-01"){
        setShowErrorMsgNo(1)
        return false         
      } 
     
      if([115].includes(lessonStep) && selectedObject.name !=="main-dropper"){
        setShowErrorMsgNo(1)
        return false         
      }
      if([127].includes(lessonStep) && selectedObject.name !=="main-graduated-cylinder"){
        setShowErrorMsgNo(1)
        return false         
      }  

      if([141].includes(lessonStep) && selectedObject.name !=="main-normal-beaker"){
        setShowErrorMsgNo(1)
        return false         
      }  

      if([147].includes(lessonStep) && selectedObject.name !=="main-dropper"){
        setShowErrorMsgNo(1)
        return false         
      } 

    }


    if(selectedLesson==13){

      if(![3.1,5,16].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return false     
      }  
      if(lessonStep==3.1 && selectedObject.name !=="main-graduated-cylinder"){
        setShowErrorMsgNo(1)
        return false 
      }
      if(lessonStep==5 && selectedObject.name !=="main-normal-beaker"){
        setShowErrorMsgNo(1)
        return false 
      }
      if(lessonStep==16 && selectedObject.name !=="main-spoon"){
        setShowErrorMsgNo(1)
        return false 
      }

    }


    //--------------------Selected Lesson 10--------

    if([10,10.2,10.3,10.4,10.5].includes(selectedLesson)){
      if(![4,12,19,42,76,80].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return false
      }
      if(lessonStep==4 && objectName!=="kettle"){
        setShowErrorMsgNo(1)
        return false 
      }
      if(lessonStep==12 && objectName!=="main-testube-02"){
        setShowErrorMsgNo(1)
        return false 
      }

      if([19,80].includes(selectedLesson) && objectName!=="main-graduated-cylinder"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==42 && objectName!=="pipette"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==76 && objectName!=="main-testube-02"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==84 && objectName!=="main-testube-01"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==86 && objectName!=="main-testube-03"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==92 && objectName!=="main-testube-05"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==96 && objectName!=="main-testube-06"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==102 && objectName!=="main-testube-04"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==104 && objectName!=="main-testube-05"){
        setShowErrorMsgNo(1)
        return false 
      }      
      
    }

    return true
  }

  const validateLeftHandPick = (objectName) => {
    if (!isMainGuideline) return true
    if([24,24.1].includes(selectedLesson)){
      if(![5,16].includes(lessonStep)){
         setShowErrorMsgNo(1)
        return       
      }
      if([5].includes(lessonStep) && objectName!== "ammonia-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([16].includes(lessonStep) && objectName!== "iodobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
    }

    if([23,23.1].includes(selectedLesson)){
      if(![5,12].includes(lessonStep)){
         setShowErrorMsgNo(1)
        return       
      }

      if([5].includes(lessonStep) && objectName!== "iodobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([12].includes(lessonStep) && objectName!== "main-testube-03"){
        setShowErrorMsgNo(1)
        return
      }

    }


    if([22,22.1].includes(selectedLesson)){
      if(![5,16].includes(lessonStep)){
         setShowErrorMsgNo(1)
        return       
      }

      if([5].includes(lessonStep) && objectName!== "chlorobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([16].includes(lessonStep) && objectName!== "bromobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }

    }


    if([21,21.1,21.2].includes(selectedLesson)){
      if(![5,16,28,34].includes(lessonStep)){
         setShowErrorMsgNo(1)
        return       
      }

      if([5].includes(lessonStep) && objectName!== "iodobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }

      if([16].includes(lessonStep) && objectName!== "bromobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([28].includes(lessonStep) && objectName!== "ammonia-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([34].includes(lessonStep) && objectName!== "chlorobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
    }

    if([20,20.1,20.2].includes(selectedLesson)){
      if(![5,15,22,34,44].includes(lessonStep)){
         setShowErrorMsgNo(1)
        return       
      }
      if(lessonStep==5 && objectName!=="chlorobutane-bottle"){
        setShowErrorMsgNo(1)
        return false 
      }
      if(lessonStep==15 && objectName!=="main-normal-beaker"){
        setShowErrorMsgNo(1)
        return false 
      }
      if(lessonStep==22 && objectName!=="iodobutane-bottle"){
        setShowErrorMsgNo(1)
        return false 
      }
      if(lessonStep==34 && objectName!=="bromobutane-bottle"){
        setShowErrorMsgNo(1)
        return false 
      }     
      if(lessonStep==44 && objectName!=="testube-rack-01"){
        setShowErrorMsgNo(1)
        return false 
      }       
    }


    if([19,19.1].includes(selectedLesson)){
      if(![5,16].includes(lessonStep)){
         setShowErrorMsgNo(1)
        return       
      }

      if([5].includes(lessonStep) && objectName!== "bromobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([16].includes(lessonStep) && objectName!== "main-normal-beaker"){
        setShowErrorMsgNo(1)
        return
      }

    }


    if([18,18.1].includes(selectedLesson)){
      if(![4,15].includes(lessonStep)){
         setShowErrorMsgNo(1)
        return       
      }

      if([4].includes(lessonStep) && objectName!== "iodobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([15].includes(lessonStep) && objectName!== "main-normal-beaker"){
        setShowErrorMsgNo(1)
        return
      }
    }



    if([17,17.1].includes(selectedLesson)){
      if(![5,14,15,18,21].includes(lessonStep)){
         setShowErrorMsgNo(1)
        return       
      }
      if([5].includes(lessonStep) && objectName!== "chlorobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }

      if([15].includes(lessonStep) && objectName!== "main-testube-01"){
        setShowErrorMsgNo(1)
        return
      }

    }


    if([16,16.1,16.2].includes(selectedLesson)){
      if(![3,7,11,14,18,21,29].includes(lessonStep)){
         setShowErrorMsgNo(1)
        return       
      }
      if([3].includes(lessonStep) && objectName!== "iodobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([7].includes(lessonStep) && objectName!== "main-testube-01"){
        setShowErrorMsgNo(1)
        return
      }
      if([11].includes(lessonStep) && objectName!== "bromobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([14].includes(lessonStep) && objectName!== "main-testube-02"){
        setShowErrorMsgNo(1)
        return
      }
      if([18].includes(lessonStep) && objectName!== "chlorobutane-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([21].includes(lessonStep) && objectName!== "main-testube-03"){
        setShowErrorMsgNo(1)
        return
      }
      if([29].includes(lessonStep) && objectName!== "main-normal-beaker"){
        setShowErrorMsgNo(1)
        return
      }
    }

    if([15].includes(selectedLesson)){
      if(![0,9,14].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([9].includes(lessonStep) && objectName!== "water-bottle"){
        setShowErrorMsgNo(1)
        setSelectedObject(null)
        return
      }

      if([14].includes(lessonStep) && objectName!== "nichrome-wire"){
        setShowErrorMsgNo(1)
        setSelectedObject(null)
        return
      }
    }

    if([14,14.1,14.2,14.3,14.4].includes(selectedLesson)){
      if(![6,86,106.1,121].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([6,86,106.1].includes(lessonStep) && objectName !=="main-Conical-Flask-02"){
        setShowErrorMsgNo(1)
        return
      }
      if([121].includes(lessonStep) && objectName !=="main-testube-02"){
        setShowErrorMsgNo(1)
        return
      }

    }

    if([12,12.1,12.2].includes(selectedLesson)){
      if(![3,15,52,66,77,90,100.1].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }

      
      if([3].includes(lessonStep) && objectName !=="main-testube-01"){
        setShowErrorMsgNo(1)
        return
      }
      if([52].includes(lessonStep) && objectName !=="main-buirette"){
        setShowErrorMsgNo(1)
        return
      }       
      if([66,90].includes(lessonStep) && objectName !=="volumetric-pipette"){
        setShowErrorMsgNo(1)
        return
      }
      if([77].includes(lessonStep) && objectName !== "methyl-dropper-bottle"){
        setShowErrorMsgNo(1)
        return
      }       
      if([100.1].includes(lessonStep) && objectName !== "methyl-dropper-bottle"){
        setShowErrorMsgNo(1)
        return
      }         

    }

    if([11,11.1].includes(selectedLesson)){
      if(![6,17,30,34,45,58].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return
      }
      if([6].includes(lessonStep) && objectName !== "volumetric-pipette"){
        setShowErrorMsgNo(1)
        return
      }
      if([17].includes(lessonStep) && objectName !== "water-bottle"){
        setShowErrorMsgNo(1)
        return
      }
      if([30].includes(lessonStep) && objectName !== "main-buirette"){
        setShowErrorMsgNo(1)
        return
      }
      if([34].includes(lessonStep) && objectName !== "volumetric-pipette"){
        setShowErrorMsgNo(1)
        return
      }
      if([45].includes(lessonStep) && objectName !== "methyl-dropper-bottle"){
        setShowErrorMsgNo(1)
        return
      }
    }

    if(selectedLesson===9){
      if(![2,6,16].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return 
      }

      if([2].includes(lessonStep)){
        if(objectName !== "main-normal-beaker"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([6].includes(lessonStep)){
        if(objectName !== "main-testube-01"){
          setShowErrorMsgNo(1)
          return false
        }
      }

      if([16].includes(lessonStep)){
        if(objectName !== "main-buirette"){
          setShowErrorMsgNo(1)
          return false
        }
      }
    }

    if([8].includes(selectedLesson)){
      if(![3,8,18].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return false
      }
      if([3].includes(lessonStep)){
        if(objectName !== "main-normal-beaker"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([8].includes(lessonStep)){
        if(objectName !== "main-testube-01"){
          setShowErrorMsgNo(1)
          return false
        }
      }
      if([18].includes(lessonStep)){
        if(objectName !== "main-buirette"){
          setShowErrorMsgNo(1)
          return false
        }
      }
    }



    //--------Selected Lesson 13---------/////
    if(selectedLesson===13){

      if(![3,8,15].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return false
      }

      if(lessonStep===8 && objectName !== "main-graduated-cylinder-100"){
        setShowErrorMsgNo(1)
         return false
      }
      if(lessonStep===15 && objectName !== "main-testube-03"){
        setShowErrorMsgNo(1)
         return false
      }
      if(lessonStep ===3 && objectName !== "boiliing-tube-01"){
        setShowErrorMsgNo(1)
         return false
      }

     }

    //---------------Selected Lesson 10-------------//

    if([10,10.2,10.3,10.4,10.5].includes(selectedLesson)){

      if(![3,10,15,21,26,33,41,48,53,58,63,68,77,81,85,90,96].includes(lessonStep)){
        setShowErrorMsgNo(1)
        return false
      }



      if([3,77,96].includes(lessonStep)){
        if(objectName !== "main-normal-beaker"){
          setShowErrorMsgNo(1)
          return false
        }
      }

      if([10,48].includes(lessonStep) && objectName !=='main-testube-01'){
         setShowErrorMsgNo(1)
        return false  
      }

      if(lessonStep==15 && objectName!=="main-testube-03"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==21 && objectName!=="main-testube-01"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==26 && objectName!=="main-testube-02"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==33 && objectName!=="main-testube-03"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==41 && objectName!=="iodobutane-bottle"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==53 && objectName!=="bromobutane-bottle"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==58 && objectName!=="main-testube-02"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==63 && objectName!=="chlorobutane-bottle"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==68 && objectName!=="main-testube-03"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==74 && objectName!=="main-testube-01"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==79 && objectName!=="main-testube-03"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==90 && objectName!=="main-testube-06"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==82 && objectName!=="main-normal-beaker"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==81 && objectName!=="main-testube-04"){
        setShowErrorMsgNo(1)
        return false 
      }

      if(lessonStep==85 && objectName!=="main-testube-05"){
        setShowErrorMsgNo(1)
        return false 
      }
      if(lessonStep==100 && objectName!=="main-normal-beaker"){
        setShowErrorMsgNo(1)
        return false 
      }

    }


    // if (lessonStep === 3) {
    //   if (objectName !== "main-normal-beaker") {
    //     setShowErrorMsgNo(1)
    //     return false
    //   }
    // }

    return true
  }

  const specialHandObjectCases = (hand)=>{
    if(selectedLesson==14.3 && lessonStep==86 && selectedObject.name==="main-Conical-Flask-02"){
      return {
        hand,
        name: selectedObject.name,
        ref: selectedObject.ref,
        originalParent: conicalFlask02OriginalStateRef.current.parent,
        originalPosition: conicalFlask02OriginalStateRef.current.position.clone(),
        originalRotation: conicalFlask02OriginalStateRef.current.rotation.clone(),
      }
    }

  }

  const createHandObjectData = (hand) => {

    const specialCase = specialHandObjectCases(hand)
    if(specialCase) return specialCase

    return {
      hand,
      name: selectedObject.name,
      ref: selectedObject.ref,
      originalParent: selectedObject.ref.current.parent,
      originalPosition: selectedObject.ref.current.position.clone(),
      originalRotation: selectedObject.ref.current.rotation.clone(),
    }
  }

  const pickObjectWithLeftHand = () => {
    if (!validateLeftHandPick(selectedObject.name)) return

    setSelectedLeftHand(createHandObjectData("left"))
    setSelectedObject(null)
  }

  const pickObjectWithRightHand = () => {
  if (!validateRightHandPick(selectedObject?.name)) return

  const data = createHandObjectData("right")

  console.log("Going to right hand:", data.name)

  setSelectedRightHand(data)
  setSelectedObject(null)
}
const funnelModeHandDataRef =
  useRef(null)

const funnelModelHandRef =
  useRef(null)

const toggleFunnelMode = () => {
  // =====================================================
  // ENTER FUNNEL MODE
  // =====================================================
  if([8,9].includes(selectedLesson)){
    setShowErrorMsgNo(1)
    return
  }

  if([12,12.1,12.2].includes(selectedLesson)&& ![54,60].includes(lessonStep)){
    setShowErrorMsgNo(1)
    return
  }

  if (!isFunnelMode) {
    const funnelHand =
      selectedObject?.hand

    if (!funnelHand) return

    const funnelHandData =
      funnelHand === "left"
        ? selectedLeftHand
        : selectedRightHand

    if (!funnelHandData) return

    // Save COMPLETE funnel hand data
    funnelModeHandDataRef.current = {
      ...funnelHandData,

      originalPosition:
        funnelHandData.originalPosition?.clone(),

      originalRotation:
        funnelHandData.originalRotation?.clone(),
    }

    // Model is in opposite hand
    const modelHand =
      funnelHand === "left"
        ? "right"
        : "left"

    funnelModelHandRef.current =
      modelHand

    // Free funnel hand
    if (funnelHand === "left") {
      setSelectedLeftHand(null)
    }

    if (funnelHand === "right") {
      setSelectedRightHand(null)
    }

    setIsFunnelMode(true)

    setSelectedObject(null)

    return
  }


  // =====================================================
  // EXIT FUNNEL MODE
  // =====================================================

  if (isFunnelMode) {
    const modelHand =
      funnelModelHandRef.current

    const savedFunnelData =
      funnelModeHandDataRef.current

    if (!savedFunnelData) {
      console.log(
        "Saved funnel hand data not found"
      )

      return
    }

    // -----------------------------------------------------
    // MODEL LEFT
    // FUNNEL RETURNS RIGHT
    // -----------------------------------------------------

    if (modelHand === "left") {
      setSelectedRightHand({
        ...savedFunnelData,
        hand: "right",
      })

      console.log(
        "Funnel returned to RIGHT hand"
      )
    }

    // -----------------------------------------------------
    // MODEL RIGHT
    // FUNNEL RETURNS LEFT
    // -----------------------------------------------------

    if (modelHand === "right") {
      setSelectedLeftHand({
        ...savedFunnelData,
        hand: "left",
      })

      console.log(
        "Funnel returned to LEFT hand"
      )
    }

    setIsFunnelMode(false)

    funnelModelHandRef.current =
      null

    funnelModeHandDataRef.current =
      null

    setSelectedObject(null)
  }
}

  const toggleStirMode = () => {

    if(selectedLesson==8){
      setShowErrorMsgNo(1)
      return
    }

  if ( isTutorialMode && selectedLesson === 1 && lessonStep === 7) {
    setShowErrorMsgNo(1)
    setSelectedObject(null)
    return
  }

  if(isStirMode){
    if(selectedLesson===12.1 && lessonStep ===24.5){
      setLessonStep(25)
    }
  }

  setIsLitmusMode(false)
  setIsStirMode((prev) => !prev)
  setSelectedObject(null)
}

  const toggleLitmusMode = () => {
      setIsStirMode(false)

      const otherHandData = getOtherHandData(selectedObject.hand)

      if (!isLitmusMode && !otherHandData) {
        setSelectedObject(null)
        return
      }

      if (isLitmusMode) {
        if (lessonStep === 8) {
          setShowErrorMsgNo(1)
          return
        }

        setIsLitmusMode(false)
      } else {
        setIsLitmusMode(true)
      }

      setSelectedObject(null)
    }

  const handleFilterPaperAction = () => {
    if (isFilterFolded) {
      unfoldFilterPaper(selectedObject.hand)
    } else {
      foldFilterPaper(selectedObject.hand)
    }
  }

  // useEffect(()=>{
  //   console.log('lessonStep:',lessonStep)
  // },[lessonStep])


  const openFillBeakerBox = () => {
  if (!selectedObject) return



  // if (isTutorialMode) {
  //   if (selectedLesson === 7 && lessonStep !== 11 && lessonStep !== 4) {
  //     setShowErrorMsgNo(4)
  //     setSelectedObject(null)
  //     return
  //   }
  // }

  // if (isMainGuideline && lessonStep === 8 && selectedObject.hand === "left" && selectedLesson !== 8) {
  //   setShowErrorMsgNo(4)
  //   setSelectedObject(null)
  //   return
  // }

  if (isMainGuideline) {
    const isAllowedStep =
      // lessonStep === 4 ||
      // lessonStep === 7 ||
      // lessonStep === 8 ||
      (selectedLesson === 7 && (lessonStep === 4 || lessonStep === 11)) ||
      (selectedLesson === 8 && lessonStep === 19) ||
      (selectedLesson === 9 && lessonStep === 17) ||
      (selectedLesson === 10 && lessonStep === 20) ||
      (selectedLesson === 10 && lessonStep === 27) ||
      (selectedLesson===10 && ([20,27,34,90,93,97].includes(lessonStep))) ||
      (selectedLesson===11 && ([4,18,31].includes(lessonStep)) ) ||
      (selectedLesson===11.1 && ([55,56,64].includes(lessonStep))) ||
      (selectedLesson ===12 && ([16].includes(lessonStep))) ||
      (selectedLesson ==12.1) && ([30,36].includes(lessonStep)) ||
      (selectedLesson ==12.2) && ([64].includes(lessonStep)) ||
      (selectedLesson ===13) && ([3.2,6,9,10].includes(lessonStep)) ||
      (selectedLesson===14) && ([4,10].includes(lessonStep)) ||
      (selectedLesson===14.1) && ([45,63].includes(lessonStep)) ||
      ([14.3,14.4].includes(selectedLesson)) &&([128,134,148,154].includes(lessonStep)) ||
      ([15].includes(selectedLesson) && [7].includes(lessonStep)) ||
      (selectedLesson==10.4 && [80.1].includes(lessonStep))

    
      const isAllowedObject =
       (selectedLesson==8 && lessonStep==19 && selectedObject?.name=="main-buirette") ||
       (selectedLesson==13 && lessonStep==3.2 && selectedObject?.name=="main-graduated-cylinder") ||
       (selectedLesson==13 && [6].includes(lessonStep)) ||
       (selectedLesson==13 && [9].includes(lessonStep) && selectedObject?.name=="main-graduated-cylinder-100") ||
       (selectedLesson==14 && [4].includes(lessonStep)) || 
       (selectedLesson==14 && [10].includes(lessonStep) && selectedObject?.name=="main-graduated-cylinder") ||
       (selectedLesson==14.1 && [45].includes(lessonStep) && selectedObject?.name=="main-graduated-cylinder") ||
       (selectedLesson==14.1 && [63].includes(lessonStep) && selectedObject?.name=="main-graduated-cylinder") ||
       (selectedLesson==14.3 && [128].includes(lessonStep) && selectedObject?.name=="main-graduated-cylinder") ||
       (selectedLesson==14.4 && [134].includes(lessonStep) && selectedObject?.name=="graduated-pipette") ||
       (selectedLesson==14.4 && [148].includes(lessonStep) && selectedObject?.name=="main-dropper") ||
       (selectedLesson ==14.4 && [154].includes(lessonStep) && selectedObject?.name == "main-dropper") ||
       (selectedLesson ==9 && [17].includes(lessonStep) && selectedObject?.name == "main-buirette") ||
       (selectedLesson ==11 && [4].includes(lessonStep) && selectedObject?.name == "main-normal-beaker") || 
       (selectedLesson ==11 && [31].includes(lessonStep) && selectedObject?.name == "main-buirette") ||
       (selectedLesson ==11.1 && [55].includes(lessonStep) && selectedObject?.name == "main-Conical-Flask") ||
       (selectedLesson ==11.1 && [64].includes(lessonStep) && selectedObject?.name == "main-buirette") ||
       ([12,12.1].includes(selectedLesson) && [16,30,36].includes(lessonStep) && selectedObject?.name == "main-normal-beaker") ||
       ([15].includes(selectedLesson) && [7].includes(lessonStep) && selectedObject?.name == "main-normal-beaker") ||
       (selectedLesson==10 && [20,27].includes(lessonStep) && selectedObject?.name=="main-graduated-cylinder") || 
       (selectedLesson==10.4 && [80.1].includes(lessonStep) && selectedObject?.name=="main-graduated-cylinder") 







    if (!isAllowedStep || !isAllowedObject) {
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }

    // if (selectedLesson === 3 && lessonStep !== 4) {
    //   setShowErrorMsgNo(4)
    //   setSelectedObject(null)
    //   return
    // }
  }

  const selectedHand = selectedObject.hand

  setIsLitmusMode(false)
  setIsStirMode(false)
  setIsFillUpBeaker(false)
  setFillBeakerModel(selectedObject.name)
  setFillBeakerHand(selectedHand)
  setIsFillBeakerBoxOpen(true)
  setSelectedObject(null)
}

   const togglePourIntoTestTube = () => {

    if([14,14.1,14.2,14.3,14.4].includes(selectedLesson) && ![28,30,88,90].includes(lessonStep)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson==13 && ![18,20].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson==9 && ![9,11].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson==8 && ![11,13].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }    

    if([12,12.1,12.2].includes(selectedLesson) && ![9,11].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return      
    }
      setIsPourIntoTestube((previousValue) => {
        if (previousValue) {
          if(selectedLesson===14.3 && lessonStep ===90 ){
            setLessonStep(91)
          }
          
          if(selectedLesson===14.1 && lessonStep ===30 ){
            setLessonStep(31)
          }

          if(selectedLesson===28 && lessonStep === 14.1){
            setLessonStep(29)
          }

          if(selectedLesson===8 && lessonStep === 13){
            setLessonStep(14)
          }

          if(selectedLesson ===9 && lessonStep ===11){
            setLessonStep(12)
          }
          
          if(selectedLesson===12 && lessonStep===11){
            setLessonStep(12)
          }

          if(selectedLesson===13 && lessonStep===20){
            setLessonStep(21)
          }          
        }

        return !previousValue
      })

      setSelectedObject(null)
    }

    const pourIntoTestTube = () => {
      setIsPourIntoTestube(true)
      setSelectedObject(null)
    }



    useEffect(() => {
        if (
          selectedLesson === 14.3 &&
          lessonStep === 114
        ) {
          if (!selectedRightHand) return
          if (selectedLeftHand) return

          setSelectedLeftHand({
            ...selectedRightHand,
            hand: "left",
          })

          setSelectedRightHand(null)
        }
      }, [
        selectedLesson,
        lessonStep,
        selectedRightHand,
        selectedLeftHand,
        setSelectedLeftHand,
        setSelectedRightHand,
      ])


const handleClampBurette = () => {

  if([12,12.1,12.2].includes(selectedLesson) && ![61].includes(lessonStep)){
    setShowErrorMsgNo(1)
    setSelectedObject(null)
    return
  }

  if([11,11.1].includes(selectedLesson) && ![63,66,33].includes(lessonStep)){
    setShowErrorMsgNo(1)
    return
  }

  if(selectedLesson ==9 && ![21].includes(lessonStep)){
    setShowErrorMsgNo(1)
    return
  }

  if(selectedLesson===8 && ![23].includes(lessonStep)){
    setShowErrorMsgNo(1)
    return
  }

  // CURRENT false = we are about to CLAMP
  if (!isBuiretteClamped) {
    if (selectedObject?.hand === "left") {
      setSelectedLeftHand(null)
    }

    if (selectedObject?.hand === "right") {
      setSelectedRightHand(null)
    }
  }

  // CURRENT true = we are about to UNCLAMP
  if (isBuiretteClamped) {
    setSelectedLeftHand({
      hand: "left",
      name: "main-buirette",
      ref: mainBuiretteRef,

      originalParent: mainBuiretteRef.current.parent,
      originalPosition:
        mainBuiretteRef.current.position.clone(),
      originalRotation:
        mainBuiretteRef.current.rotation.clone(),
    })

    console.log(
      "✅ Burette moved to left hand after unclamping"
    )
  }

  setIsBuiretteClamped(
    (previousValue) => !previousValue
  )

  setSelectedObject(null)

  if (
    selectedLesson === 8 &&
    lessonStep === 23
  ) {
    setLessonStep(24)
  }
  if(selectedLesson===11.1 && lessonStep ===63){
      setLessonStep(64)
    }  

  if(selectedLesson===12.2 && lessonStep ===61){
      setLessonStep(62)
    }   
}

  const weighedTestTubeHandDataRef = useRef(null)

  const handleWeighTestTube = () => {
    if (
      isBalancePlaced &&
      [8, 9, 12,13].includes(selectedLesson) &&
      [16, 17, 39, 13, 35, 5,12,23,30].includes(lessonStep) &&
      isTestTube(selectedObject?.name)
    ) {
      weighedTestTubeHandDataRef.current =
      selectedObject.hand === "left"
        ? { ...selectedLeftHand }
        : { ...selectedRightHand }

      setIsWeighTestube(true)

      if (selectedLesson === 12 && lessonStep === 5) {
        setLessonStep(6)
      }

      if (selectedLesson === 12 && lessonStep === 12) {
        setLessonStep(13)
      }

      if (selectedLesson === 8 && lessonStep === 39) {
        setLessonStep(40)
      }

      if (selectedLesson === 9 && lessonStep === 13) {
        setLessonStep(14)
      }

      if (selectedLesson === 9 && lessonStep === 35) {
        setLessonStep(35.5)
      }

      if (selectedLesson === 13 && lessonStep === 23) {
        setLessonStep(24)
      }
      if (selectedLesson === 13 && lessonStep === 30) {
        setLessonStep(31)
      }
      if (lessonStep === 16) {
        setLessonStep(17)
      }

      setSelectedObject(null)
      return
    }

    setShowErrorMsgNo(1)
    setSelectedObject(null)
  }

  const handleMainHoldingAction = () => {
      // All held test tubes in Lesson 8 use weighing
      if (([8,9,12].includes(selectedLesson)) && isTestTube(selectedObject?.name)) {
        handleWeighTestTube()
        return
      }

      if (isSpoon(selectedObject.name)) {
          togglePourIntoTestTube()
          return
        

        toggleStirMode()
        return
      }

      if (isLitmus(selectedObject.name)) {
        toggleLitmusMode()
        return
      }

      if (isAnyFilterPaper(selectedObject.name)) {
        handleFilterPaperAction()
        return
      }

      openFillBeakerBox()
    }

  const getMainHoldingButtonText = () => {
  // In Lesson 8, test tubes are weighed,
  // not filled using Add Liquid
  if ( (selectedLesson === 8 || selectedLesson ===9 || selectedLesson===12) && isTestTube(selectedObject?.name)) {
    return "Weigh Test Tube"
  }

  if (isSpoon(selectedObject.name)) {
    
      return isPourIntoTestube ? "Disable Pour Mode" : "Pour Mode"
      return isStirMode ? "Exit Stir Mode" : "Stir"
  }

  if (isLitmus(selectedObject.name)) {
    return isLitmusMode ? "Stop Test" : "Test Liquid"
  }

  if (isAnyFilterPaper(selectedObject.name)) {
    return isFilterFolded ? "Unfold Paper" : "Fold Paper"
  }

  return "Add Liquid"
}

  const getOtherHandData = (hand) => {
  return hand === "left" ? selectedRightHand : selectedLeftHand
}

const canShowMainHoldingButton = () => {
  if (!selectedObject?.isHolding) return false

  if (isLitmus(selectedObject.name)) {
    const otherHandData = getOtherHandData(selectedObject.hand)

    // Show Stop Test if test already started
    if (isLitmusMode) return true

    // Show Test Liquid only if other hand has something
    return !!otherHandData
  }

  return true
}


const renderHandSelectionButtons = () => {
if (isTutorialMode && ![24,24.1,23,23.1,22,22.1,21.1,21,20.1,20.2,19,19.1,20,18,18.1,17,17.1,8, 9, 10,10.2,10.3,10.4,10.5,11, 11.1, 12, 12.1, 12.2, 13, 14, 14.1, 14.2, 14.3,14.4,15,15.2,16,16.1,16.2].includes(selectedLesson)) {
    return <p>Can't pick now</p>
  }

  if (
    isTutorialMode &&
    selectedLesson === 1 &&
    lessonStep === 6 &&
    selectedObject?.name !== "main-spoon"
  ) {
    return <p>Can't pick now</p>
  }

  // if (
  //   isTutorialMode &&
  //   lessonStep !== 3 &&
  //   lessonStep !== 6 &&
  //   selectedLesson !== 8 &&
  //   selectedLesson !== 9 && 
  //   selectedLesson !==10 
  // ) {
  //   return <p>Can't pick now</p>
  // }

  if (isObjectInfo) return null

  if (selectedLeftHand && selectedRightHand) {
    return <p>Both hands are full</p>
  }

  return (
    <>
      {!selectedLeftHand && (
        <button onClick={pickObjectWithLeftHand}>
          Left Hand
        </button>
      )}

      {!selectedRightHand && (
        <button onClick={pickObjectWithRightHand}>
          Right Hand
        </button>
      )}
    </>
  )
}

const addSaltToSpoon = () => {
  if (
    selectedLeftHand?.name !== "main-spoon" && selectedRightHand?.name !== "main-spoon"){
      console.log("selectedLeftHand:", selectedLeftHand)
      console.log("selectedRightHand:", selectedRightHand)
      setShowErrorMsgNo(1)
      return
  }  
  setIsAddSalt(true)
}

const handlePlacePolysterene = () => {
  if(isTutorialMode){
    if ( selectedLesson === 8 && lessonStep === 6) {
      setIsPlacePolysterene(true)
      setSelectedObject(null)
      return
    }

    if ( selectedLesson === 9 && lessonStep === 4) {
      setIsPlacePolysterene(true)
      setSelectedObject(null)
      return
    }

  }

  if(!isTutorialMode){
    setIsPlacePolysterene(true)
      setSelectedObject(null)
      return
  }
  

  setShowErrorMsgNo(1)
  setSelectedObject(null)
}

  const placeDropper = () => {
    if (isTutorialMode &&
      ((selectedLesson === 7 && ([8,13].includes(lessonStep))) ||
      (selectedLesson==14.3 && [117].includes(lessonStep)) ||
      (selectedLesson ==14.3 && [123].includes(lessonStep)) ||
      (selectedLesson ==14.4 && [150,156].includes(lessonStep))   
    )
    ) {
      setIsDropperPlaced(true)

      // Close the old popup after placing
      setSelectedObject(null)
      return
    }

    setShowErrorMsgNo(1)
    setSelectedObject(null)
  }


  useEffect(() => {
    setSelectedObject(null)
  }, [isDropperPlaced])

  const removeDropper = () => {
    if (
      isTutorialMode &&
      selectedLesson === 7 &&
      lessonStep !== 14 &&
      lessonStep !== 10
    ) {
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }

    if(selectedLesson ==14.4 && lessonStep!==153){
      setShowErrorMsgNo(1)
      return
    }


    if(selectedLesson==14.3 && lessonStep == 119){
      setLessonStep(120)
    }
    if(selectedLesson==14.3 && lessonStep == 125){
      setLessonStep(126)
    }
    if(selectedLesson==14.4 && lessonStep == 153){
      setLessonStep(154)
    }
    setIsDropperPlaced(false)
    setSelectedObject(null)

    if (
      isTutorialMode &&
      selectedLesson === 7 &&
      lessonStep === 10
    ) {
      setLessonStep(11)
    }
  }

  const keepWeighedTestTubeOnTable = (hand) => {

    if(selectedLesson==13){
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson==8 && ![17].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }
    if(selectedLesson==9 && ![15].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }
    if(selectedLesson==12){
      setShowErrorMsgNo(1)
      return
    }

    if(isWeighTestube){
      setIsWeighTestube(false)
    }
    
  const handData = getHandData(hand)

  if (!handData?.ref?.current) {
    return
  }

  const testube = handData.ref.current

  // First move directly from balance
  // back to its original table parent
  handData.originalParent.add(testube)

  testube.position.copy(
    handData.originalPosition
  )

  testube.rotation.copy(
    handData.originalRotation
  )

  testube.scale.set(1, 1, 1)

  testube.updateMatrixWorld(true)

  // Now reset the balance reading
  setIsWeighTestube(false)

  // The test tube is no longer held
  clearHandData(hand)

  setSelectedObject(null)

  if (
    selectedLesson === 8 &&
    lessonStep === 17
  ) {
    setLessonStep(18)
  }

    if (
    selectedLesson === 9 &&
    lessonStep === 15
  ) {
    setLessonStep(16)
  }
  console.log(
    "Test tube moved directly from balance to table"
  )
}

 const handleRemoveTestTube = () => {

  if(![12,13].includes(selectedLesson) && (![6,14,24].includes(lessonStep))){
    setShowErrorMsgNo(1)
    return
  }

  if (!isWeighTestube || !isTestTube(selectedObject?.name)) {
    return
  }

  const previousHandData =weighedTestTubeHandDataRef.current

  if (!previousHandData) {
    console.log("Previous test tube hand data not found")
    return
  }

  // Lesson 12 Step 14
  // Force test tube into RIGHT hand
  if (selectedLesson === 12 && lessonStep === 14) {
    setSelectedRightHand({
      ...previousHandData,
      hand: "right",
    })

    setSelectedLeftHand(null)

    setIsWeighTestube(false)

    weighedTestTubeHandDataRef.current =null

    setLessonStep(15)
    setSelectedObject(null)

    return
  }

  // Normally return to original hand
  if (
    previousHandData.hand === "left"
  ) {
    setSelectedLeftHand(
      previousHandData
    )
  }

  if (
    previousHandData.hand === "right"
  ) {
    setSelectedRightHand(
      previousHandData
    )
  }
  if (
    selectedLesson === 13 &&
    lessonStep === 31
  ) {
    setLessonStep(32)
  }
  if (selectedLesson === 12 &&lessonStep === 6) {
    setLessonStep(7)
  }

  if (selectedLesson === 13 &&lessonStep === 24) {
    setLessonStep(25)
  }  
 
  console.log(
    "Test tube removed from balance →",
    previousHandData.hand
  )

  setIsWeighTestube(false)

  weighedTestTubeHandDataRef.current =
    null

  setSelectedObject(null)
}

useEffect(()=>{
if(selectedLesson===8 && lessonStep===39){
  setIsBalancePlaced(true)
}

if(selectedLesson==9 && lessonStep == 35){
  setIsBalancePlaced(true)
}  

if(selectedLesson===13 && lessonStep ===25){
  setIsBalancePlaced(false)  
  reappearDeliverySetup()
}

if(selectedLesson===13 && lessonStep ===28){
  handleConnectDeliveryTube()
}
},[selectedLesson,lessonStep,isBalancePlaced])



useEffect(()=>{
  if(selectedLesson==14.1 && lessonStep==51){
    setIsModelCentre(false)
    setIsPourModeDeliveryTube(false)
  }
},[selectedLesson,lessonStep])


const disappearDeliverySetup =()=>{
  if(normalBeakerRef.current){
    normalBeakerRef.current.visible = false
  }

  if(buretteClampRef.current){
    buretteClampRef.current.visible = false
  }

  if(boilingTube01Ref.current){
    boilingTube01Ref.current.visible = false
  }
}

const reappearDeliverySetup =()=>{
  if(normalBeakerRef.current){
    normalBeakerRef.current.visible = true
  }

  if(buretteClampRef.current){
    buretteClampRef.current.visible = true
  }

  if(boilingTube01Ref.current){
    boilingTube01Ref.current.visible = true
  }
}

  const handlePlaceInHeatingMat = () =>{
    const isValid = (selectedLesson ==15 && lessonStep ==4)

    if(!isValid){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }

    setIsModelInHeatingMat(true)
    setSelectedObject(null)
  }


  const handlePlaceBalance = () => {
    const isValidCondition =
      (selectedLesson === 8 && lessonStep === 14) ||
      (selectedLesson === 13 && lessonStep === 22) ||
      (selectedLesson === 9 && lessonStep ===12) ||
      (selectedLesson==12 && lessonStep == 4) 

    if (!isValidCondition) {
      setShowErrorMsgNo(1)
      return
    }

    setIsBalancePlaced(true)
    setSelectedObject(null)

    if ( selectedLesson === 8 && lessonStep === 38 ) {
      setLessonStep(39)
    }

    if ( selectedLesson === 13 && lessonStep === 22 ) {
      disappearDeliverySetup()
      setLessonStep(23)
    }
  }

useEffect(()=>{
  if(selectedLesson===13 && lessonStep ===30){
    disappearDeliverySetup()
    setIsBalancePlaced(true)
  }


},[selectedLesson,lessonStep])

useEffect(()=>{
  if(selectedLesson==14.3 && lessonStep==108){
    setIsCleanBeaker(false)
  }
},[selectedLesson,lessonStep])

const handleRemoveBalance = () => {
  const isValid = (selectedLesson === 8 && lessonStep === 22) ||
                  (selectedLesson === 9 && lessonStep === 20)

  if (!isValid) {
    setShowErrorMsgNo(1)
    return
  }

  setIsBalancePlaced(false)
  setSelectedObject(null)

  if ( isBalancePlaced && selectedLesson === 8 && lessonStep === 22) {
    setLessonStep(23)
  }

  if ( isBalancePlaced && selectedLesson === 9 && lessonStep === 20) {
    setLessonStep(21)
  }
}

  const handleShowBung=(modelName)=>{

    if(selectedLesson===10 && lessonStep ===75){
      setLessonStep(76)
    }

    if(selectedLesson===10 && lessonStep ===77){
      setLessonStep(78)
    }

    if(selectedLesson===10 && lessonStep ===80){
      setLessonStep(81)
    }

    if (selectedLesson === 10 && lessonStep === 112) {
      setLessonStep(113)
    }


    if(modelName==="main-testube-01"){
      testube01Ref.current.traverse((child)=>{
        if(child.isMesh && child.name.includes('bung')){
          child.visible=true
        }
      })
    }

    if(modelName==="main-testube-02"){
      testube02Ref.current.traverse((child)=>{
        if(child.isMesh && child.name.includes('bung')){
          child.visible=true
        }
      })
    }
    
    if(modelName==="main-testube-03"){
      testube03Ref.current.traverse((child)=>{
        if(child.isMesh && child.name.includes('bung')){
          child.visible=true
        }
      })
    }     

    setSelectedObject(null)


  }



  useEffect(()=>{
    console.log({
  left: selectedLeftHand?.name,
  right: selectedRightHand?.name,
  isPlacePolysterene,
  isPlaceThermometer,
})
  },[selectedLeftHand,selectedRightHand,isPlacePolysterene,isPlaceThermometer])

  const placeThermometer = () => {
    const isValidStep =
      (selectedLesson === 8 && lessonStep === 31) ||
      (selectedLesson === 9 && lessonStep === 29)

    if (!isValidStep) {
      setShowErrorMsgNo(1)
      return
    }

    const thermometer = mainThermometerRef.current

    if (!thermometer) return

    if (!thermometerOriginalTransformRef.current) {
      const handData =
        selectedRightHand?.name === "mainThermometer"
          ? selectedRightHand
          : selectedLeftHand

      thermometerOriginalTransformRef.current = {
        parent: handData?.originalParent,

        position:
          handData?.originalPosition?.clone(),

        rotation:
          handData?.originalRotation?.clone(),
      }
    }

    setIsPlaceThermometer(true)
    setSelectedObject(null)
  }

  const removeThermometer = () => {
    const original =
      thermometerOriginalTransformRef.current

    if (!original) {
      console.log(
        "Thermometer original transform was not found"
      )
      return
    }

    setIsPlaceThermometer(false)

    if(isPolystereneStirMode){
      setIsPolystereneStirMode(false)
    }

    setSelectedRightHand({
      hand: "right",
      name: "mainThermometer",
      ref: mainThermometerRef,
      originalParent: original.parent,
      originalPosition: original.position.clone(),
      originalRotation: original.rotation.clone(),
    })

    setSelectedObject(null)

    if (selectedLesson === 8 &&lessonStep === 40) {
      setLessonStep(42)
    }

    if(selectedLesson===9 && lessonStep==35.5){
      setLessonStep(36);
    }
  }

  const resetThermometer = ()=>{
    setIsThermometerRisen(false);
    thermometerLiquidRef.current.scale.set(0,0,0);
    thermometerLiquidRef.current.visible = false;

    if(selectedLesson===8 && lessonStep==41){
      setLessonStep(42);
    }



  }

  const labelTestube = (modelName) => {
  if (modelName === "main-testube-01") {
    testube01Ref.current?.traverse((child) => {
      if (child.name?.toLowerCase().includes("label")) {
        child.visible = true

        child.traverse((labelChild) => {
          labelChild.visible = true
        })
      }
    })
  }

  if (modelName === "main-testube-02") {
    testube02Ref.current?.traverse((child) => {
      if (child.name?.toLowerCase().includes("label")) {
        child.visible = true

        child.traverse((labelChild) => {
          labelChild.visible = true
        })
      }
    })
  }

  if (modelName === "main-testube-03") {
    testube03Ref.current?.traverse((child) => {
      if (child.name?.toLowerCase().includes("label")) {
        child.visible = true

        child.traverse((labelChild) => {
          labelChild.visible = true
        })
      }
    })
  }

  if(isTutorialMode){
    if(selectedLesson===10 && lessonStep===11){
      setLessonStep(12)
    }

    if(selectedLesson===10 && lessonStep===13){
      setLessonStep(14)
    }

    if(selectedLesson===10 && lessonStep===16){
      setLessonStep(17)
    }
  }
}

const disposeCup = () => {
  const isValid = selectedLesson === 8 && lessonStep === 43
  if (!isValid) {
    setShowErrorMsgNo(1)
    setSelectedObject(null)
    return
  }

  setIsPlacePolysterene(false)

  if (mainPolystereneRef.current) {
    mainPolystereneRef.current.visible = false
  }

  setLessonStep(44)
  setSelectedObject(null)
}

  const coverPolystereneCup = ()=>{
    setIsPolystereneCovered(true)
    setSelectedObject(null)
  }

  const removePolystereneLid = ()=>{
    setIsPolystereneCovered(false)
  }

  const addPottasiumCarbinateToSpoon = ()=>{

    if([24,24.1,23,23.1,22,10,10.2,10.3,10.4,10.5,16,16.1,16.2,17,17.1,18,18.1,19,19.1,20,20.1,20.2,21,21.1,21.2].includes(selectedLesson)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([15].includes(selectedLesson)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([14,14.1,14.2,14.3,14.4].includes(selectedLesson) && ![87].includes(lessonStep)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([11,11.1,12,12.1,12.2,13].includes(selectedLesson)){
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson ==9 && ![0].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson===8 && lessonStep!==10){
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson==11){
      setShowErrorMsgNo(1)
      return      
    }

    setIsPottasiumCarobnateInSpoon(true);
    setSelectedObject(null)
  }

  const addPotassiumHydrogencarbonateToSpoon = ()=>{
    if([24,24.1,23,23.1,22,10,10.2,10.3,10.4,10.5,16,16.1,16.2,17,17.1,18,18.1,19,19.1,20,20.1,20.2,21,21.1,21.2].includes(selectedLesson)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }


    if([15].includes(selectedLesson)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([14,14.1,14.2,14.3,14.4].includes(selectedLesson) && ![27].includes(lessonStep)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([12,12.1,12.2,13].includes(selectedLesson)){
      setShowErrorMsgNo(1)
      return
    }

    if([11,11.1].includes(selectedLesson)){
      setShowErrorMsgNo(1)
      return
    }    

    if(selectedLesson===8 && lessonStep!==12){
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson==9 && lessonStep!==8){
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson===10){
      setShowErrorMsgNo(1)
      return      
    }
    setIsPotassiumHydrogenCarbonateInSpoon(true)
    setSelectedObject(null)
  }

  useEffect(()=>{
    console.log('lessonStep:',lessonStep)
  },[lessonStep])

  useEffect(()=>{
    if(selectedLesson==14.1 && lessonStep==33){
      setIsClampInCenter(true)
    }
     if(selectedLesson==11.1 && lessonStep==51){
      setIsClampInCenter(true)
    } 
  },[selectedLesson,lessonStep])

  


  const handleRemoveClampFromCenter = () => {
    const isAllowedStep = (selectedLesson === 8 && lessonStep === 29) ||
                          (selectedLesson === 9 && lessonStep === 27) ||
                          (selectedLesson === 11.1 && lessonStep === 57) ||
                          (selectedLesson === 12.2 && lessonStep === 86)

    if (!isAllowedStep) {
      setShowErrorMsgNo(1)
      return
    }

    setIsClampInCenter(false)

    if (selectedLesson === 8) {
      setLessonStep(30)
    }

    if (selectedLesson === 9) {
      setLessonStep(28)
    }

    if (selectedLesson === 11.1) {
      setLessonStep(58)
    }

    if (selectedLesson === 12.2) {
      setLessonStep(87)
    }

    setSelectedObject(null)
  }

  useEffect(()=>{

    if(selectedLesson ===8 && lessonStep===32){
      setIsPolystereneStirMode(true)
    }

    if(selectedLesson ===9 && lessonStep===30){
      setIsPolystereneStirMode(true)
    }    
  },[selectedLesson,lessonStep,isPolystereneStirMode])

  const handlePolystereneStirMode = ()=>{
    
    if(selectedLesson===8){
      setShowErrorMsgNo(1)
      return
    }

    setIsPolystereneStirMode(true)
    setSelectedObject(null)
  }

  const removePolystereneStirMode = ()=>{

    if(selectedLesson==9){
      setSelectedObject(null)
      return
    }

    setIsPolystereneStirMode(false);
    setSelectedObject(null);

    if(lessonStep===37 && selectedLesson===8){
      setLessonStep(38)
    }
  }



  const removeTestubeInBeaker = ()=>{
    setTestubeInBeaker(false)
  }


  const removeBung = (modelName)=>{
    if(modelName==="main-testube-01"){
      testube01Ref.current.traverse((child)=>{
        if(child.isMesh && child.name.includes('bung')){
          child.visible=false
        }
      })
    }

    if(modelName==="main-testube-02"){
      testube02Ref.current.traverse((child)=>{
        if(child.isMesh && child.name.includes('bung')){
          child.visible=false
        }
      })
    } 

    if(modelName==="main-testube-03"){
      testube03Ref.current.traverse((child)=>{
        if(child.isMesh && child.name.includes('bung')){
          child.visible=false
        }
      })
    }       
    

    if(selectedLesson===10 && lessonStep==108){
      setLessonStep(109)    
    }

    if(selectedLesson===10 && lessonStep==116){
      setLessonStep(117)    
    }

 

    setSelectedObject(null)
  }

  const handleConnectDeliveryTube = ()=>{
    setIsDeliveryTubeConnected(true)
    setSelectedObject(null)
  }
  const handleDisconnectDeliveryTube = ()=>{
    setIsDeliveryTubeConnected(false)
    if(selectedLesson===13 && lessonStep===25){
      setLessonStep(26)
    }
    setSelectedObject(null)
  }

  useEffect(()=>{
    if(lessonStep==87 && selectedLesson==12.2){
      setIsClampInCenter(false)
    }
    if(selectedLesson==11.1 && lessonStep==56){
      setIsClampInCenter(false)
    }  
  },[selectedLesson,lessonStep])


  const renderClampTableButtons=()=>{

  if(selectedLesson==14.3 && [114].includes(lessonStep) && selectedObject?.name ==="mainBuretteClamp"){
    return(
      <>
        <button onClick={advanceNextStep}>
          Disable Apparatus
        </button>
      </>
    )
  }   

  if(selectedLesson==14.3 && [106].includes(lessonStep) && selectedObject?.name ==="mainBuretteClamp"){
    return(
      <>
        <button onClick={advanceNextStep}>
          Place In Center
        </button>
      </>
    )
  }  


  if(selectedLesson==14.2 && [65].includes(lessonStep) && selectedObject?.name ==="mainBuretteClamp"){
    return(
      <>
      <button onClick={handleAddFunnelMode}>
        {isAddFunnelToMode ? "Remove Funnel" : "Add Funnel"}
      </button>
      
      </>
    )
  }


  if([14.1,14.2] && [51,70].includes(lessonStep)){
      return(
        <>
          <button onClick={handleUnclampTestube}>
            Unclamp
          </button>
        </>
      )
    } 

   if(selectedLesson==14.1 && lessonStep==47.1){
    return(
      <>
        <button onClick={handleAddFunnelMode}>
          Add Funnel
        </button>
      </>
    )
  }    
    if(selectedLesson==14.1 && lessonStep==47){
    return(
      <>
        <button onClick={removeSeparatingFunnelBung}>
          Remove Bung
        </button>
      </>
    )
  }
    if(selectedLesson==14.1 && lessonStep==40){
    return(
      <>
        <button onClick={handleSeparatingFunnelBung}>
          Add Bung
        </button>
      </>
    )
  }

    if(isDeliveryTubeConnected && selectedObject?.name ==="mainBuretteClamp"){
      return(
        <>
          <button onClick={handleDisconnectDeliveryTube}>
            Disconnect Delivery Tube
          </button>

          <button onClick={handlePlaceBuretteInCentre}>
            Place In Centre
          </button>
          
        </>

        
      )
    }

    if(selectedLesson===13 && lessonStep===14 && selectedObject?.name ==="mainBuretteClamp"){
      return(
        <>
          <button onClick={handleConnectDeliveryTube}>
            Connect Delivery Tube
          </button>
        </>
      )
    }

    if(selectedLesson===13 && lessonStep==13 && selectedObject?.name ==="mainBuretteClamp"){
      return(
        <>
          <button onClick={handlePlaceBuretteInCentre}>
            Place In Centre
          </button>
        </>
      )
    }

    if ( selectedObject?.name === "mainBuretteClamp" && isBuiretteClamped) {
      return (
        <>
          <button
            onClick={isClampInCenter ? handleRemoveClampFromCenter : handlePlaceBuretteInCentre }
          >
            {isClampInCenter
              ? "Remove From Center"
              : "Place In Centre"}
          </button>  
          
          {
            isBuiretteClamped &&
            <button  onClick={handleClampBurette}>
              Unclamp
            </button>
          }
          {/* <button>
            {isBuiretteClamped
              ? "Unclamped"
              : "Place In Centre"}
          </button>      */}
        </>

      )
    }
  }

  const addSulfamicAcidToSpoon = ()=>{

    if([24,24.1,23,23.1,22,21,21.1,21.2,10,10.2,10.3,10.4,10.5,16,16.1,16.2,17,17.1,18,18.1,19,19.1,20,10.1,20.1,20.2].includes(selectedLesson)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([15].includes(selectedLesson)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([14,14.1,14.2,14.3,14.4].includes(selectedLesson) && ![0].includes(lessonStep)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([12,12.1,12.2].includes(selectedLesson) && ![8].includes(lessonStep)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([8,9,11,11.1,11.2].includes(selectedLesson)){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    if([13].includes(lessonStep) && ![17].includes(lessonStep)){

    }

    setIsSulfamicInSpoon(true)
    setSelectedObject(null)
  }

  const renderSaltContainerTableButtons=()=>{
    if (selectedObject?.name === "salt-container") {
      return (
        <button onClick={addSaltToSpoon}>
          Take Salt
        </button>
      )
    }
  }

  const renderSulfamicTableButtons = ()=>{

    if(selectedObject?.name === "sulfamic-bottle" && selectedLesson===13){
      return(
        <button onClick={addSulfamicAcidToSpoon}>
          Take Calcium Carbonate
        </button>
      )
    }

    if(selectedObject?.name === "sulfamic-bottle"){
      return(
        <button onClick={addSulfamicAcidToSpoon}>
          Take Sulfamic Acid
        </button>
      )
    }
  }

  const renderPotassiumHydrogencarbonateTableButtons = ()=>{
    if (selectedObject?.name === "potassium-hydrogencarbonate" && selectedLesson===14.1) {
      return (
        <button onClick={addPotassiumHydrogencarbonateToSpoon}>
          Take Calcium Chloride
        </button>
      )
    }

    if (selectedObject?.name === "potassium-hydrogencarbonate") {
      return (
        <button onClick={addPotassiumHydrogencarbonateToSpoon}>
          Take Potassium Hydrogencarbonate
        </button>
      )
    }
  }


  const renderPottasiumCarbinateTableButtons = ()=>{

    if(selectedObject?.name === "pottasium-carbonate-container"  && selectedLesson==14.3 && lessonStep==87){
       return (
        <button onClick={addPottasiumCarbinateToSpoon}>
          Take Anhydrous sodium sulfate
        </button>
      )     
    }

    if (selectedObject?.name === "pottasium-carbonate-container") {
      return (
        <button onClick={addPottasiumCarbinateToSpoon}>
          Take Potassium Carbonate
        </button>
      )
    }
  }

  const renderDigitalBalanceTableButtons=()=>{
    if (selectedObject?.name === "mainMassBalance") {
      // return (
      //   <button onClick={handlePlaceBalance}>
      //     {isBalancePlaced
      //       ? "Remove Balance"
      //       : "Place Balance"}
      //   </button>
      // )

      return (
        <>
          {isBalancePlaced && (
            <button onClick={handleRemoveBalance}>
              Remove Balance
            </button>
          )}

          {!isBalancePlaced && (
            <button onClick={handlePlaceBalance}>
              Place Balance
            </button>
          )}
        </>
      )
    }

  }
  
  const renderBromobutaneTableButtons = ()=>{
    if (selectedObject?.name === "bromobutane-bottle") {
      if([19].includes(selectedLesson) && [5].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithLeftHand}>
            Pick Up
          </button>
        )
      }
      if([21.1,22.1].includes(selectedLesson) && [16].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithLeftHand}>
            Pick Up
          </button>
        )
      }

    }
  }
  const renderPipetteTableButtons = ()=>{
    if (selectedObject?.name === "pipette") {
      if([19,20,21,22,23,24].includes(selectedLesson) && [4].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithRightHand}>
            Pick Up
          </button>
        )
      }
    }

    if (selectedObject?.name === "pipette") {
      if([20.1].includes(selectedLesson) && [21].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithRightHand}>
            Pick Up
          </button>
        )
      }
    }
  }

  const renderChlorobutaneTableButtons = ()=>{
    if (selectedObject?.name === "chlorobutane-bottle") {
      if([20,22].includes(selectedLesson) && [5].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithLeftHand}>
            Pick Up
          </button>
        )
      }
      if([21.1].includes(selectedLesson) && [34].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithLeftHand}>
            Pick Up
          </button>
        )
      }

    }
  }
  const renderIodobutaneTableButtons = ()=>{
    if (selectedObject?.name === "iodobutane-bottle") {
      if([20.1].includes(selectedLesson) && [22].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithLeftHand}>
            Pick Up
          </button>
        )
      }
      if([21,23].includes(selectedLesson) && [5].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithLeftHand}>
            Pick Up
          </button>
        )
      }
      if([24.1].includes(selectedLesson) && [16].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithLeftHand}>
            Pick Up
          </button>
        )
      }
    }
  }

  const renderAmmoniaTableButtons = ()=>{
    if (selectedObject?.name === "ammonia-bottle") {
      if([21.1].includes(selectedLesson) && [28].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithLeftHand}>
            Pick Up
          </button>
        )
      }
      if([24].includes(selectedLesson) && [5].includes(lessonStep)){
        return(
          <button onClick={pickObjectWithLeftHand}>
            Pick Up
          </button>
        )
      }
    }
  }


  const renderTableObjectButtons = () => {

    const ammoniaTableButtons = renderAmmoniaTableButtons()
    if(ammoniaTableButtons) return ammoniaTableButtons

    const iodobutaneTableButtons = renderIodobutaneTableButtons()  
    if(iodobutaneTableButtons) return iodobutaneTableButtons

    const ChlorobutaneTableButtons =renderChlorobutaneTableButtons()
    if(ChlorobutaneTableButtons) return ChlorobutaneTableButtons

    const bromobutaneTableButtons = renderBromobutaneTableButtons()
    if(bromobutaneTableButtons) return bromobutaneTableButtons

    const pipetteTableButtons = renderPipetteTableButtons();
    if(pipetteTableButtons) return pipetteTableButtons 

    const TestubeRackTable =renderTestubeRackTableButtons();
    if(TestubeRackTable) return TestubeRackTable

    const TestubeTableButtons = renderTestubeTableButtons();
    if(TestubeTableButtons) return TestubeTableButtons

    const bunsenBurnerButtons = renderBunsenBurnerTableButtons()
    if(bunsenBurnerButtons) return bunsenBurnerButtons

    const heatingMatButtons = renderHeatingMatTableButtons()
    if(heatingMatButtons) return heatingMatButtons

    const condensorTableButtons  = renderCondensorTableButtons();
    if(condensorTableButtons) return condensorTableButtons

    const thermometerTableButtons = renderThermometerTableButtons();
    if(thermometerTableButtons) return thermometerTableButtons

    const roundBottomTableButtons = renderRoundBottomTableButtons();
    if(roundBottomTableButtons) return roundBottomTableButtons

    const heatingMantleTableButtons =  renderHeatingMantleTableButtons()
    if(heatingMantleTableButtons) return heatingMantleTableButtons

    const SulfamicTableButtons=  renderSulfamicTableButtons()
    if(SulfamicTableButtons) return SulfamicTableButtons

    const  normaleBeakerButtons = renderNormalBeakerTableButtons()
    if (normaleBeakerButtons) return normaleBeakerButtons

    const clampButtons = renderClampTableButtons()
    if (clampButtons) return clampButtons

    const saltButtons = renderSaltContainerTableButtons()
    if (saltButtons) return saltButtons

    const PotassiumHydrogencarbonate =renderPotassiumHydrogencarbonateTableButtons()
    if(PotassiumHydrogencarbonate) return PotassiumHydrogencarbonate

    const potassiumButtons =
      renderPottasiumCarbinateTableButtons()

    if (potassiumButtons) return potassiumButtons

    const balanceButtons =
      renderDigitalBalanceTableButtons()

    if (balanceButtons) return balanceButtons

    return renderHandSelectionButtons()

  }

  const handleRemoveTubes = () => {
    if (selectedLesson !== 10) return

    if (lessonStep === 107) {

      if (!testube01Ref.current || !testube04Ref.current) return
      if (!testube01RackRef.current || !testube04RackRef.current) return

      const tube1Rack = testube01RackRef.current
      const tube4Rack = testube04RackRef.current

      setSelectedLeftHand({
        hand: "left",
        name: "main-testube-01",
        ref: testube01Ref,

        originalParent: tube1Rack.parent,
        originalPosition: tube1Rack.position.clone(),
        originalRotation: tube1Rack.rotation.clone(),
      })

      setSelectedRightHand({
        hand: "right",
        name: "main-testube-04",
        ref: testube04Ref,

        originalParent: tube4Rack.parent,
        originalPosition: tube4Rack.position.clone(),
        originalRotation: tube4Rack.rotation.clone(),
      })

      setTestubesInBeaker((prev) => ({
        ...prev,
        tube1: false,
        tube4: false,
      }))

      setLessonStep(108)
    }

    if (lessonStep === 115) {
  if (!testube02Ref.current || !testube05Ref.current) return
  if (!testube02RackRef.current || !testube05RackRef.current) return

  setSelectedLeftHand({
    hand: "left",
    name: "main-testube-02",
    ref: testube02Ref,
    originalParent: testube02RackRef.current.parent,
    originalPosition: testube02RackRef.current.position.clone(),
    originalRotation: testube02RackRef.current.rotation.clone(),
  })

  setSelectedRightHand({
    hand: "right",
    name: "main-testube-05",
    ref: testube05Ref,
    originalParent: testube05RackRef.current.parent,
    originalPosition: testube05RackRef.current.position.clone(),
    originalRotation: testube05RackRef.current.rotation.clone(),
  })

  setTestubesInBeaker((prev) => ({
    ...prev,
    tube2: false,
    tube5: false,
  }))

  setLessonStep(116)
  setSelectedObject(null)

  return
}
    setSelectedObject(null)
  }

  const handleVolumetricPippeteMode = ()=>{
    console.log(isVolumetricPipetteMode)
    setIsVolumetricPipetteMode(true)
    setSelectedObject(null)
  }

  useEffect(()=>{
    if(selectedLesson==11&& lessonStep==11){
      setIsVolumetricPipetteMode(false)
    }
    if(selectedLesson==11 && lessonStep==16){
      setIsVolumetricPipetteMode(false)
    }
    if(selectedLesson==11 && lessonStep==39){
      setIsVolumetricPipetteMode(false)
    }
    if(selectedLesson==11 && lessonStep==44){
      setIsVolumetricPipetteMode(false)
    }

  },[selectedLesson,lessonStep])


const autoKeepBackOnTable = (
  hand,
  nextStep,
  objectName,
  nextLesson = undefined
) => {

  const handData = getHandData(hand)

  if (!handData?.ref?.current) return

  if (objectName && handData.name !== objectName) return

  const object = handData.ref.current

  const originalParent = handData.originalParent
  const originalPosition = handData.originalPosition.clone()
  const originalRotation = handData.originalRotation.clone()

  if (!originalParent) return

  // Release the held object
  clearHandData(hand)
  setSelectedObject(null)

  // Restore object to the table
  requestAnimationFrame(() => {

    originalParent.add(object)

    object.position.copy(originalPosition)
    object.rotation.copy(originalRotation)
    if(objectName === "pipette" && selectedLesson==17 && lessonStep==14){
          object.scale.set(2.27749, 2.27749, 2.57988)

    }
    if(objectName === "pipette" && selectedLesson==18 && lessonStep==14){
          object.scale.set(2.27749, 2.27749, 2.57988)
    }
   if(objectName === "pipette" && selectedLesson==19 && lessonStep==15){
          object.scale.set(2.27749, 2.27749, 2.57988)
    }
   if(objectName === "pipette" && selectedLesson==20 && lessonStep==14){
          object.scale.set(2.27749, 2.27749, 2.57988)
    } 
  //  if(objectName === "pipette" && selectedLesson==20.1 && lessonStep==33){
  //         object.scale.set(2.27749, 2.27749, 2.57988)
  //   }         
    else{
    object.scale.set(1, 1, 1)
    }

    object.visible = true
    object.updateMatrixWorld(true)

    // Change selected lesson only if provided
    if (nextLesson !== undefined) {
      setSelectedLesson(nextLesson)
    }

    // Advance to desired lesson step
    setLessonStep(nextStep)

  })
}

useEffect(()=>{
  if(selectedLesson==24 && lessonStep==9){
      autoKeepBackOnTable("left",9.5,"ammonia-bottle")
  } 
  if(selectedLesson==24.1 && lessonStep==19){
      autoKeepBackOnTable("left",20,"iodobutane-bottle")
  }  
},[selectedLesson,lessonStep])

useEffect(()=>{
  if(selectedLesson==23 && lessonStep==9){
      autoKeepBackOnTable("left",9.5,"iodobutane-bottle")
  } 
},[selectedLesson,lessonStep])

useEffect(()=>{
  if(selectedLesson==22 && lessonStep==9){
      autoKeepBackOnTable("left",9.5,"chlorobutane-bottle")
  } 
  if(selectedLesson==22.1 && lessonStep==19){
      autoKeepBackOnTable("left",20,"bromobutane-bottle")
  }
},[selectedLesson,lessonStep])

useEffect(()=>{
  if(selectedLesson==21 && lessonStep==9){
      autoKeepBackOnTable("left",9.5,"iodobutane-bottle")
  } 
  if(selectedLesson==21.1 && lessonStep==19){
      autoKeepBackOnTable("left",20,"bromobutane-bottle")
  }  
  if(selectedLesson==21.1 && lessonStep==31){
      autoKeepBackOnTable("left",32,"ammonia-bottle")
  }   
  if(selectedLesson==21.1 && lessonStep==37){
      autoKeepBackOnTable("left",38,"chlorobutane-bottle")
  }     
},[selectedLesson,lessonStep])


useEffect(()=>{
  if(selectedLesson==20 && lessonStep==9){
      autoKeepBackOnTable("left",9.5,"chlorobutane-bottle")
  }  
  if(selectedLesson==20 && lessonStep==14){
      autoKeepBackOnTable("right",15,"pipette",20.1)
  }
  if(selectedLesson==20.1 && lessonStep==19){
      autoKeepBackOnTable("left",20,"main-normal-beaker")
  }
  if(selectedLesson==20.1 && lessonStep==26){
      autoKeepBackOnTable("left",27,"iodobutane-bottle")
  }
  if(selectedLesson==20.2 && lessonStep==37){
      autoKeepBackOnTable("left",38,"bromobutane-bottle")
  }
},[lessonStep,selectedLesson])
useEffect(()=>{
  if(selectedLesson==19 && lessonStep==9){
      autoKeepBackOnTable("left",9.5,"bromobutane-bottle")
  }  
  if(selectedLesson==19 && lessonStep==15){
      autoKeepBackOnTable("right",16,"pipette",19.1)
  }  
},[lessonStep,selectedLesson])


useEffect(()=>{
  if(selectedLesson==18 && lessonStep==7.5){
      autoKeepBackOnTable("left",8,"iodobutane-bottle")
  }  
  if(selectedLesson==18 && lessonStep==14){
      autoKeepBackOnTable("right",15,"pipette",18.1)
  }  
},[lessonStep,selectedLesson])


useEffect(()=>{
  if(selectedLesson==17 && lessonStep==9){
      autoKeepBackOnTable("left",9.5,"chlorobutane-bottle")
  }  
  if(selectedLesson==17 && lessonStep==14){
      autoKeepBackOnTable("right",15,"pipette",17.1)
  } 
},[lessonStep,selectedLesson])



useEffect(()=>{
  if(selectedLesson==16.2 && lessonStep==50.5){
      autoKeepBackOnTable("right",51,"main-testube-06",)
  }  
  if(selectedLesson==16.2 && lessonStep==44.5){
      autoKeepBackOnTable("right",45,"main-testube-05",)
  }
  if(selectedLesson==16.2 && lessonStep==38.5){
      autoKeepBackOnTable("right",39,"main-testube-04",)
  }
  if(selectedLesson==16 && lessonStep==25){
      autoKeepBackOnTable("right",26,"pipette",16.2)
  }
  if(selectedLesson==16 && lessonStep==6.5){
      autoKeepBackOnTable("left",7,"iodobutane-bottle")
  }
  if(selectedLesson==16 && lessonStep==13.5){
      autoKeepBackOnTable("left",14,"bromobutane-bottle")
  }
  if(selectedLesson==16 && lessonStep==20.5){
      autoKeepBackOnTable("left",21,"chlorobutane-bottle")
  }
},[lessonStep,selectedLesson])


useEffect(()=>{
  if(selectedLesson==10 && lessonStep ==9){
      autoKeepBackOnTable("right",19,"kettle")
  }
  if(selectedLesson==10 && lessonStep ==25){
      autoKeepBackOnTable("left",26,"main-testube-01")
  }
  if(selectedLesson==10 && lessonStep ==32){
      autoKeepBackOnTable("left",33,"main-testube-02")
  }
  if(selectedLesson==10 && lessonStep ==39){
      autoKeepBackOnTable("left",40,"main-testube-03",)
  }
  if(selectedLesson==10.2 && lessonStep ==47){
      autoKeepBackOnTable("left",48,"iodobutane-bottle",)
  }
  if(selectedLesson==10.2 && lessonStep ==52){
      autoKeepBackOnTable("left",53,"main-testube-01")
  }
  if(selectedLesson==10.2 && lessonStep ==57){
      autoKeepBackOnTable("left",58,"bromobutane-bottle")
  }
  if(selectedLesson==10.2 && lessonStep ==62){
      autoKeepBackOnTable("left",63,"main-testube-02")
  }
  if(selectedLesson==10.2 && lessonStep ==67){
      autoKeepBackOnTable("left",68,"chlorobutane-bottle")
  }
  if(selectedLesson==10.2 && lessonStep ==72){
      autoKeepBackOnTable("left",73,"main-testube-03")
  }
  if(selectedLesson==10.2 && lessonStep ==73){
      autoKeepBackOnTable("right",74,"pipette",10.3)
  }
  if(selectedLesson==10.4 && lessonStep ==84){
      autoKeepBackOnTable("left",85,"main-testube-04")
  }
  if(selectedLesson==10.4 && lessonStep ==89){
      autoKeepBackOnTable("left",90,"main-testube-05")
  }
  if(selectedLesson==10.4 && lessonStep ==94){
      autoKeepBackOnTable("left",95,"main-testube-06")
  }
  if(selectedLesson==10.5 && lessonStep ==105){
      autoKeepBackOnTable("right",106,"main-testube-04")
  }
  if(selectedLesson==10.5 && lessonStep ==112){
      autoKeepBackOnTable("right",113,"main-testube-05")
  }
  if(selectedLesson==10.5 && lessonStep ==119){
      autoKeepBackOnTable("right",120,"main-testube-06")
  }
},[selectedLesson,lessonStep,selectedRightHand,selectedLeftHand])

useEffect(()=>{
  if(selectedLesson==12 && lessonStep ==13){
      autoKeepBackOnTable("right",14,"main-spoon")
  }
  if(selectedLesson==12 && lessonStep ==21){
      autoKeepBackOnTable("right",22,"main-testube-01",12.1)
  }
  if(selectedLesson==12.1 && lessonStep ==25){
      autoKeepBackOnTable("right",26,"main-spoon")
  }
  if(selectedLesson==12.2 && lessonStep ==50){
      autoKeepBackOnTable("left",51,"main-normal-beaker")
  }
  if(selectedLesson==12.2 && lessonStep ==62){
      autoKeepBackOnTable("right",63,"main-funnel")
  }
},[selectedLesson,lessonStep,selectedRightHand,selectedLeftHand])

useEffect(()=>{
  if(selectedLesson==13 && lessonStep ==3.7){
      autoKeepBackOnTable("right",4,"main-graduated-cylinder")
  }
  
},[selectedLesson,lessonStep,selectedRightHand,selectedLeftHand])

useEffect(()=>{
  if(selectedLesson==14 && lessonStep ==24){
      autoKeepBackOnTable("right",25,"main-graduated-cylinder",14.1)
  }
  if(selectedLesson==14.1 && lessonStep ==33){
      autoKeepBackOnTable("right",34,"main-spoon")
  }
  if(selectedLesson==14.1 && lessonStep ==50){
      autoKeepBackOnTable("right",51,"main-graduated-cylinder")
  }
  if(selectedLesson==14.2 && lessonStep ==69){
      autoKeepBackOnTable("right",70,"main-graduated-cylinder")
  }
  if(selectedLesson==14.3 && lessonStep ==93){
      autoKeepBackOnTable("right",94,"main-spoon")
  }
  if (selectedLesson === 14.4 && lessonStep === 140) {

  if (isPipetteMode) {

    setIsPipetteMode(false)

  } else {

    autoKeepBackOnTable(
      "right",
      141,
      "graduated-pipette"
    )

  }
}
  if(selectedLesson==14.4 && lessonStep ==146){
      autoKeepBackOnTable("right",147,"main-normal-beaker")
  }
  if(selectedLesson==14.3 && lessonStep ==120){
      autoKeepBackOnTable("left",121,"main-testube-01")
  }
  if(selectedLesson==14.3 && lessonStep ==132){
      autoKeepBackOnTable("left",133,"main-graduated-cylinder")
  }

},[selectedLesson,lessonStep,selectedRightHand,selectedLeftHand,isPipetteMode])

  const removeVolumetricPippeteMode = () => {
    const isAllowedStep =
      (selectedLesson === 11 && [10, 15, 38, 43].includes(lessonStep)) ||
      (selectedLesson === 12.2 && [70, 75, 94, 99].includes(lessonStep))

    if (!isAllowedStep) {
      setShowErrorMsgNo(1)
      return
    }

    if (selectedLesson === 11) {
      if (lessonStep === 10) {
        setLessonStep(11)
      }

      if (lessonStep === 15) {
        setLessonStep(16)
      }

      if (lessonStep === 38) {
        setLessonStep(39)
      }

      if (lessonStep === 43) {
        setLessonStep(44)
      }
    }

    if (selectedLesson === 12.2) {
      // if (lessonStep === 70) {
      //   setLessonStep(71)
      // }

      if (lessonStep === 75) {
        setLessonStep(76)
      }

      if (lessonStep === 94) {
        setLessonStep(95)
      }

      if (lessonStep === 99) {
        setLessonStep(100)
      }
    }

    setIsVolumetricPipetteMode(false)
    setSelectedObject(null)
  }

  const renderVolumetricPippeteHeldButtons=()=>{
    if(isTutorialMode){
      if (selectedObject?.name === "volumetric-pipette" && [11,12.2].includes(selectedLesson) && ([8,13,36,41,68,73,92,97].includes(lessonStep))) {
        return (
          <button onClick={handleVolumetricPippeteMode}>
            Pipette Mode
          </button>
        )
      }
      if(selectedObject?.name === "volumetric-pipette" && isVolumetricPipetteMode){
          return (
          <button onClick={removeVolumetricPippeteMode}>
            Exit Pipette Mode
          </button>
        )
      }
    }



    if(!isTutorialMode){
      if(selectedObject.name === "volumetric-pipette" && !isVolumetricPipetteMode){
          return (
          <button onClick={handleVolumetricPippeteMode}>
            Pipette Mode
          </button>
        )
      }

      if(selectedObject.name === "volumetric-pipette" && isVolumetricPipetteMode){
          return (
          <button onClick={removeVolumetricPippeteMode}>
            Exit Pipette Mode
          </button>
        )
      }
    }
  
  }


  useEffect(()=>{
    if(selectedLesson==11.1 && lessonStep ==49){
      setIsPhenopthalinePourMode(false)
    }
    if(selectedLesson==11.1 && lessonStep==62){
       setIsPhenopthalinePourMode(false)     
    }
  },[selectedLesson,lessonStep])

  const handleRemovePhenopthalinPourMode = () => {
      const isValid =
        (selectedLesson === 11.1 && lessonStep === 48) ||
        (selectedLesson === 11.1 && lessonStep === 61) ||
        (selectedLesson === 12.2 && lessonStep === 80) ||
        (selectedLesson ==12.2 && lessonStep ==100.4)

      if (!isValid) {
        setShowErrorMsgNo(1)
        return
      }

      setIsPhenopthalinePourMode(false)

      if (
        selectedLesson === 11.1 &&
        lessonStep === 48
      ) {
        setLessonStep(49)
      }

      if (
        selectedLesson === 11.1 &&
        lessonStep === 61
      ) {
        setLessonStep(62)
      }

      if (
        selectedLesson === 12.2 &&
        lessonStep === 80
      ) {
        setLessonStep(81)
      }

      if (
        selectedLesson === 12.2 &&
        lessonStep === 100.4
      ) {
        setLessonStep(100.5)
      }


      setSelectedObject(null)
    }

  const handlePhenopthalinePourMode = ()=>{

    if(selectedLesson==12.2 && ![78,80,100.2].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }

    if([11,11.1,11.2].includes(selectedLesson) && ![46,59].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }

    if(!isPhenopthalinePourMode){
      setIsPhenopthalinePourMode(true);
    }
    setSelectedObject(null)
  }
  
  const renderPhenopthalineHeldButtons = ()=>{
    if(selectedObject?.name === "phenopthaline-dropper-bottle"){
      return(
        <>
         {!isPhenopthalinePourMode && (
            <button onClick={handlePhenopthalinePourMode}>
              Pour Mode
            </button>
          )}

          {isPhenopthalinePourMode && (
            <button onClick={() => handleRemovePhenopthalinPourMode()}>
              Exit Pour Mode
            </button>
          )}
                  <button onClick={() => keepBackOnTable(selectedObject.hand)}>
          Keep Back In  Table
        </button>  
    
        </>

      )
    }
  }

  const removeBeakerFromCenter=()=>{
    setIsModelCentre(false)
    if(selectedLesson ==14.2 && lessonStep==82){
      setLessonStep(83)
    }
  }

  const renderRoundBottomTableButtons = () =>{
    if(selectedObject?.name == "main-Round-bottom-flask"){
      if(selectedLesson==14.3 && lessonStep==101){
        return(
          <>
            <button>
              Add Distillation Head
            </button>
          
          </>
        )
      }
    }
  }

  const handleInsertThermometer = () =>{
    setIsInsertThermometer(true)
    setSelectedObject(null)
  }

  const renderThermometerTableButtons = () =>{
    if(selectedObject?.name === "mainThermometer"){
      if(selectedLesson==14.3 && lessonStep==102){
        return(
          <>
            <button onClick={handleInsertThermometer}>
              Insert Thermometer
            </button>
          </>
        )
      }
    }
  }

  const handleInsertCondensor = () =>{
    setIsInsertCondensor(true)
    setSelectedObject(null)
  }

  const handleConnectWaterOutTube = () =>{
    
    if(selectedLesson ==14.3 && lessonStep==104){
      setLessonStep(105)
      waterOutTubeRef.current.visible = true
    }

    setSelectedObject(null)
  }

  useEffect(()=>{    
    if(selectedLesson == 14.3 && lessonStep === 114){
      waterInTubeRef.current.visible = false
    }
    
    if(selectedLesson==14.3 && lessonStep==114){
      waterOutTubeRef.current.visible = false
    }
  },[selectedLesson,lessonStep])

  const handleConnectWaterInTube = () =>{
    
    if(selectedLesson ==14.3 && lessonStep==105){
      setLessonStep(106)
      waterInTubeRef.current.visible = true
    }

    setSelectedObject(null)
  }




  const renderCondensorTableButtons = () =>{
    if(selectedObject?.name === "condensor"){
      if(selectedLesson==14.3 && lessonStep==103){
        return(
          <>
            <button onClick={handleInsertCondensor}>
              Insert Condensor
            </button>
          </>
        )
      }
      if(selectedLesson==14.3 && lessonStep==104){
        return(
          <>
            <button onClick={handleConnectWaterOutTube}>
              Connect Water Out Tube
            </button>
          </>
        )
      }
      if(selectedLesson==14.3 && lessonStep==105){
        return(
          <>
            <button onClick={handleConnectWaterInTube}>
              Connect Water In Tube
            </button>
          </>
        )
      }

    }
  }


  const renderHeatingMatTableButtons = ()=>{
    if(selectedObject?.name === "heating-mat" && selectedLesson===15 && lessonStep===3){
      return (
        <button onClick={handleModelPlaceCentre}>
          Place In Center
        </button>
      )
    }
  }

  const handleConnectGasTube = ()=>{
    const isValid = (selectedLesson==15 && lessonStep==5)

    if(!isValid){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }

    if(selectedLesson==15 && lessonStep==5){
      setLessonStep(6)
    }

    gasTubeRef.current.visible = true
    setSelectedObject(null)
  }

  const handleBunsenFlame = ()=>{
    
    const isValid = 
    (selectedLesson==15 && lessonStep==18) ||
    (selectedLesson==15.2 && lessonStep==31)

    if(!isValid){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }

    setShowBunsenFlame(true)
    setSelectedObject(null)
    return

  }

  const handleAirFlow = ()=>{
    const isValid = (selectedLesson==15 && lessonStep==18.1)

    if(!isValid){
      setSelectedObject(null)
      setShowErrorMsgNo(1)
      return
    }

    setIsAirHoleOpen(true)
    setSelectedObject(null)

  }


  const renderBunsenBurnerTableButtons = () =>{
    if(selectedObject?.name === "bunsen-burner" && selectedLesson===15 && [4].includes(lessonStep)){
      return (
        <button onClick={handlePlaceInHeatingMat}>
          Place In Heating Mat
        </button>
      )
    }
    if(selectedObject?.name === "bunsen-burner" && selectedLesson===15 && [5].includes(lessonStep)){
      return (
        <button onClick={handleConnectGasTube}>
          Connect Gas Tube
        </button>
      )
    }     
    if(selectedObject?.name === "bunsen-burner" && [15,15.2].includes(selectedLesson) && [18].includes(lessonStep)){
      return (
        <button onClick={handleBunsenFlame}>
          Light
        </button>
      )
    }
    
    if(selectedObject?.name === "bunsen-burner" && [15,15.2].includes(selectedLesson) && [18.1].includes(lessonStep)){
      return (
        <button onClick={()=>{setLessonStep(19);setSelectedObject(null)}}>
          Open Air Hole
        </button>
      )
    }     
    
  }

  const addbungToTestube = (testubeModelRef) => {

    const model = testubeModelRef?.current

    if (!model) return

    model.traverse((child) => {
      const childName = child.name?.toLowerCase() || ""

      if (childName.includes("bung")) {
        child.visible = true
        child.updateMatrixWorld(true)
      }

    })

    if(selectedLesson==10.3 && lessonStep==74){
      setLessonStep(75)
    }
    if(selectedLesson==10.3 && lessonStep==75){
      setLessonStep(76)
    }
    if(selectedLesson==10.3 && lessonStep==76){
      setLessonStep(77)
    }
    if(selectedLesson==16.2 && lessonStep==26){
      setLessonStep(27)
    }
    if(selectedLesson==16.2 && lessonStep==27){
      setLessonStep(28)
    }
    if(selectedLesson==16.2 && lessonStep==28){
      setLessonStep(29)
    }
    setSelectedObject(null)

  }
  const renderTestubeTableButtons = ()=>{
    if (selectedLesson === 10.3 && [74, 75, 76].includes(lessonStep) &&
      selectedObject?.name === (lessonStep === 74 ? "main-testube-01" : lessonStep === 75 ? "main-testube-02" : "main-testube-03")) {
      return (
        <button
          onClick={() => addbungToTestube(lessonStep === 74 ? testube01Ref : lessonStep === 75 ? testube02Ref : testube03Ref)}
        >
          Add Bung
        </button>
      )
    }
     if (selectedLesson === 16.2 && [26,27,28].includes(lessonStep) &&
      selectedObject?.name === (lessonStep === 26 ? "main-testube-01" : lessonStep === 27 ? "main-testube-02" : "main-testube-03")) {
      return (
        <button
          onClick={() => addbungToTestube(lessonStep === 26 ? testube01Ref : lessonStep ===27 ? testube02Ref : testube03Ref)}
        >
          Add Bung
        </button>
      )
    } 

     if ([17.1].includes(selectedLesson) && [15].includes(lessonStep) &&
      selectedObject?.name ===  "main-testube-01" ) {
      return (
        <button onClick={pickObjectWithLeftHand}>
          Pick Up Test Tube
        </button>
      )
    } 
     if ([17.1].includes(selectedLesson) && [18].includes(lessonStep) &&
      selectedObject?.name ===  "main-testube-02" ) {
      return (
        <button onClick={pickObjectWithLeftHand}>
          Pick Up Test Tube
        </button>
      )
    } 
     if ([17.1].includes(selectedLesson) && [21].includes(lessonStep) &&
      selectedObject?.name ===  "main-testube-03" ) {
      return (
        <button onClick={pickObjectWithLeftHand}>
          Pick Up Test Tube
        </button>
      )
    } 
     if ([23].includes(selectedLesson) && [11].includes(lessonStep) &&
      selectedObject?.name ===  "main-testube-03" ) {
      return (
        <button onClick={handleAttachBungDeliveryTube02}>
          Attach Bung and Delivery Tube
        </button>
      )
    } 

    }


const handleAttachBungDeliveryTube02 = () =>{
  setIsDeliveryTube02(true)
  setSelectedObject(null)
}

const handleTakeSilverNitrateTestube = (
  testubeRef,
  originalStateRef,
  tubeNumber,
  currentStep,
  nextStep
) => {

  const model = testubeRef?.current

  if (!model) return

  const original = originalStateRef?.current

  if (!original && !model.parent) return

  setSelectedRightHand({
    hand: "right",
    name: `main-testube-${String(tubeNumber).padStart(2, "0")}`,
    ref: testubeRef,
    originalParent:original?.parent || model.parent,
    originalPosition:original?.position.clone() || model.position.clone(),
    originalRotation:original?.rotation.clone() || model.rotation.clone(),

  })

  model.visible = true
  setSelectedObject(null)
  if ( selectedLesson === 10.5 && lessonStep === currentStep) {
    setLessonStep(nextStep)
  }
  if ( selectedLesson === 16.2 && lessonStep === currentStep) {
    setLessonStep(nextStep)
  }
}

  const renderTestubeRackTableButtons=()=>{
    if ( selectedObject?.name === "testube-rack-01" && selectedLesson === 17 && [9.5].includes(lessonStep)) {
      return (
        <button>
          Place In Center
        </button>
      )
    }
    
  }


  const renderNormalBeakerTableButtons = ()=>{
    if ( selectedObject?.name === "main-normal-beaker" && selectedLesson === 10.5 && [100, 107, 114].includes(lessonStep)) {
      return (
        <button
          onClick={() =>
            handleTakeSilverNitrateTestube(
              lessonStep === 100 ? testube04Ref : lessonStep === 107 ? testube05Ref : testube06Ref,
              lessonStep === 100 ? testube04RefOriginalStateRef : lessonStep === 107 ? testube05RefOriginalStateRef : testube06RefOriginalStateRef,
              lessonStep === 100 ? 4 : lessonStep === 107 ? 5 : 6,
              lessonStep,
              lessonStep + 1
            )
          }
        >
          Take Silver Nitrate Test Tube
        </button>
      )
    } 

    if ( selectedObject?.name === "main-normal-beaker" && selectedLesson === 16.2 && [34,40,46].includes(lessonStep)) {
      return (
        <button
          onClick={() =>
            handleTakeSilverNitrateTestube(
              lessonStep === 34 ? testube04Ref : lessonStep === 40 ? testube05Ref : testube06Ref,
              lessonStep === 34 ? testube04RefOriginalStateRef : lessonStep === 40 ? testube05RefOriginalStateRef : testube06RefOriginalStateRef,
              lessonStep === 34 ? 4 : lessonStep === 40 ? 5 : 6,
              lessonStep,
              lessonStep + 1
            )
          }
        >
          Take Silver Nitrate Test Tube
        </button>
      )
    } 

      if([10.5].includes(selectedLesson) && [99].includes(lessonStep) && selectedObject.name === "main-normal-beaker"){
          return(
            <>
              <button onClick={()=>handleTakeHydrolysisTestube(testube01Ref,testube01RefOriginalStateRef,1,99,100)}>
                Take Iodobutane Test Tube
              </button> 
        
            </>
          )        
        }

      if([16.2].includes(selectedLesson) && [33].includes(lessonStep) && selectedObject.name === "main-normal-beaker"){
          return(
            <>
              <button onClick={()=>handleTakeHydrolysisTestube(testube01Ref,testube01RefOriginalStateRef,1,33,34)}>
                Take 1-bromobutane test tube
              </button> 
        
            </>
          )        
        }
      if([16.2].includes(selectedLesson) && [39].includes(lessonStep) && selectedObject.name === "main-normal-beaker"){
          return(
            <>
              <button onClick={()=>handleTakeHydrolysisTestube(testube02Ref,testube02OriginalStateRef,2,39,40)}>
                Take 2-bromobutane test tube
              </button> 
        
            </>
          )        
        }
      if([16.2].includes(selectedLesson) && [45].includes(lessonStep) && selectedObject.name === "main-normal-beaker"){
          return(
            <>
              <button onClick={()=>handleTakeHydrolysisTestube(testube03Ref,testube03RefOriginalStateRef,3,45,46)}>
                Take 2-bromo-2-methylpropane 
              </button> 
        
            </>
          )        
        }

    if(selectedObject?.name === "main-normal-beaker" && selectedLesson===10.5 && [106].includes(lessonStep)){
      return(
            <>
              <button onClick={()=>handleTakeHydrolysisTestube(testube02Ref,testube02OriginalStateRef,2,106,107)}>
                Take Bromobutane Test Tube
              </button> 
        
            </>
          )  
    }

    if(selectedObject?.name === "main-normal-beaker" && selectedLesson===10.5 && [113].includes(lessonStep)){
      return(
            <>
              <button onClick={()=>handleTakeHydrolysisTestube(testube03Ref,testube03RefOriginalStateRef,3,113,114)}>
                Take Chlorobutane Test Tube
              </button> 
        
            </>
          )  
    }

    if(selectedObject?.name === "main-normal-beaker" && selectedLesson===14.2 && [82].includes(lessonStep)){
      return (
        <button onClick={removeBeakerFromCenter}>
          Remove Beaker
        </button>
      )
    }
           
    if(selectedObject?.name === "main-normal-beaker" && selectedLesson===14.1 && [42,60].includes(lessonStep)){
      return (
        <button onClick={handleModelPlaceCentre}>
          Place Near Clamp
        </button>
      )
    }


    if (selectedObject?.name === "main-normal-beaker" && selectedLesson===10 && (lessonStep==107 || lessonStep===115)) {
      return (
        <button onClick={()=>{handleRemoveTubes()}}>
          Remove Tubes from Water Bath
        </button>
      )
    }
    if (selectedObject?.name === "main-normal-beaker" && [18,18.1,20.1].includes(selectedLesson) && [15].includes(lessonStep)) {
      return (
        <button onClick={pickObjectWithLeftHand}>
          Pick Up
        </button>
      )
    }
    if (selectedObject?.name === "main-normal-beaker" && [19.1].includes(selectedLesson) && [16].includes(lessonStep)) {
      return (
        <button onClick={pickObjectWithLeftHand}>
          Pick Up
        </button>
      )
    }
  }

  const advanceNextStep = ()=>{
    if(selectedLesson==14.3 && lessonStep==97){
      setIsModelCentre(false)
      // setIsClampTestube(false)
      setLessonStep(98)
    }

    if(selectedLesson==14.3 && lessonStep == 106){
      setLessonStep(106.1)
    }
    if(selectedLesson==14.3 && lessonStep == 106.3){
      setLessonStep(107)
    }

    if(selectedLesson==14.3 && lessonStep == 114){
      setLessonStep(115)
    }

    setSelectedObject(null)
  }

  
  const renderConicalHeldButtons = () => {
    if (
  [
    "main-Conical-Flask",
    "main-Conical-Flask-02",
  ].includes(selectedObject?.name)
) {
      if (isTutorialMode) {
        if(selectedLesson==14.3 && lessonStep==106.3){
          return(
            <>
              <button onClick={advanceNextStep}>
                Place Near Condensor
              </button>              
            </>
          )
        }
        if(selectedLesson==14.3 && lessonStep==106.2){
          return(
            <>
              <button onClick={handleCleanBeaker}>
                Clean And Dry
              </button>              
            </>
          )
        }

        if([14.3].includes(selectedLesson) && [97].includes(lessonStep)){
          return(
            <>
              <button onClick={advanceNextStep}>
                Keep Back On Table
              </button>
              <button>
                Add Liquid
              </button>
            </>
          )
        }

        if(selectedLesson==14.1 && [37,39].includes(lessonStep)){
          return(
            <>
              <button onClick={isPourModeDeliveryTube ? removePourModeDeliveryTube : handlePourModeDeliveryTube}>
                 {isPourModeDeliveryTube ? "Exit Pour Mode" :"Pour Mode"} 
              </button>
            
            </>
          )
        }

        if ([14.1].includes(selectedLesson) && [31].includes(lessonStep)) {
          return (
            <button onClick={placeConicalBung}>
              Add New Bung
            </button>
          )
        }

        if ([11.1, 12.2,,14.2].includes(selectedLesson) &&[51, 68, 83,102,83].includes(lessonStep)) {
          return (
            <button onClick={handleModelPlaceCentre}>
              Place Near Clamp
            </button>
          )
        }

        if ([11.1,12.2].includes(selectedLesson) && [53,70,85].includes(lessonStep)) {
          return (
            <button onClick={handlePlaceBeakerRemove}>
              Pick Up
            </button>
          )
        }

        if ([11.1,12.2].includes(selectedLesson) && [54,87].includes(lessonStep)) {
          return (
            <button onClick={handleCleanBeaker}>
              Clean Flask
            </button>
          )
        }

        if([14,14.3].includes(selectedLesson) && [16,20,91].includes(lessonStep)){
          return(
            <>
              <button onClick={placeConicalBung}>
                Place Bung
              </button>
            
            </>
          )
        }

        if(selectedLesson===14 &&[18,22].includes(lessonStep)){
          return(
            <>
              <button onClick={removeConicalBung}>
                Remove Bung
              </button>
            
            </>
          )
        }

      }
    }

    return null
  }

  const handleInvertCylinder=()=>{
    setIsInvertCylinder(true)
    setSelectedObject(null)
  }


  useEffect(()=>{
    if(selectedLesson===10 && lessonStep==30){
      setIsAddLiquid(false)
    }
    if(selectedLesson===10.4 && [90,86].includes(lessonStep)){
      setIsAddLiquid(false)
    }

  },[selectedLesson,lessonStep])


  const handleAddLiquidToModel = ()=>{

    const isAllowed = ([10,10.4].includes(selectedLesson) && [27,34,86,91].includes(lessonStep))
    if(!isAllowed){
      return
    }

    if(selectedLesson==10 && lessonStep==27){
      setLessonStep(29)
    }
    if(selectedLesson==10 && lessonStep==34){
      setLessonStep(35)
    }
    if(selectedLesson==10.4 && lessonStep==86){
      setLessonStep(87)
    }
    if(selectedLesson==10.4 && lessonStep==91){
      setLessonStep(92)
    }
    setIsAddLiquid(true)
    setSelectedObject(null)
  }


  const renderMeasuringCylinderHeldButtons =()=>{   

    if(selectedObject?.name==="main-graduated-cylinder"){

    if(selectedLesson==10 && [27,34].includes(lessonStep)){
      return(
      <button onClick={handleAddLiquidToModel} >
        Add Ethanol 5cm³
      </button>   
      )
   
    }  
    if(selectedLesson==10.4 && [86,91].includes(lessonStep)){
      return(
      <button onClick={handleAddLiquidToModel} >
        Add Sliver Nitrate 5cm³
      </button>   
      )
   
    }  
    if([14.2].includes(selectedLesson) && [68].includes(lessonStep)){
            return(
              <>
              <button onClick={removePourModeDeliveryTube} >
               Exit Pour Mode
              </button>
              
              </>
            )       
          }


      if([14.1,14.2].includes(selectedLesson) && [48,66].includes(lessonStep)){
         return(
          <>
           <button onClick={handlePourModeDeliveryTube} >
             Pour Mode
           </button>
          
          </>
        )       
      }
    }

    if(selectedLesson===13 && selectedObject?.name==="main-graduated-cylinder-100"){
      if(lessonStep==11){
        return(
          <>
           <button onClick={handleInvertCylinder}>
             Invert Into Water Bath
           </button>
          
          </>
        )
      }
    }
  }

  // useEffect(()=>{
  //   if(selectedLesson==14.3 && lessonStep==98){
  //     setIsModelCentre(false)
  //   }
  // },[selectedLesson,lessonStep])


  const handleModelPlaceCentre = ()=>{

    if(selectedLesson==15 && ![3,7].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }  

    if(selectedLesson==12.2 && ![83,102].includes(lessonStep)){
      setShowErrorMsgNo(1)
      return
    }

    if(selectedLesson==13 && lessonStep==12){
      setIsModelCentre(true)
      setSelectedObject(null)
      return
    }
    setIsModelCentre(true)
    setIsBeakerNearClamp(true)
    setSelectedObject(null)
  }

  

  const renderGraduatedPipetteHeldButtons = ()=>{
    if(selectedObject.name === "graduated-pipette"){
      if(selectedLesson===14.4 && lessonStep==136){
        return(
          <>
            <button onClick={handlePipetteMode}>
              Pipette Mode
            </button>
          </>
        )
      }
      if(selectedLesson===14.4 && lessonStep==139){
        return(
          <>
            <button onClick={handleRemovePipetteMode}>
             Exit Pipette Mode
            </button>
          </>
        )
      }

    }
  }

  const handleAddWarmWater = () =>{
    setIsAddWarmWater(true)
    setSelectedObject(null)

    if(selectedLesson==14.4 && lessonStep==142){
      setLessonStep(143)
    }
  }

  const handleDipMode = ()=>{
    const isValid = ([15,15.2].includes(selectedLesson) && [15,21,28].includes(lessonStep))

    if(!isValid){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }

    setIsDipMode(true)
    setSelectedObject(null)
  }


  const renderNichromeHeldButtons = ()=>{
       if([15,15.2].includes(selectedLesson) && [15,21,28].includes(lessonStep) && selectedObject.name === "nichrome-wire"){
        return(
          <>
            <button onClick={handleDipMode}>
              Dip
            </button>
            <button onClick={keepBackOnTable}>
              Keep Back On Table
            </button>          
          </>
        )
      }   

       if([15,15.2].includes(selectedLesson) && [31].includes(lessonStep) && selectedObject.name === "nichrome-wire"){
        return(
          <>
            <button onClick={()=>{setLessonStep(32);setSelectedObject(null)}}>
              Test Metal Salt
            </button>        
          </>
        )
      } 

  }

  const handlePowderBox = ()=>{
    const isValid = (selectedLesson==15.2 && lessonStep==26)

    if(!isValid){
      setShowErrorMsgNo(1)
      setSelectedObject(null)
      return
    }

    setShowPowderBox(true)
    setSelectedObject(null)
  }

  const renderEmptyContainerHeldButtons = ()=>{
       if([15,15.2].includes(selectedLesson) && [26].includes(lessonStep) && selectedObject.name === "metal-salt-container"){
        return(
          <>
            <button onClick={handlePowderBox}>
              Add Metal Salt
            </button>
            <button onClick={keepBackOnTable}>
              Keep Back On Table
            </button>          
          </>
        )
      }   
  }

  const handleTubesInBeaker = ()=>{
    if(selectedLesson==20.1 && lessonStep ==16){
      setLessonStep(17)
    }

    if (selectedLesson === 10.5 && lessonStep === 97) {
      setLessonStep(98)
    }
    if(selectedLesson==16.2 && lessonStep ==31){
      setLessonStep(32)
    }
    if(selectedLesson==18.1 && lessonStep ==16){
      setLessonStep(17)
    }
    if(selectedLesson==19.1 && lessonStep ==17){
      setLessonStep(18)
    }

   setIsPlaceModelInBeaker(true)
    setSelectedObject(null)
  }


const handleTakeHydrolysisTestube = (
  modelRef,
  originalStateRef,
  tubeNumber,
  currentStep,
  nextStep
) => {

  const model = modelRef?.current

  if (!model) return

  const original = originalStateRef?.current

  if (!original && !model.parent) return

  setSelectedLeftHand({

    hand: "left",

    name: `main-testube-${String(tubeNumber).padStart(2, "0")}`,

    ref: modelRef,

    originalParent:
      original?.parent || model.parent,

    originalPosition:
      original?.position.clone() || model.position.clone(),

    originalRotation:
      original?.rotation.clone() || model.rotation.clone(),

  })
  setTestubesInBeaker((prev) => ({

    ...prev,

    [`tube${tubeNumber}`]: false,

  }))

  model.visible = true

  setSelectedObject(null)

  if (selectedLesson === 10.5 &&lessonStep === currentStep) {
    setLessonStep(nextStep)
  }
  if (selectedLesson === 16.2 &&lessonStep === currentStep) {
    setLessonStep(nextStep)
  }
}
  const renderNormalBeakerHeldButtons=()=>{


     
      if([20.1].includes(selectedLesson) && [18].includes(lessonStep) && selectedObject.name === "main-normal-beaker"){
          return(
            <>
              <button onClick={handlePlaceModelInBeaker}>
                Remove Test Tubes
              </button> 
        
            </>
          )        
        }          



        if([10.3,10.5].includes(selectedLesson) && [78,97].includes(lessonStep) && selectedObject.name === "main-normal-beaker"){
        return(
          <>
            <button onClick={handleTubesInBeaker}>
              Insert Tubes In Beaker
            </button> 
       
          </>
        )        
      }  
        if([16.2].includes(selectedLesson) && [30,31].includes(lessonStep) && selectedObject.name === "main-normal-beaker"){
        return(
          <>
            <button onClick={handleTubesInBeaker}>
              Insert Tubes In Beaker
            </button> 
       
          </>
        )        
      }  
        if([18.1,20.1].includes(selectedLesson) && [16].includes(lessonStep) && selectedObject.name === "main-normal-beaker"){
        return(
          <>
            <button onClick={handleTubesInBeaker}>
              Insert Tubes In Beaker
            </button> 
       
          </>
        )        
      }  
      if([19.1].includes(selectedLesson) && [17].includes(lessonStep) && selectedObject.name === "main-normal-beaker"){
        return(
          <>
            <button onClick={handleTubesInBeaker}>
              Insert Tubes In Beaker
            </button> 
       
          </>
        )        
      }  
       if(selectedLesson==14.4 && lessonStep==145 && selectedObject.name === "main-normal-beaker"){
        return(
          <>
            <button onClick={handlePlaceModelInBeaker}>
              Remove Test Tube
            </button> 
            <button>
              Keep Back On Table
            </button>         
          </>
        )        
      }   
    
      if(selectedLesson==14.4 && lessonStep==142 && selectedObject.name === "main-normal-beaker"){
        return(
          <>
            <button onClick={handleAddWarmWater}>
              Add Warm Water
            </button> 
            <button>
              Keep Back On Table
            </button>         
          </>
        )        
      }

      if(selectedLesson===13 && lessonStep==12 && selectedObject.name === "main-normal-beaker"){
        return(
          <>
            <button onClick={handleModelPlaceCentre}>
              Place Beaker In Centre
            </button>
          
          </>
        )
      }
      //----------------Tutorial Mode-------------////
      if ( (selectedLesson === 8 || selectedLesson === 9) && selectedObject.name === "main-normal-beaker" && isTutorialMode) {
        if((lessonStep === 40 && selectedLesson ===8)|| (lessonStep === 35.5 && selectedLesson===9)){
          return(
            <>
            <button onClick={removeThermometer}>
              Remove Thermometer
            </button>
            <button
                onClick={() =>
                  keepBackOnTable(selectedObject.hand)
                }
              >
              Keep Back On Table
            </button>
            </>
          )
        } 
        return (
        <>
          <button
            onClick={() =>
              keepBackOnTable(selectedObject.hand)
            }
          >
            Keep Back On Table
          </button>

          {!isBeakerNearClamp && (
            <>
              {/* <button onClick={openFillBeakerBox}>
                Add Liquid
              </button> */}

              <button onClick={handlePlaceBeaker}>
                Place Beaker
              </button>
            </>
          )}

        {isBeakerNearClamp && (
          <button onClick={handlePlaceBeakerRemove}>
            Pick Up
          </button>
        )}

        {/* {isPlacePolysterene && isPlaceThermometer && !isPolystereneStirMode && (
          <button onClick={handlePolystereneStirMode}>
            Stir
          </button>
        )} */}

        {/* {
        isPlacePolysterene && isPlaceThermometer && isPolystereneStirMode && (
          <button onClick={removePolystereneStirMode}>
            Unstir
          </button>
        )

        } */}


          {
          lessonStep === 35.5 && selectedLesson ===9 && (
            <button onClick={removeThermometer}>
              Remove Thermometer
            </button>
          )
        }

        {
          lessonStep === 43 && selectedLesson ===8 && (
            <button onClick={disposeCup}>
              Dispose Cup
            </button>
          )
        }

        {
          lessonStep===28.5 && selectedLesson ===8 && (
            <button onClick={coverPolystereneCup}>
              Cover Cup
            </button>
          )

        }

        {
          lessonStep===26 && selectedLesson ===9 && (
            <button onClick={coverPolystereneCup}>
              Cover Cup
            </button>
          )

        }


      </>
    )
  }

  //-----------------Free Roam--------------////
  if(selectedObject.name === "main-normal-beaker" && !isTutorialMode){
    return(
      <>
        <button
          onClick={() =>
            keepBackOnTable(selectedObject.hand)
          }
        >
          Keep Back On Table
        </button>

        {!isBeakerNearClamp && (
          <>
            <button onClick={openFillBeakerBox}>
              Add Liquid
            </button>

            <button onClick={handlePlaceBeaker}>
              Place Beaker
            </button>
          </>
        )}

        {isBeakerNearClamp && (
          <button onClick={handlePlaceBeakerRemove}>
            Remove Beaker
          </button>
        )}

        {isPlacePolysterene && isPlaceThermometer && (
          <button onClick={handlePolystereneStirMode}>
            Stir
          </button>
        )}

        {
          isPlacePolysterene && isPlaceThermometer && isPolystereneStirMode && (
            <button onClick={removePolystereneStirMode}>
              Unstir
            </button>
        )}

        {
          isPlaceThermometer && (
            <button onClick={removeThermometer}>
              Remove Thermometer
            </button>
          )
        }

        {
          
            <button onClick={coverPolystereneCup}>
              Cover Cup
            </button>
          

        }
      </>
    )

  }


  }

  const handlePlaceInMantle = ()=>{
    setIsPlaceInMantle(true)
    setSelectedObject(null)
  }

  const handleDistillationHead = ()=>{
    setIsAddDistillationHead(true);
    setSelectedObject(null)
  }

  const renderRoundBottomHeldButtons = ()=>{
    if(selectedObject?.name === "main-Round-bottom-flask"){
      if(selectedLesson==14.3 && lessonStep===99){
        return(
          <>
            <button onClick={handlePlaceInMantle}>
              Place In Mantle
            </button>
            <button>
              Keep Back On Table
            </button>
          
          </>
        )
      }

      if(selectedLesson==14.3 && lessonStep===101){
        return(
          <>
            <button onClick={handleDistillationHead}>
              Add Distillation Head
            </button>

          
          </>
        )
      }

    }
  }

  const handleHeatingMantleTurnOn = ()=>{
   setIsMantleTurnedOn(true)
   setSelectedObject(null)
  }

  const renderHeatingMantleTableButtons = ()=>{
    if(selectedObject.name === "heating-mantle"){
      if(selectedLesson==14.3 && lessonStep ==108){
        return(
          <>
            <button onClick={handleHeatingMantleTurnOn}>
              Turn on
            </button>
          </>
        )
      }
      if(selectedLesson==14.3 && lessonStep ==98){
        return(
          <>
            <button onClick={handleModelPlaceCentre}>
              Place Near Clamp
            </button>
          </>
        )
      }

    }
  }
const renderThermometerHeldButtons=()=>{
    
  if(selectedObject.name === "mainThermometer"){
     return(
      <>
        <button onClick={() => keepBackOnTable(selectedObject.hand)}>
          Keep Back On Table
        </button>

        {!isPlaceThermometer && 
          <button onClick={placeThermometer}>
            Place Thermometer
          </button>
        }

        {isPlaceThermometer && 
          <button onClick={()=>removeThermometer()}>
            Remove Thermometer
          </button>
        }

        {
          isThermometerRisen && !isPlaceThermometer && selectedRightHand.name==='mainThermometer' && !isTutorialMode &&
          <button onClick={resetThermometer}>
            Reset Thermometer
          </button>
        }

       {/* //--------------TutorialBased--------------/////// */}

       {
          selectedLesson===8 && lessonStep===41 &&
          <button onClick={resetThermometer}>
            Reset Thermometer
          </button>
        }


      </>
    )   
  }
}

const renderBuretteHeldButtons = ()=>{

      if(([8].includes(selectedLesson)) && (lessonStep === 19) && selectedObject.name === "main-buirette"){
      return(
        <>
          <button
            onClick={() =>
              keepBackOnTable(selectedObject.hand)
            }
          >
            Keep Back On Table
          </button>

          <button onClick={openFillBeakerBox}>
            Add Liquid
          </button>       
        </>
      )
    }    

    if (selectedObject.name === "main-buirette" && selectedLesson===12.2 && lessonStep===60) {
      return (
        <>
          <button onClick={()=>{toggleFunnelMode();setLessonStep(61)}}>
            Exit Funnel Mode
          </button>
        </>
      )
    }

    if (selectedObject.name === "main-buirette" && [12.2,8,9].includes(selectedLesson)  && [61,23,21].includes(lessonStep)) {
      return (
        <>
          <button onClick={handleClampBurette}>
            {isBuiretteClamped ? "Unclamp" : "Clamp"}
          </button>
        </>
      )
    }

    if([11,11.1].includes(selectedLesson) && (lessonStep === 33 || lessonStep === 66 )){
      return(
        <>
          <button onClick={handleClampBurette}>
            {isBuiretteClamped ? "Unclamp" : "Clamp"}
          </button>        
        </>
      )
    }

    if(([11,11.1].includes(selectedLesson)) && (lessonStep === 64 || lessonStep ==55 || lessonStep ==31)){
      return(
        <>
          <button
            onClick={() =>
              keepBackOnTable(selectedObject.hand)
            }
          >
            Keep Back On Table
          </button>

          <button onClick={openFillBeakerBox}>
            Add Liquid
          </button>       
        </>
      )
    }    

    if (selectedObject.name === "main-buirette") {
      return (
        <>
          <button
            onClick={() =>
              keepBackOnTable(selectedObject.hand)
            }
          >
            Keep Back On Table
          </button>

          <button onClick={openFillBeakerBox}>
            Add Liquid
          </button>

          <button onClick={handleClampBurette}>
            {isBuiretteClamped ? "Unclamp" : "Clamp"}
          </button>

          {/* <button onClick={()=>{toggleFunnelMode()}}>
            Exit Funnel Mode
          </button> */}
        </>
      )
    }


    
}

const handleClampTestube = ()=>{
  setIsClampTestube(true)
  setSelectedObject(null)
}

const handleUnclampTestube = ()=>{

  if(selectedLesson==11.1){
    setShowErrorMsgNo(1)
    return
  }

  if(selectedLesson==14.1 && lessonStep===51){
    setLessonStep(52)
  }
  if(selectedLesson==14.2 && lessonStep===70){
    setLessonStep(71)
  }
  setIsClampTestube(false)
  setSelectedObject(null)

}


const renderBoilingTubeHeldButtons = ()=>{
    if(selectedLesson==13 && selectedObject.name === "boiliing-tube-01"){
      if(isClampTestube){
         return(
        <button onClick={handleUnclampTestube}>
          UnClamped
        </button>
        )       
      }      
      if(lessonStep==4 && !isClampTestube){
        return(
        <button onClick={handleClampTestube}>
          Clamp
        </button>
        )

      }


    }
}

const handlePourModeDeliveryTube = ()=>{
  setIsPourModeDeliveryTube(true)
  setSelectedObject(null)
 
}
const removePourModeDeliveryTube = ()=>{
  if(selectedLesson===13 && lessonStep===29){
    setLessonStep(30)
  }
  if(selectedLesson===14.1 && lessonStep===38){
    setLessonStep(39)
  }
  if(selectedLesson===14.1 && lessonStep===39){
    setLessonStep(40)
  }
  if(selectedLesson===14.2 && lessonStep===68){
    setLessonStep(69)
  }

  setIsPourModeDeliveryTube(false)
  setSelectedObject(null)
}

const setModelRotationNormal = (modelRef) => {
  const model = modelRef?.current

  if (!model) return

  model.rotation.set(0,0,0)
}

const handlePlaceModelInBeaker = ()=>{
  if(isPlaceModelInBeaker){
    setIsPlaceModelInBeaker(false)
  }

  if(!isPlaceModelInBeaker){
    setIsPlaceModelInBeaker(true)
  }

  if(selectedLesson==20.1 && lessonStep==18){
    setLessonStep(19)
  }

  if(selectedLesson==14.4 && lessonStep==145){
    setLessonStep(146)
  }
    setSelectedObject(null)
}

const renderTestubeHeldButtons = ()=>{

  if(isTestTube(selectedObject.name) && selectedLesson===14.4 && lessonStep ===143){
    return(
      <>
       <button onClick={handlePlaceModelInBeaker}>
          Place In Water Bath
       </button>
      </>
    )
  }

  if(isTestTube(selectedObject.name) && selectedLesson===13 && lessonStep ===29){
    return(
      <>
       <button onClick={() => {removePourModeDeliveryTube()}}>
          Disable Pour Mode
       </button>
      </>
    )
  }


    if ( isTestTube(selectedObject.name) && selectedLesson===13 && lessonStep ===26) {
      return (
        <>
          <button onClick={handlePourModeDeliveryTube}>
            Pour Mode
          </button>
        </>
      )
    }


    if ( isTestTube(selectedObject.name) && selectedLesson===13 && [23,30].includes(lessonStep)) {
      return (
        <>
          <button onClick={handleWeighTestTube}>
            Weigh Test Tube
          </button>
        </>
      )
    }


    if ( isWeighTestube && isTestTube(selectedObject.name)) {
      return (
        <>
          <button
            onClick={() =>
              keepWeighedTestTubeOnTable(
                selectedObject.hand
              )
            }
          >
            Keep Back On Table
          </button>

          <button onClick={handleRemoveTestTube}>
            Remove Test Tube
          </button>
        </>
      )
    }


    if(selectedLesson==10 && (lessonStep==11 ||lessonStep==13 || lessonStep===16 ) && isTestTube(selectedObject.name)){
      return (
        <>
          {selectedObject?.name === "main-testube-01" && (
            <button onClick={() => labelTestube("main-testube-01")}>
              Label
            </button>
          )}

          {selectedObject?.name === "main-testube-02" && (
            <button onClick={() => labelTestube("main-testube-02")}>
              Label
            </button>
          )}


          {selectedObject?.name === "main-testube-03" && (
            <button onClick={() => labelTestube("main-testube-03")}>
              Label
            </button>
          )}
        </>
      )

    }

    if(selectedLesson===10 && (lessonStep===75 || lessonStep===77 || lessonStep===80 || lessonStep===89) && isTestTube(selectedObject.name)){
      return(
        <>
          <button onClick={()=>handleShowBung(selectedObject.name)}>
            Place Bung
          </button>       
        </>
      )

    }

    if(selectedLesson===10 && (lessonStep===108 || lessonStep==116) && isTestTube(selectedObject.name)){
      return(
        <>
          <button onClick={()=>{removeBung(selectedObject.name)}}>
            Remove Bung
          </button>       
        </>
      )

    }

    //  if(selectedLesson===10 && (lessonStep==83 || lessonStep===85 || lessonStep===87 || lessonStep===101  || 
    //   lessonStep===103 || lessonStep===105 ||lessonStep===112) && isTestTube(selectedObject.name)){
    //   return(
    //     <>
    //       <button onClick={placeTestubeInBeaker}>
    //         Place In Beaker
    //       </button>     
    //     </>
    //   )

    // }

    if(!isTutorialMode){
      return(
        <>
          {/* <button onClick={()=>handleShowBung(selectedObject.name)}>
            Place Bung
          </button> */}

          <button onClick={()=>{keepBackOnTable(selectedObject.hand)}}>
            Keep Back On Table
          </button>

          {/* <button onClick={placeTestubeInBeaker}>
            Place In Beaker
          </button> */}

          <button onClick={openFillBeakerBox}>
            Add Liquid
          </button>
              
        </>

      )
    }
}

const placeVolmetricBung = ()=>{

  if(selectedLesson===11 && lessonStep!==23.5){
    setShowErrorMsgNo(1)
    setSelectedObject(null) 
    return
  }

  if(selectedLesson===11 && lessonStep===23.5){
    setLessonStep(24)
  }

  if(selectedLesson===12.1 && lessonStep===43){
    setLessonStep(44)
  }
   volumetricBung.current.visible = true
setSelectedObject(null) 
  
}

const placeConicalBung = ()=>{

  if(selectedLesson===14.1 && lessonStep===31){
    setLessonStep(32)
  }

  if(selectedLesson===14 && lessonStep===16){
    setLessonStep(17)
  }
  if(selectedLesson===14 && lessonStep===20){
    setLessonStep(21)
  }
  if(selectedLesson===14.3 && lessonStep===91){
    setLessonStep(92)
  }    
  
  setSelectedObject(null)
  conicalBungRef.current.visible=true
}

// useEffect(()=>{
//   if(selectedLesson==14.3 && lessonStep==87){
//     setIsClampTestube(false)
//   }
// },[selectedLesson,lessonStep])

const removeConicalBung=()=>{
  if(selectedLesson===14 && lessonStep===18){
    setLessonStep(20)
  }
  if(selectedLesson===14 && lessonStep===22){
    setLessonStep(23)
  }
  setSelectedObject(null)
  conicalBungRef.current.visible=false
}


const renderVolumetricHeldButtons = ()=>{
      if (selectedObject.name === "volumetric-flask") {
        return (
          <>
            <button
              onClick={() =>
                keepBackOnTable(selectedObject.hand)
              }
            >
              Keep Back On Table
            </button>

            {selectedLesson === 12.1 && lessonStep === 43 && (
              <button onClick={placeVolmetricBung} >
              Place Bung
            </button>
            )}

            {selectedLesson === 11 && lessonStep === 23.5 && (
              <button onClick={placeVolmetricBung} >
              Place Bung
            </button>
            )}

            {selectedLesson === 12.1 && lessonStep === 42 && (
              <button onClick={()=>{setLessonStep(43)}}>
                 Add Water
              </button>
            )}
          </>
    )
  }
}

const renderPolystereneHeldButtons=()=>{
    if (selectedObject.name === "mainPolysterene") {
    return (
      <>
        <button
          onClick={() =>
            keepBackOnTable(selectedObject.hand)
          }
        >
          Keep Back On Table
        </button>

        <button onClick={handlePlacePolysterene} >
          Place In Beaker
        </button>
      </>
    )
  }
}

  const renderDropperHeldButtons=()=>{

    if(selectedObject.name === "main-dropper" && selectedLesson==14.4 && [148,154].includes(lessonStep)){
      return(
        <>
          <button onClick={openFillBeakerBox}>
            Add Liquid
          </button>
          <button>
            Keep Back On Table
          </button>
        </>
      )
    }

      if (selectedObject.name === "main-dropper") {
    return isDropperPlaced ? (
      <button onClick={removeDropper}>
        Remove Dropper
      </button>
    ) : (
      <>
        <button
          onClick={() =>
            keepBackOnTable(selectedObject.hand)
          }
        >
          Keep Back On Table
        </button>

        <button onClick={()=>placeDropper()}>
          Place Dropper
        </button>
      </>
    )
  }
  }

const handlePipetteMode = ()=>{
  if(selectedLesson==10.2 && ![44,49,54,59,64,69].includes(lessonStep)) return
  if(selectedLesson===14.4 && lessonStep!==136) return  
  if([16,16.1].includes(selectedLesson) && ![5,8,12,15,19,22].includes(lessonStep)) return
  if([17].includes(selectedLesson) && ![7].includes(lessonStep)) return
  if([18].includes(selectedLesson) && ![6].includes(lessonStep)) return
  if([19].includes(selectedLesson) && ![7].includes(lessonStep)) return
  if([20,20.1,20.2].includes(selectedLesson) && ![7,24,35].includes(lessonStep)) return
  if([21.1].includes(selectedLesson) && ![7,17,29,35].includes(lessonStep)) return
  if([22.1,22].includes(selectedLesson) && ![7,17].includes(lessonStep)) return
  if([23.1,23].includes(selectedLesson) && ![7].includes(lessonStep)) return
  if([24.1,24].includes(selectedLesson) && ![7,17].includes(lessonStep)) return

  setIsPipetteMode(true)
  setSelectedObject(null)
}

const handleRemovePipetteMode =()=>{
  setIsPipetteMode(false)
    setSelectedObject(null)

  if(selectedLesson===10 && lessonStep ===46){
    setLessonStep(47)
  }

  if(selectedLesson===10 && lessonStep ===51){
    setLessonStep(52)
  }

  if(selectedLesson===10 && lessonStep ===56){
    setLessonStep(57)
  }

  if(selectedLesson===10 && lessonStep ===61){
    setLessonStep(62)
  }

  if(selectedLesson===10 && lessonStep ===66){
    setLessonStep(67)
  }

  if(selectedLesson===10 && lessonStep ===71){
    setLessonStep(72)
  }
  if(selectedLesson===14.4 && lessonStep ===139){
    setLessonStep(140)
  }
  
}

const renderPipetteHeldButtons = () => {
  if (selectedObject?.name === "pipette") {
    return (
      <>


        <button onClick={() => keepBackOnTable(selectedObject.hand)}>
          Keep Back On Table
        </button>

        {!isPipetteMode && (
          <button onClick={handlePipetteMode}>
            Pipette Mode
          </button>
        )}

        {isPipetteMode && ![10,10.2,10.3,10.4,10.5,16,16.1,16.2,17,18,19,20,21,22,22.1].includes(selectedLesson)  &&(
          <button onClick={handleRemovePipetteMode}>
            Exit Pipette Mode
          </button>
        )}

        {[17,19,20,21,22,23,24].includes(selectedLesson) && [9.5].includes(lessonStep)  &&(
          <button onClick={()=>{setLessonStep(10);setSelectedObject(null)}}>
            Pour Mode
          </button>
        )}
        {[18].includes(selectedLesson) && [8].includes(lessonStep)  &&(
          <button onClick={()=>{setLessonStep(9);setSelectedObject(null)}}>
            Pour Mode
          </button>
        )}
        {[20.1].includes(selectedLesson) && [27].includes(lessonStep)  &&(
          <button onClick={()=>{setLessonStep(28);setSelectedObject(null)}}>
            Pour Mode
          </button>
        )}
        {[20.2].includes(selectedLesson) && [38].includes(lessonStep)  &&(
          <button onClick={()=>{setLessonStep(39);setSelectedObject(null)}}>
            Pour Mode
          </button>
        )}
        {[21.1,22.1,24.1].includes(selectedLesson) && [20].includes(lessonStep)  &&(
          <button onClick={()=>{setLessonStep(21);setSelectedObject(null)}}>
            Pour Mode
          </button>
        )}
        {[21.1].includes(selectedLesson) && [32].includes(lessonStep)  &&(
          <button onClick={()=>{setLessonStep(33);setSelectedObject(null)}}>
            Pour Mode
          </button>
        )}
        {[21.1].includes(selectedLesson) && [38].includes(lessonStep)  &&(
          <button onClick={()=>{setLessonStep(39);setSelectedObject(null)}}>
            Pour Mode
          </button>
        )}

      </>
    )
  }
}

const renderIodobutaneHeldButtons=()=>{
   if (selectedObject?.name === "iodobutane-bottle") {
    return (
      <>
        <button onClick={() => keepBackOnTable(selectedObject.hand)}>
          Keep Back On Table
        </button>
      </>
    )
  }
}

const renderFunnelHeldButtons=()=>{
    if (isFunnel(selectedObject?.name)) {
    return (
      <>
        <button onClick={toggleFunnelMode}>
          {isFunnelMode
            ? "Exit Funnel Mode"
            : "Funnel Mode"}
        </button>

        {isFilterInFunnel ? (
          <button
            onClick={() =>
              removeFilterFromFunnel(
                selectedObject.hand
              )
            }
          >
            Remove Filter
          </button>
        ) : (
          <button
            onClick={() =>
              keepBackOnTable(selectedObject.hand)
            }
          >
            Keep Back On Table
          </button>
        )}
      </>
    )
  }
}
const handleAddFunnelMode = () => {
  if(isAddFunnelToMode){
    setIsAddFunnelToMode(false)
  }else{
  setIsAddFunnelToMode(true)
  }
  
  setSelectedObject(null)
}

const handleSeparatingFunnelBung = ()=>{
  separatingFunnelBungRef.current.visible = true
  console.log("separatingFunnelBungRef.current.visible:",separatingFunnelBungRef.current.visible)
  setIsAddFunnelToMode(false)

  if(selectedLesson==14.1 && lessonStep===40){
    setLessonStep(41)
  }
  if(selectedLesson==14.1 && lessonStep===58){
    setLessonStep(59)
  }

  if(selectedLesson==14.1 && lessonStep===55){
    setLessonStep(56)
  }

  if(selectedLesson==14.2 && lessonStep===75){
    setLessonStep(76)
  }
  if(selectedLesson==14.2 && lessonStep===79){
    setLessonStep(80)
  }


  setSelectedObject(null)
}
const removeSeparatingFunnelBung = ()=>{
  separatingFunnelBungRef.current.visible = false

  if(selectedLesson==14.1 && lessonStep===47){
    setLessonStep(47.1)
  }
  if(selectedLesson==14.1 && lessonStep===54){
    setLessonStep(55)
  }
  if(selectedLesson==14.1 && lessonStep===57){
    setLessonStep(58)
  }
  if(selectedLesson==14.2 && lessonStep===74){
    setLessonStep(75)
  }
  if(selectedLesson==14.2 && lessonStep===78){
    setLessonStep(79)
  }
  setSelectedObject(null)
}


useEffect(()=>{
  if(selectedLesson==14.1 && lessonStep===53){
    separatingFunnelBungRef.current.visible = true
  }
  if(selectedLesson==14.2 && lessonStep===72){
    separatingFunnelBungRef.current.visible = true
  }

},[selectedLesson,lessonStep])



const removeFunnelAndAddBung = ()=>{
  setIsAddFunnelToMode(false)
  setSelectedObject(null)

  console.log("separatingFunnelBungRef.current.visible:",separatingFunnelBungRef.current.visible)

  if(selectedLesson==14.1 && lessonStep==52){
    setLessonStep(53)
  }
  if(selectedLesson==14.2 && lessonStep==71){
    setLessonStep(72)
  }


}

const renderSepratingFunnelHeldButtons = ()=>{

 if([14.1,14.2].includes(selectedLesson) && [55,58,75,79].includes(lessonStep) && selectedObject?.name =="separating-funnel"){
    return(
      <>
        <button onClick={handleSeparatingFunnelBung}>
          Add Bung
        </button>
      </>
    )
  }  
 if([14.1,14.2].includes(selectedLesson) && [54,57,74,78].includes(lessonStep) && selectedObject?.name =="separating-funnel"){
    return(
      <>
        <button onClick={removeSeparatingFunnelBung}>
          Remove Bung
        </button>
      </>
    )
  }   

 if( [14.1,14.2].includes(selectedLesson) && [52,71].includes(lessonStep) && selectedObject?.name =="separating-funnel"){
    return(
      <>
        <button onClick={removeFunnelAndAddBung}>
          Remove Funnel and Add Bung
        </button>
      </>
    )
  } 

if([14.1,14.2].includes(selectedLesson) && [36,59,80].includes(lessonStep) && selectedObject?.name =="separating-funnel"){
    return(
      <>
        <button onClick={handleClampTestube}>
          Clamp
        </button>
      </>
    )
  }
  if(selectedLesson==14.1 && lessonStep==36 && selectedObject?.name =="separating-funnel"){
    return(
      <>
        <button onClick={handleClampTestube}>
          Clamp
        </button>
      </>
    )
  }

  if(selectedObject?.name =="separating-funnel"){
    return(
      <>
      <button onClick={handleAddFunnelMode}>
        {isAddFunnelToMode ? "Remove Funnel" : "Add Funnel"}
      </button>
      
      </>
    )
  }

}

const renderHeldMethylButtons = ()=>{
  if(selectedObject?.name ==="methyl-dropper-bottle"){
    if(isTutorialMode){
      return(
        <>
          {!isPhenopthalinePourMode && <button onClick={handlePhenopthalinePourMode}>
              Pour Mode
          </button>}

          {isPhenopthalinePourMode && (
            <button onClick={handleRemovePhenopthalinPourMode}>
              Exit Pour Mode
            </button>
          )}

          <button onClick={() =>keepBackOnTable(selectedObject.hand)}>
            Keep Back On Table
          </button>
        
        </>
      )
    }
  }
}


const renderHeldSpoonButtons = () => {
  if (isSpoon(selectedObject.name)) {
    if (!isTutorialMode) {
      return (
        <>
          <button onClick={toggleStirMode}>
            {isStirMode
              ? "Exit Stir Mode"
              : "Stir Mode"}
          </button>

          <button
            onClick={() =>
              keepBackOnTable(
                selectedObject.hand
              )
            }
          >
            Keep Back On Table
          </button>
        </>
      )
    }

    if (isTutorialMode && selectedLesson===12.1 && ([23,24.5].includes(lessonStep))) {
      return (
        <>
          <button onClick={toggleStirMode}>
            {isStirMode
              ? "Exit Stir Mode"
              : "Stir Mode"}
          </button>


        </>
      )
    }



  }

  return null
}

const renderHeldObjectButtons = () => {
  if (!selectedObject?.isHolding) return null

  const emptyContainerButtons = renderEmptyContainerHeldButtons();
  if(emptyContainerButtons) return emptyContainerButtons

  const NichromeHeldButtons = renderNichromeHeldButtons();
  if(NichromeHeldButtons) return NichromeHeldButtons

   const graduatedPipppeteButtons  = renderGraduatedPipetteHeldButtons()
   if (graduatedPipppeteButtons) return graduatedPipppeteButtons

  const roundBottomHeldButtons = renderRoundBottomHeldButtons()
  if(roundBottomHeldButtons) return roundBottomHeldButtons

  const sepratingFunnelButtons = renderSepratingFunnelHeldButtons()
  if(sepratingFunnelButtons) return sepratingFunnelButtons

  const measuringCylinderHeldButtons  = renderMeasuringCylinderHeldButtons()
  if(measuringCylinderHeldButtons) return measuringCylinderHeldButtons

  const boilingTubeHeldbuttons = renderBoilingTubeHeldButtons()
  if(boilingTubeHeldbuttons) return boilingTubeHeldbuttons

  const methylButtons = renderHeldMethylButtons()
  if(methylButtons) return methylButtons

  const funnelButtons = renderFunnelHeldButtons()
  if (funnelButtons) return funnelButtons

  const SpoonButtons = renderHeldSpoonButtons()
  if(SpoonButtons) return SpoonButtons

  const concialFlaskButtons =  renderConicalHeldButtons()
  if(concialFlaskButtons) return concialFlaskButtons

  const phenopthalineButtons = renderPhenopthalineHeldButtons()
  if(phenopthalineButtons) return phenopthalineButtons

  const volumetricButtons = renderVolumetricHeldButtons()
  if(volumetricButtons) return volumetricButtons

  const volumetricPippetteButtons = renderVolumetricPippeteHeldButtons()
  if(volumetricPippetteButtons ) return volumetricPippetteButtons 

  const normalBeakerButtons =
    renderNormalBeakerHeldButtons();

  if (normalBeakerButtons) return normalBeakerButtons

  const thermometerButtons =
    renderThermometerHeldButtons()

  if (thermometerButtons) return thermometerButtons

  const buretteButtons =
    renderBuretteHeldButtons()

  if (buretteButtons) return buretteButtons

  const testTubeButtons =
    renderTestubeHeldButtons()
  if (testTubeButtons) return testTubeButtons

  const polystyreneButtons =
    renderPolystereneHeldButtons()

  if (polystyreneButtons) return polystyreneButtons

  const dropperButtons =
    renderDropperHeldButtons()

  if (dropperButtons) return dropperButtons



  const pipetteButtons = renderPipetteHeldButtons()
  if (pipetteButtons) return pipetteButtons

  const iodobutaneButtons = renderIodobutaneHeldButtons()
  if(iodobutaneButtons) return iodobutaneButtons


  if ( isFilterFolded && isFoldedFilterPaper(selectedObject.name)) {
    return (
      <>
        <button
          onClick={() =>
            unfoldFilterPaper(selectedObject.hand)
          }
        >
          Unfold Paper
        </button>

        <button
          onClick={() =>
            placeFilterInFunnel(selectedObject.hand)
          }
        >
          Place in Funnel
        </button>
      </>
    )
  }







  return (
    <>
      <button
        onClick={() =>
          keepBackOnTable(selectedObject.hand)
        }
      >
        Keep Back On Table
      </button>

      {canShowMainHoldingButton() && (
        <button onClick={handleMainHoldingAction}>
          {getMainHoldingButtonText()}
        </button>
      )}
    </>
  )
}


 return (
  <>


  
    {selectedObject && !isFillBeakerBoxOpen && (
      <Html position={selectedObject.position} center
      zIndexRange={[100,0]}>
        <div className="click-btn-container">
          {selectedObject.isHolding
            ? renderHeldObjectButtons()
            : renderTableObjectButtons()}
        </div>
      </Html>
    )}

    {selectedLeftHand && !isDragging && (
      <HoldLeft modeldata={selectedLeftHand} />
    )}

    {selectedRightHand && (
      <HoldRight modeldata={selectedRightHand} />
    )}

    {
      selectedLesson ==12.2 && lessonStep==55 && 
      <ClickHitbox modelRef={volumetricRef} multiplier={3}/>
    }

    <ClickHitbox
      modelRef={conicalBeakerRef}
      multiplier={(selectedLesson==12.2 && lessonStep==85) ?  1.5 : (selectedLesson==11.1 && lessonStep==53) ? 1 : null}
    />

    <ClickHitbox
      modelRef={spoonRef}
      multiplier={(selectedLesson==8 && lessonStep==13) ? 3 : (selectedLesson==9 && lessonStep==11)?  3 : (selectedLesson===12 && lessonStep===11) ? 3  :2}
    />

    <ClickHitbox
      modelRef={mainDropperRef}
      multiplier={2}
    />

    <ClickHitbox
      modelRef={testube01Ref}
      multiplier={
        (selectedLesson === 8 && lessonStep === 13) ? 0 :
        (selectedLesson === 9 && lessonStep === 11) ? 0 :
        (selectedLesson === 17.1 && lessonStep === 15) ? 8.2 :
        1.2
      }
    />

      <ClickHitbox
      modelRef={testube02Ref}
      multiplier={
        (selectedLesson === 17.1 && lessonStep === 18 ) ? 8.2 : 1 
      
      }
    />    



    
    <ClickHitbox
      modelRef={redLitmusRef}
      multiplier={2}
    />

    <ClickHitbox
      modelRef={mainPolystereneRef}
      multiplier={1.5}
    />

    <ClickHitbox
      modelRef={mainBuiretteRef}
      multiplier={1.2}
    />

    <ClickHitbox
      modelRef={buretteClampRef}
        multiplier={selectedLesson == 14.3 && [86, 94, 127].includes(lessonStep) ? 0 : selectedLesson == 8 && lessonStep == 29 ? 3 :
          selectedLesson == 12.2 && lessonStep == 82 ? null : 1.1}
    />

    <ClickHitbox
      modelRef={mainThermometerRef}
      multiplier={1.2}
    />

    <ClickHitbox
      modelRef={volumetricPipetteRef}
      multiplier={(selectedLesson ===11 && [15,38].includes(lessonStep)) ? 6 : 1.2}
    />

    <ClickHitbox
      modelRef={mainBuiretteRef}
      multiplier={0.8}
    />

    <ClickHitbox
      modelRef={volumetricRef}
      multiplier={(selectedLesson==12.1 && lessonStep===26) ? 5:1.5}
    />


    {selectedLesson===12 && lessonStep ==4 &&
        <ClickHitbox
            modelRef={digitalBalanceRef}
            multiplier={1.3}
          />
    }
    {selectedLesson===13 && lessonStep ==22 &&
        <ClickHitbox
            modelRef={digitalBalanceRef}
            multiplier={1.3}
          />
    }    
    <ClickHitbox
      modelRef={waterBottleRef}
      multiplier={1.5}
    />

    <ClickHitbox
      modelRef={testube03Ref}
      multiplier={
        (selectedLesson === 13 && [24,31].includes(lessonStep)) ? 5 :
        (selectedLesson === 17.1 && lessonStep === 21) ? 8.2 :
        (selectedLesson === 23 && lessonStep === 11) ? 8.2 :
        1
      }
    />


    {
      selectedLesson==14.3 && lessonStep== 101 &&
      <ClickHitbox modelRef={roundBeakerRef} multiplier={2}/>
    }
    {
      selectedLesson===14.3 && lessonStep==108 &&
      <ClickHitbox modelRef={heatingMantleRef} multiplier={2}/>
    }

    {
      selectedLesson === 15 &&
      <ClickHitbox modelRef={nichromeWireRef} multiplier={2}/>
    }


  </>
)
}

export default ClickObject