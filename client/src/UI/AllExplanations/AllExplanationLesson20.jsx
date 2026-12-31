import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson20 = ()=>{

    const {lessonStep,setIsExplanationOpen,isExplanationOpen} = useContext(MainGuidelineContext);

    useEffect(() => {
  const explanationSteps = [9.5,15,16,20,34,45]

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
                    The <strong>pipette</strong> now contains <strong>ethanolic sodium hydroxide</strong>.
                    Let's add it to the three test tubes to promote the 
                    <strong> hydrolysis of halogenoalkanes</strong> and release 
                    <strong> halide ions</strong> into the reaction mixtures.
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
                    All three test tubes now contain <strong>ethanolic sodium hydroxide</strong>.

                </>
            }
          top="25%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}

      {lessonStep === 16 && (
        <Explanations
            text={
                <>
                    The <strong>water bath</strong> has now been heated to <strong>60°C</strong>.
                    Let's place all three test tubes into the warm water bath to promote 
                    <strong> hydrolysis</strong> and release <strong>halide ions </strong> 
                    from any halogenoalkanes present.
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
                    The reaction mixtures have now been <strong>heated</strong> to promote hydrolysis.
                    Let's allow the test tubes to <strong>cool for a while</strong> before adding
                    <strong> dilute nitric acid</strong> to reduce the risk of splashing
                    and ensure safe handling.
                </>
            }
                            top="25%"
          left="40%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}
      {lessonStep === 34 && (
        <Explanations
            text={
                <>
                    All three test tubes now contain <strong>dilute nitric acid</strong>,
                    which neutralises excess sodium hydroxide and prevents hydroxide ions
                    from interfering with the <strong>silver nitrate test</strong>.
                    Let's now add silver nitrate solution to test for the presence of
                    <strong> halide ions</strong>.
                </>
            }
            top="35%"
          left="15%"
          height="180px"
          width="380px"
          compactLeft={"5%"}
          compactTop={"5%"}
        />
      )}

      {lessonStep === 45 && (
        <Explanations
            text={
                <>
                    The first two test tubes remain <strong>colourless with no precipitate</strong>,
                    while the third test tube forms a <strong>cream precipitate</strong>.
                    This occurs because bromide ions react with silver ions to form
                    insoluble <strong>silver bromide (AgBr)</strong>, indicating the
                    presence of a bromoalkane in the third sample.
                </>
            }
            top="35%"
          left="2%"
          height="180px"
          width="380px"
          compactLeft={"5%"}
          compactTop={"5%"}

        />
      )}


    </>



  )
}

export default AllExplanationLesson20