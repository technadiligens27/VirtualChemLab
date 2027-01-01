import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson24 = ()=>{

    const {lessonStep,setIsExplanationOpen,isExplanationOpen} = useContext(MainGuidelineContext);

    useEffect(() => {
  const explanationSteps = [9.5,14,15,20,27,28]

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
                  The <strong>pipette</strong> now contains <strong>chlorine water</strong>.
                  Let's add it to the three test tubes to observe any
                  <strong> halogen displacement reactions</strong> and identify the
                  <strong> halide ions</strong> present in the unknown samples.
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
                  <strong>Chlorine water</strong> has been added to all three test tubes.
                  The <strong>orange colour</strong> in the first test tube was caused by
                  chlorine displacing bromide ions to produce <strong>bromine (Br₂)</strong>.
                  The slight <strong>effervescence</strong> in the third test tube was caused by
                  carbonate ions reacting with the acidic chlorine water to release
                  <strong> carbon dioxide (CO₂)</strong>.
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
                  The <strong>pipette</strong> now contains <strong>cyclohexane</strong>.
                  Let's add it to the three test tubes to form a separate
                  <strong> organic layer</strong>, which helps make the colours of
                  the displaced halogens more clearly visible.
              </>
          }
          top="25%"
          left="40%"
          height="180px"
          width="380px"
          compactLeft={"30%"}
        />
      )}

      {lessonStep === 27 && (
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



      {lessonStep === 28 && (
        <Explanations
text={
    <>
        Two distinct <strong>liquid layers</strong> are visible in all three test tubes.
        The upper layer in the first test tube is <strong>orange</strong> because
        bromine dissolves in cyclohexane. The second and third test tubes
        show no orange colour, indicating that no bromine was produced.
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

export default AllExplanationLesson24