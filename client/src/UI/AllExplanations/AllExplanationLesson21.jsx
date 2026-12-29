import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson21 = ()=>{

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
                The <strong>pipette</strong> now contains <strong>dilute nitric acid</strong>.
                Let's add it to the three test tubes to remove any 
                <strong> carbonate ions</strong> that could interfere with the 
                <strong> silver nitrate test</strong>.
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
                    <strong>Dilute nitric acid</strong> has now been added to all three test tubes.
                    Notice the <strong>gas bubbles</strong> rose in the third test tube,which is caused by 
                    carbonate ions reacting with the acid to release 
                    <strong> carbon dioxide gas (CO₂)</strong>.
                    This removes carbonate ions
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
                    The <strong>pipette</strong> now contains <strong>silver nitrate solution</strong>.
                    Let's add it to the three test tubes to test for the presence of 
                    <strong> halide ions</strong>, which react with silver ions to form 
                    <strong> characteristic precipitates</strong>.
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
                    <strong>Silver nitrate solution</strong> was added to all three test tubes.
                    A <strong>cream precipitate</strong> formed in the first test tube
                    because silver ions reacted with bromide ions to produce
                    <strong> silver bromide (AgBr)</strong>.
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

      {lessonStep === 32 && (
        <Explanations
            text={
                <>
                    The <strong>pipette</strong> now contains <strong>dilute ammonia solution</strong>.
                    Let's add it to the first test tube to determine whether the
                    <strong> cream precipitate dissolves</strong> and help confirm
                    the identity of the <strong>halide ions</strong> present.
                </>
            }
            top="25%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"30%"}
        />
      )}

      {lessonStep === 34 && (
        <Explanations
            text={
                <>
                    <strong>Dilute ammonia solution</strong> was added to the first test tube.
                    The <strong>cream precipitate remained largely undissolved</strong> because
                    silver bromide does not dissolve appreciably in dilute ammonia.
                    This observation supports the presence of <strong>bromide ions (Br⁻)</strong>.
                </>
            }
            top="15%"
          left="35%"
          height="180px"
          width="380px"
          compactLeft={"10%"}
        />
      )}


      {lessonStep === 38 && (
        <Explanations
            text={
                <>
                    The <strong>pipette</strong> now contains <strong>concentrated ammonia solution</strong>.
                    Let's add it to the first test tube to determine whether the
                    <strong> cream precipitate dissolves</strong> and confirm the
                    presence of <strong>bromide ions (Br⁻)</strong>.
                </>
            }
            top="35%"
          left="45%"
          height="180px"
          width="380px"
          compactLeft={"30%"}
          compactTop={"15%"}
        />
      )}
      {lessonStep === 40 && (
        <Explanations
            text={
                <>
                    <strong>Concentrated ammonia solution</strong> was added to the first test tube.
                    The <strong>cream precipitate dissolved</strong>, forming a clear and colourless
                    solution because silver bromide reacted with ammonia to form a
                    <strong> soluble silver-ammonia complex</strong>.
                    This confirmed the presence of <strong>bromide ions (Br⁻)</strong>.
                </>
            }
          top="35%"
          left="65%"
          height="180px"
          width="380px"
          compactLeft={"60%"}
          compactTop={"10%"}
        />
      )}

    </>



  )
}

export default AllExplanationLesson21