import { useContext } from "react"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"
import ModelFocusMode from "./ModelFocusMode/ModelFocusMode"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext";

const ModelFocusLesson16 = ()=>{

    const {conicalBeakerRef02,spoonRef,seperatingFunnelRef,normalBeakerRef,graduatedBeakerRef,roundBeakerRef,heatingMantleRef,
        distillationHeadRef,mainThermometerRef,condensorRef,waterOutTubeRef,waterInTubeRef,testube01Ref,mainDropperRef,testube02Ref,
        graduatedPipetteRef, boilingTube01Ref,graduatedCylinder100Ref,buretteClampRef,digitalBalanceRef,pipetteRef,
        testube03Ref,mainPolystereneRef,mainBuiretteRef,waterBottleRef,nichromeWireRef,bunsenBurnerRef,powderContainer,
        testube04Ref,testube05Ref,testube06Ref
    } = useContext(ModelContext);
    const {lessonStep} = useContext(MainGuidelineContext)

    return(
        <>
        {lessonStep==7 && <ModelFocusMode modelRef={pipetteRef} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==8 && <ModelFocusMode modelRef={testube01Ref} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==14 && <ModelFocusMode modelRef={pipetteRef} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==15 && <ModelFocusMode modelRef={testube02Ref} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==21 && <ModelFocusMode modelRef={pipetteRef} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==22 && <ModelFocusMode modelRef={testube03Ref} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==26 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==29 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==33 && <ModelFocusMode modelRefs={[testube01Ref,testube02Ref,testube03Ref,normalBeakerRef]} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==35 && <ModelFocusMode modelRef={testube04Ref} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==38 && <ModelFocusMode modelRef={testube01Ref} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==41 && <ModelFocusMode modelRef={testube05Ref} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==44 && <ModelFocusMode modelRef={testube02Ref} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==47 && <ModelFocusMode modelRef={testube06Ref} blurResolution={350} blurStrength={3}/> } 
        {lessonStep==50 && <ModelFocusMode modelRef={testube03Ref} blurResolution={350} blurStrength={3}/> } 

        </>
    )
}

export default ModelFocusLesson16