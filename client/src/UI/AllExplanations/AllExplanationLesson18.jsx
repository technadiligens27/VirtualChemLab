import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson18 = ()=>{

    const {lessonStep,setIsExplanationOpen,isExplanationOpen} = useContext(MainGuidelineContext);

    useEffect(() => {
  const explanationSteps = [8,15,16,17,17.5]

  setIsExplanationOpen(
    explanationSteps.includes(lessonStep)
  )

}, [lessonStep, setIsExplanationOpen])

    if(!isExplanationOpen)return
  return (
    <>

      {lessonStep === 8 && (
        <Explanations
        text={
          <>
            The <strong>pipette</strong> now contains <strong>acidified potassium dichromate(VI)</strong>.
            Let's add it to the three test tubes to determine whether the
            unknown organic liquids can undergo <strong>oxidation</strong>.
          </>
        }
          top="25%"
          left="45%"
          height="180px"
          width="380px"
          compactLeft={"20%"}
        />
      )}
      {lessonStep === 15 && (
        <Explanations
          text={
            <>
              All three test tubes now contain <strong>acidified potassium dichromate(VI)</strong>.
              Let's place them in a <strong>warm water bath</strong> to encourage oxidation
              and observe whether the <strong>orange colour changes to green</strong>.
            </>
          }
          top="25%"
          left="15%"
          height="180px"
          width="380px"
          compactLeft={"5%"}
        />
      )}

      {lessonStep === 16 && (
        <Explanations
          text={
            <>
              The <strong>water bath</strong> has now been heated to
              <strong> 60°C</strong>, as shown on the thermometer.
              Let's place the three test tubes into the warm water bath
              to encourage <strong>oxidation</strong> and observe any
              <strong> colour changes</strong> in the reaction mixtures.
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
               <strong>Observe the colour change</strong> 
            </>
          }
          top="25%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}


      {lessonStep === 17.5 && (
        <Explanations
          text={
            <>
              The <strong>orange colour</strong> of the acidified potassium
              dichromate(VI) has changed to <strong>green</strong>, indicating
              a <strong>positive oxidation result</strong>. The reaction mixtures
              that remain orange show no evidence of oxidation under these conditions.
              Let's compare the results of all three unknown organic liquids.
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

export default AllExplanationLesson18