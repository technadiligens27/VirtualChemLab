import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson23 = ()=>{

    const {lessonStep,setIsExplanationOpen,isExplanationOpen} = useContext(MainGuidelineContext);

    useEffect(() => {
  const explanationSteps = [4,9.5,11,12,13]

  setIsExplanationOpen(
    explanationSteps.includes(lessonStep)
  )

}, [lessonStep, setIsExplanationOpen])

    if(!isExplanationOpen)return
  return (
    <>
      {lessonStep === 4 && (
        <Explanations
            text={
                <>
                    The third test tube contains <strong>Unknown Z</strong>, while
                    the fourth test tube contains <strong>limewater</strong>.
                    Let's add <strong>dilute hydrochloric acid</strong> to Unknown Z
                    to test for carbonate ions and use the limewater to confirm
                    the production of <strong>carbon dioxide gas (CO₂)</strong>.
                </>
            }
          top="25%"
          left="25%"
          height="180px"
          width="380px"
          compactLeft={"17%"}
          compactTop={"10%"}
        />
      )}
      {lessonStep === 9.5 && (
        <Explanations
            text={
                <>
                    The <strong>pipette</strong> now contains <strong>dilute hydrochloric acid</strong>.
                    Let's add it to the third test tube containing <strong>Unknown Z </strong>
                    to react with any <strong>carbonate ions</strong> present and release
                    <strong> carbon dioxide gas (CO₂)</strong>.
                </>
            }
          top="25%"
          left="45%"
          height="180px"
          width="380px"
          compactLeft={"20%"}
        />
      )}

      {lessonStep === 11 && (
        <Explanations
            text={
                <>
                    <strong>Dilute hydrochloric acid</strong> has been added to Unknown Z,
                    releasing <strong>carbon dioxide gas (CO₂)</strong>.
                    Let's immediately attach the <strong>rubber bung and delivery tube</strong>
                    to direct the gas into the <strong>limewater</strong>.
                </>
            }
          top="25%"
          left="25%"
          height="180px"
          width="380px"
          compactLeft={"10%"}
        />
      )}

      {lessonStep === 12 && (
        <Explanations
            text={
                <>
                    <strong>Observe</strong>
                </>
            }
          top="25%"
          left="45%"
          height="180px"
          width="380px"
          compactLeft={"60%"}
          compactTop={"10%"}
        />
      )}


      {lessonStep === 13 && (
        <Explanations
            text={
                <>
                    <strong>Carbonate ions</strong> reacted with dilute hydrochloric acid
                    to release <strong>carbon dioxide gas (CO₂)</strong>.
                    The gas turned the limewater <strong>milky white</strong> by forming
                    calcium carbonate (CaCO₃), confirming the presence of
                    <strong> carbonate ions in Unknown Z</strong>.
                </>
            }
          top="25%"
          left="40%"
          height="180px"
          width="380px"
          compactLeft={"50%"}
        />
      )}

 

 
    </>



  )
}

export default AllExplanationLesson23