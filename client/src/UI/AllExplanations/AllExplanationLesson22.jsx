import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson22 = ()=>{

    const {lessonStep,setIsExplanationOpen,isExplanationOpen} = useContext(MainGuidelineContext);

    useEffect(() => {
  const explanationSteps = [9.5,14,15,20,26,27,32,34,38,40]

  setIsExplanationOpen(
    explanationSteps.includes(lessonStep)
  )

}, [lessonStep, setIsExplanationOpen])

    if(!isExplanationOpen)return
  return (
    <>

      {lessonStep === 9.5 && (
        <Explanations
            text={
                <>
                    The <strong>pipette</strong> now contains <strong>dilute hydrochloric acid</strong>.
                    Let's add it to the three test tubes to remove any 
                    <strong> carbonate ions</strong> that could interfere with the 
                    <strong> barium chloride test</strong>.
                </>
            }
          top="25%"
          left="45%"
          height="180px"
          width="380px"
          compactLeft={"20%"}
        />
      )}

      {lessonStep === 14 && (
        <Explanations
            text={
                <>
                    <strong>Observe</strong>
                </>
            }
          top="25%"
          left="65%"
          height="180px"
          width="380px"
          compactLeft={"10%"}
        />
      )}

      {lessonStep === 15 && (
        <Explanations
            text={
                <>
                    <strong>Dilute hydrochloric acid</strong> has been added to all three test tubes.
                    The <strong>gas bubbles</strong> in the third test tube were caused by
                    carbonate ions reacting with the acid to release
                    <strong> carbon dioxide (CO₂)</strong>, removing interfering carbonate ions.
                </>
            }
          top="25%"
          left="65%"
          height="180px"
          width="380px"
          compactLeft={"60%"}
          compactTop={"10%"}
        />
      )}


      {lessonStep === 20 && (
        <Explanations
            text={
                <>
                    The <strong>pipette</strong> now contains <strong>barium chloride solution</strong>.
                    Let's add it to the three test tubes to test for the presence of
                    <strong> sulfate ions</strong>, which react with barium ions to form
                    a <strong>white precipitate of barium sulfate</strong>.
                </>
            }
          top="25%"
          left="40%"
          height="180px"
          width="380px"
          compactLeft={"30%"}
        />
      )}

      {lessonStep === 26 && (
        <Explanations
            text={
                <>
                    <strong>Observe</strong>
                </>
            }
            top="35%"
          left="60%"
          height="180px"
          width="380px"
          compactLeft={"5%"}
        />
      )}



      {lessonStep === 27 && (
        <Explanations
        text={
            <>
                <strong>Barium chloride solution</strong> was added to all three test tubes.
                A <strong>white precipitate</strong> formed in the second test tube
                because barium ions reacted with sulfate ions to produce
                <strong> barium sulfate (BaSO₄)</strong>.
                No precipitate formed in the remaining two test tubes.
            </>
        }
            top="35%"
          left="60%"
          height="180px"
          width="380px"
          compactLeft={"60%"}
          compactTop={"10%"}
        />
      )}

 
    </>



  )
}

export default AllExplanationLesson22