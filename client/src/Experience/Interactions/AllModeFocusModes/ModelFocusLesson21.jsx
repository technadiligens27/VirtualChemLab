import { useContext } from "react"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"
import ModelFocusMode from "./ModelFocusMode/ModelFocusMode"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext";

const ModelFocusLesson21 = ()=>{

    const {conicalBeakerRef02,spoonRef,seperatingFunnelRef,normalBeakerRef,graduatedBeakerRef,roundBeakerRef,heatingMantleRef,
        distillationHeadRef,mainThermometerRef,condensorRef,waterOutTubeRef,waterInTubeRef,testube01Ref,mainDropperRef,testube02Ref,
        graduatedPipetteRef, boilingTube01Ref,graduatedCylinder100Ref,buretteClampRef,digitalBalanceRef,pipetteRef,
        testube03Ref,mainPolystereneRef,mainBuiretteRef,waterBottleRef,nichromeWireRef,bunsenBurnerRef,powderContainer,
        testube04Ref,testube05Ref,testube06Ref
    } = useContext(ModelContext);
    const {lessonStep} = useContext(MainGuidelineContext)

    return(
        <>
        {lessonStep==9.5 && <ModelFocusMode modelRef={pipetteRef} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==14 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==15 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==16 && <ModelFocusMode modelRefs={[normalBeakerRef,mainThermometerRef]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==20 && <ModelFocusMode modelRef={pipetteRef} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==26 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==27 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==32 && <ModelFocusMode modelRef={pipetteRef} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==34 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==38 && <ModelFocusMode modelRef={pipetteRef} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==40 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref]} blurResolution={350} blurStrength={3}/> } 

        </>
    )
}

export default ModelFocusLesson21