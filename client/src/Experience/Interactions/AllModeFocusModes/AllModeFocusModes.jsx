import { useContext } from "react"
import ModelFocusMode from "./ModelFocusMode/ModelFocusMode"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"
import ModelFocusLesson14 from "./ModelFocusLesson14"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import ModelFocusLesson13 from "./ModelFocusLesson13"
import ModelFocusLesson08 from "./ModelFocusLesson08"
import ModelFocusLesson09 from "./ModelFocusLesson09"
import ModelFocusLesson11 from "./ModelFocusLesson11"
import ModelFocusLesson12 from "./ModelFocusLesson12"
import ModelFocusLesson15 from "./ModelFocusLesson15"
import ModelFocusLesson10 from "./ModelFocusLesson10"
import ModelFocusLesson16 from "./ModelFocusLesson16"
import ModelFocusLesson17 from "./ModelFocusLesson17"
import ModelFocusLesson18 from "./ModelFocusLesson18"
import ModelFocusLesson19 from "./ModelFocusLesson19"
import ModelFocusLesson20 from "./ModelFocusLesson20"
import ModelFocusLesson21 from "./ModelFocusLesson21"
import ModelFocusLesson22 from "./ModelFocusLesson22"
import ModelFocusLesson23 from "./ModelFocusLesson23"
import ModelFocusLesson24 from "./ModelFocusLesson24"

const AllModeFocusModes = () =>{

    const {isExplanationOpen,setIsExplanationOpen,selectedLesson} = useContext(MainGuidelineContext)

    return(
        <>
        {isExplanationOpen && [14,14.1,14.2,14.3,14.4].includes(selectedLesson) && <ModelFocusLesson14/> }    
        {isExplanationOpen && [13].includes(selectedLesson) && <ModelFocusLesson13/> }    
        {isExplanationOpen && [8].includes(selectedLesson) && <ModelFocusLesson08/> }    
        {isExplanationOpen && [9].includes(selectedLesson) && <ModelFocusLesson09/> }    
        {isExplanationOpen && [11,11.1].includes(selectedLesson) && <ModelFocusLesson11/> } 
        {isExplanationOpen && [12,12.1,12.2].includes(selectedLesson) && <ModelFocusLesson12/> } 
        {isExplanationOpen && [15,15.2].includes(selectedLesson) && <ModelFocusLesson15/> } 
        {isExplanationOpen && [10,10.1,10.2,10.3,10.4,10.5].includes(selectedLesson) && <ModelFocusLesson10/> } 
        {isExplanationOpen && [16,16.2].includes(selectedLesson) && <ModelFocusLesson16/> } 
        {isExplanationOpen && [17,17.1].includes(selectedLesson) && <ModelFocusLesson17/> } 
        {isExplanationOpen && [18,18.1].includes(selectedLesson) && <ModelFocusLesson18/> } 
        {isExplanationOpen && [19,19.1].includes(selectedLesson) && <ModelFocusLesson19/> } 
        {isExplanationOpen && [20,20.1,20.2].includes(selectedLesson) && <ModelFocusLesson20/> } 
        {isExplanationOpen && [21,21.1].includes(selectedLesson) && <ModelFocusLesson21/> } 
        {isExplanationOpen && [22,22.1].includes(selectedLesson) && <ModelFocusLesson22/> } 
        {isExplanationOpen && [23,23.1].includes(selectedLesson) && <ModelFocusLesson23/> } 
        {isExplanationOpen && [24,24.1].includes(selectedLesson) && <ModelFocusLesson24/> } 

        </>
    )
}

export default AllModeFocusModes