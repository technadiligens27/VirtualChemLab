import { useContext } from "react"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"
import ModelFocusMode from "./ModelFocusMode/ModelFocusMode"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext";

const ModelFocusLesson23 = ()=>{

    const {conicalBeakerRef02,spoonRef,seperatingFunnelRef,normalBeakerRef,graduatedBeakerRef,roundBeakerRef,heatingMantleRef,
        distillationHeadRef,mainThermometerRef,condensorRef,waterOutTubeRef,waterInTubeRef,testube01Ref,mainDropperRef,testube02Ref,
        graduatedPipetteRef, boilingTube01Ref,graduatedCylinder100Ref,buretteClampRef,digitalBalanceRef,pipetteRef,
        testube03Ref,mainPolystereneRef,mainBuiretteRef,waterBottleRef,nichromeWireRef,bunsenBurnerRef,powderContainer,
        testube04Ref,testube05Ref,testube06Ref,testube07Ref
    } = useContext(ModelContext);
    const {lessonStep} = useContext(MainGuidelineContext)

    return(
        <>
        {lessonStep==4 && <ModelFocusMode modelRefs={[testube03Ref,testube07Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==9.5 && <ModelFocusMode modelRef={pipetteRef} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==11 && <ModelFocusMode modelRefs={[testube03Ref,testube07Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==12 && <ModelFocusMode modelRefs={[testube03Ref,testube07Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==13 && <ModelFocusMode modelRefs={[testube03Ref,testube07Ref]} blurResolution={350} blurStrength={3}/> } 


        </>
    )
}

export default ModelFocusLesson23