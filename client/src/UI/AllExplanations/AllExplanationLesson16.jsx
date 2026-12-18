import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson16 = ()=>{

    const {lessonStep,setIsExplanationOpen,isExplanationOpen} = useContext(MainGuidelineContext);

 

        useEffect(() => {
  const explanationSteps = [7,8,14,15,21,22,26,29,33,35,38,41,44,47,50]

  setIsExplanationOpen(
    explanationSteps.includes(lessonStep)
  )
}, [lessonStep, setIsExplanationOpen])    

    if(!isExplanationOpen)return
    return(
        <>

           {lessonStep==7 && <Explanations
            text={
                <>
                  The <strong>Pipette</strong> now contains <strong>1-bromobutane </strong>solution
                </>
            }
            top="30%"
            left="46%"
            height="190px"
            width="300px"
            compactLeft={"30%"}
            />}



           {lessonStep==8 && <Explanations
            text={
                <>
                This test tube already contains <strong>5 cm³ of ethanol</strong>.                </>
            }
            top="30%"
            left="30%"
            height="190px"
            width="330px"
            />}


           {lessonStep==14 && <Explanations
            text={
                <>
                  The <strong>Pipette</strong> now contains <strong>2-bromobutane </strong>solution
                                </>
            }
            top="30%"
            left="46%"
            height="190px"
            width="300px"
            compactLeft={"30%"}

            />}


           {lessonStep==15 && <Explanations
            text={
                <>
                This test tube already contains <strong>5 cm³ of ethanol</strong>.              
                </>
                }
            top="30%"
            left="25%"
            height="230px"
            width="420px"
            compactLeft={"40%"}

            />}

           {lessonStep==21 && <Explanations
            text={
                <>
                  The <strong>Pipette</strong> now contains <strong>2-Bromo-2-methylpropane </strong>solution
                                </>
            }
            top="30%"
            left="46%"
            height="190px"
            width="300px"
            compactLeft={"30%"}
            />}

           {lessonStep==22 && <Explanations
            text={
                <>
                This test tube also already contains <strong>5 cm³ of ethanol</strong>.                </>
            }
            top="30%"
            left="25%"
            height="230px"
            width="420px"
            compactLeft={"40%"}
            />}



           {lessonStep==26 && <Explanations
                text={
                <>
                    All three test tubes now contain <strong>5 cm³ of ethanol</strong> and <strong>four drops of their respective bromoalkanes</strong>, ready for the hydrolysis reactions.
                </>
                }
            top="20%"
            left="25%"
            height="220px"
            width="420px"
            compactTop={"10%"}
            compactLeft={"8%"}
            compactWidth={"350px"}
            compactHeight={"270px"}
            />}



           {lessonStep==29 && <Explanations
                text={
                <>
                    We added <strong>rubber bungs</strong> to all three test tubes to <strong>reduce evaporation</strong> during heating.
                </>
                }
            top="55%"
            left="15%"
            height="220px"
            width="420px"
            compactTop={"20%"}
            />}

           {lessonStep==33 && <Explanations
            text={
            <>
                All six test tubes have now been heated to the <strong>same temperature</strong> to ensure a <strong>fair comparison of reaction rates</strong>.
            </>
            }
            top="20%"
            left="40%"
            height="220px"
            width="420px"
            compactLeft={"10%"}
            />}
           {lessonStep==35 && <Explanations
                text={
                <>
                    Let's add <strong>silver nitrate</strong> because it makes the solution turn <strong>cloudy</strong> as the reaction takes place, allowing us to measure how fast it reacts.
                </>
                }
            top="40%"
            left="40%"
            height="220px"
            width="420px"
            compactLeft={"25%"}
            />}

           {lessonStep==38 && <Explanations
                text={
                <>
                    The <strong>water in the silver nitrate solution</strong> reacted with 1-bromobutane, releasing <strong>bromide ions</strong>. These ions reacted with silver ions to form a <strong>cream precipitate</strong>, making the solution cloudy after <strong>45 seconds</strong>.
                </>
                }
            top="40%"
            left="40%"
            height="220px"
            width="420px"
            compactLeft={"35%"}
            compactTop={"20%"}
            />}

           {lessonStep==41 && <Explanations
                text={
                <>
                    Now, let's pour the <strong>silver nitrate solution</strong> into the <strong>2-bromobutane test tube</strong> and observe how quickly the solution becomes cloudy.
                </>
                }
            top="40%"
            left="40%"
            height="220px"
            width="420px"
            compactLeft={"25%"}
            />}
           {lessonStep==44 && <Explanations
                text={
                <>
                    The <strong>water in the silver nitrate solution</strong> reacted with 2-bromobutane, releasing <strong>bromide ions</strong>. These ions reacted with silver ions to form a <strong>cream precipitate</strong>, making the solution cloudy after <strong>30 seconds</strong>. This reaction was faster than the 1-bromobutane reaction.
                </>
                }
            top="40%"
            left="40%"
            height="220px"
            width="420px"
            compactLeft={"35%"}
            compactTop={"20%"}
            />}

           {lessonStep==47 && <Explanations
                text={
                <>
                    Now, let's pour the <strong>silver nitrate solution</strong> into the <strong>2-bromo-2-methylpropane test tube</strong> and observe whether it reacts faster than the previous two bromoalkanes.
                </>
                }
            top="40%"
            left="40%"
            height="220px"
            width="420px"
            compactLeft={"25%"}
            />}

           {lessonStep==50 && <Explanations
                text={
                <>
                    The <strong>water in the silver nitrate solution</strong> reacted with 2-bromo-2-methylpropane, releasing <strong>bromide ions</strong>. These ions reacted with silver ions to form a <strong>cream precipitate</strong>, making the solution cloudy after just <strong>10 seconds</strong>. This was the fastest reaction of all three bromoalkanes.
                </>
                }
            top="40%"
            left="40%"
            height="220px"
            width="420px"
            compactLeft={"35%"}
            compactTop={"20%"}
            />}


        </>
    )                
}

export default AllExplanationLesson16
