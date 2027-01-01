import { useContext } from "react"
import AllExplanationLesson14 from "./AllExplanationLesson14"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"
import AllExplanationLesson13 from "./AllExplanationsLesson13"
import AllExplanationLesson08 from "./AllExplanationLesson08"
import AllExplanationLesson09 from "./AllExplanationLesson09"
import AllExplanationLesson11 from "./AllExplanationLesson11"
import AllExplanationLesson12 from "./AllExplanationLesson12"
import AllExplanationLesson15 from "./AllExplanationLesson15"
import AllExplanationLesson10 from "./AllExplanationLesson10"
import AllExplanationLesson16 from "./AllExplanationLesson16"
import AllExplanationLesson17 from "./AllExplanationLesson17"
import AllExplanationLesson18 from "./AllExplanationLesson18"
import AllExplanationLesson19 from "./AllExplanationLesson19"
import AllExplanationLesson20 from "./AllExplanationLesson20"
import AllExplanationLesson21 from "./AllExplanationLesson21"
import AllExplanationLesson22 from "./AllExplanationLesson22"
import AllExplanationLesson23 from "./AllExplanationLesson23"
import AllExplanationLesson24 from "./AllExplanationLesson24"

const AllExplanations = ()=>{

    const {selectedLesson} = useContext(MainGuidelineContext)

    return(
        <>  
          {[14,14.1,14.2,14.3,14.4].includes(selectedLesson) && <AllExplanationLesson14/>}  
          {[13].includes(selectedLesson) && <AllExplanationLesson13/>}  
          {[8].includes(selectedLesson) && <AllExplanationLesson08/>}  
          {[9].includes(selectedLesson) && <AllExplanationLesson09/>}  
          {[11,11.1].includes(selectedLesson) && <AllExplanationLesson11/>}  
          {[12,12.1,12.2].includes(selectedLesson) && <AllExplanationLesson12/>}  
          {[15,15.2].includes(selectedLesson) && <AllExplanationLesson15/>}  
          {[10,10.1,10.2,10.3,10.4,10.5].includes(selectedLesson) && <AllExplanationLesson10/>}  
          {[16,16.2].includes(selectedLesson) && <AllExplanationLesson16/>}  
          {[17,17.1].includes(selectedLesson) && <AllExplanationLesson17/>}  
          {[18,18.1].includes(selectedLesson) && <AllExplanationLesson18/>}  
          {[19,19.1].includes(selectedLesson) && <AllExplanationLesson19/>}  
          {[20,20.1,20.2].includes(selectedLesson) && <AllExplanationLesson20/>}  
          {[21,21.1].includes(selectedLesson) && <AllExplanationLesson21/>}  
          {[22,22.1].includes(selectedLesson) && <AllExplanationLesson22/>}  
          {[23,23.1].includes(selectedLesson) && <AllExplanationLesson23/>}  
          {[24,24.1].includes(selectedLesson) && <AllExplanationLesson24/>}  

        </>
    )
}

export default AllExplanations