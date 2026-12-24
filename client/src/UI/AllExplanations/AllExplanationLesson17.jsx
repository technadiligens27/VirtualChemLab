import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson17 = ()=>{

    const {lessonStep,setIsExplanationOpen,isExplanationOpen} = useContext(MainGuidelineContext);

    useEffect(() => {
  const explanationSteps = [9.5,16,17,20,23]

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
                The <strong>pipette</strong> now contains <strong>bromine water</strong>.
                Let's add it to the three test tubes to determine whether the 
                unknown organic liquids contain <strong>carbon–carbon double bonds (C=C)</strong>.
            </>
            }
          top="25%"
          left="45%"
          height="180px"
          width="380px"
          compactLeft={"20%"}
        />
      )}
      {lessonStep === 16 && (
        <Explanations
            text={
            <>
                Let's gently <strong>swirl each test tube</strong> to thoroughly mix 
                the <strong>bromine water</strong> with the unknown organic liquids 
                and observe whether the <strong>orange colour disappears or remains unchanged</strong>.
            </>
            }
          top="25%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}

      {lessonStep === 17 && (
        <Explanations
            text={
            <>
                The <strong>orange colour</strong> of the bromine water remains unchanged,
                indicating a <strong>negative result</strong>. This suggests that the
                unknown organic liquid does not contain a <strong>carbon–carbon double bond (C=C)</strong>.
            </>
            }
          top="25%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}
      {lessonStep === 20 && (
        <Explanations
        text={
        <>
            The <strong>orange colour</strong> of the bromine water turned
            <strong> colourless</strong>, indicating a <strong>positive result</strong>.
            This suggests that the unknown organic liquid contains a
            <strong> carbon–carbon double bond (C=C)</strong>.
        </>
        }
                top="25%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}
      {lessonStep === 23 && (
        <Explanations
            text={
            <>
                The <strong>orange colour</strong> of the bromine water remains unchanged,
                indicating a <strong>negative result</strong>. This suggests that the
                unknown organic liquid does not contain a <strong>carbon–carbon double bond (C=C)</strong>.
            </>
            }
                top="25%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}
    </>
  )
}

export default AllExplanationLesson17