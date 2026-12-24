import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson19 = ()=>{

    const {lessonStep,setIsExplanationOpen,isExplanationOpen} = useContext(MainGuidelineContext);

    useEffect(() => {
  const explanationSteps = [9.5,16,17,18,19,23]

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
                    The <strong>pipette</strong> now contains <strong>Fehling's solution</strong>.
                    Let's add it to the four test tubes to determine whether the
                    unknown organic liquids contain <strong>aldehyde functional groups (–CHO)</strong>.
                </>
            }
          top="25%"
          left="45%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}
      {lessonStep === 16 && (
        <Explanations
            text={
                <>
                    All four test tubes now contain <strong>Fehling's solution</strong>.
                    Let's place them in a <strong>hot water bath</strong> to encourage
                    the reaction and observe whether a <strong>brick-red precipitate</strong>
                    forms or the solution remains blue.
                </>
            }
          top="25%"
          left="15%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}

      {lessonStep === 17 && (
        <Explanations
            text={
                <>
                    The <strong>water bath</strong> has now been heated to <strong>60°C</strong>.
                    Let's place all four test tubes into the warm water bath to encourage
                    the reaction and observe whether a <strong>brick-red precipitate</strong> forms.
                </>
            }
          top="25%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}

      {lessonStep === 18 && (
        <Explanations
        text={
        <>
            <strong>Observe</strong>
        </>
        }
                top="25%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}

      {lessonStep === 19 && (
        <Explanations
            text={
                <>
                    The formation of a <strong>brick-red precipitate</strong> indicates a
                    positive Fehling's test. During the reaction, the aldehyde is oxidised
                    to a <strong>carboxylate ion</strong>, while the blue copper(II) ions
                    are reduced to <strong>copper(I) oxide (Cu₂O)</strong>.
                    The precipitate settles at the bottom of the test tube, while
                    samples that give a <strong>negative result</strong> remain blue.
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

export default AllExplanationLesson19