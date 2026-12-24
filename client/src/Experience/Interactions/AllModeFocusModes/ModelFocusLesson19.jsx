import { useContext } from "react"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"
import ModelFocusMode from "./ModelFocusMode/ModelFocusMode"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext";

const ModelFocusLesson19 = ()=>{

    const {conicalBeakerRef02,spoonRef,seperatingFunnelRef,normalBeakerRef,graduatedBeakerRef,roundBeakerRef,heatingMantleRef,
        distillationHeadRef,mainThermometerRef,condensorRef,waterOutTubeRef,waterInTubeRef,testube01Ref,mainDropperRef,testube02Ref,
        graduatedPipetteRef, boilingTube01Ref,graduatedCylinder100Ref,buretteClampRef,digitalBalanceRef,pipetteRef,
        testube03Ref,mainPolystereneRef,mainBuiretteRef,waterBottleRef,nichromeWireRef,bunsenBurnerRef,powderContainer,
        testube04Ref,testube05Ref,testube06Ref,testubeRack01Ref,testube07Ref
    } = useContext(ModelContext);
    const {lessonStep} = useContext(MainGuidelineContext)

    return(
        <>
        {lessonStep==9.5 && <ModelFocusMode modelRef={pipetteRef} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==16 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref,testube07Ref,testubeRack01Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==17 && <ModelFocusMode modelRefs={[normalBeakerRef,mainThermometerRef]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==18 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref,testube07Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==19 && <ModelFocusMode modelRef={testube07Ref} blurResolution={350} blurStrength={3}/> } 

        </>
    )
}

export default ModelFocusLesson19