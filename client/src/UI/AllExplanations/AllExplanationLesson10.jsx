import { useContext, useEffect } from "react"
import Explanations from "../../Experience/Interactions/Explanations/Explanations"
import { MainGuidelineContext } from "../../Contexts/MainGuidelineContext/MainGuidelineContext"

const AllExplanationLesson10 = ()=>{

    const {lessonStep,setIsExplanationOpen,isExplanationOpen} = useContext(MainGuidelineContext);

    useEffect(() => {
  const explanationSteps = [4,6,20,21,24,40,44,48,53,63,74,81,95,99,102,104,109,111,116,118]

  setIsExplanationOpen(
    explanationSteps.includes(lessonStep)
  )

}, [lessonStep, setIsExplanationOpen])

    if(!isExplanationOpen)return
  return (
    <>

      {/* =============================================
          PREPARE WATER BATH
      ============================================= */}

      {lessonStep === 4 && (
        <Explanations
            text={
            <>
                A <strong>water bath</strong> is prepared using a glass
                beaker filled with water to warm the reactant solutions
                evenly and maintain a constant temperature.
            </>
            }
          top="25%"
          left="25%"
          height="180px"
          width="380px"
          compactLeft={"40%"}
        />
      )}

      {lessonStep === 6 && (
        <Explanations
          text={
            <>
              We will use the Kettle to pour <strong>Warm water</strong> allowing us to heat the solutions
              without using a <strong>direct flame</strong>.
            </>
          }
          top="25%"
          left="10%"
          height="190px"
          width="380px"
        />
      )}


      {/* =============================================
          LABEL TEST TUBES
      ============================================= */}

      {lessonStep === 20 && (
        <Explanations
            text={
            <>
                A <strong>measuring cylinder</strong> is used to measure
                the required volume of liquid, ensuring that equal
                amounts are used for a fair comparison.
            </>
            }
          top="25%"
          left="45%"
          height="220px"
          width="380px"
          compactLeft={"20%"}
        />
      )}


      {/* =============================================
          ADD ETHANOL
      ============================================= */}

        {lessonStep === 21 && (
        <Explanations
            text={
            <>
                <strong>Ethanol</strong> is added as a solvent
                to help the chemicals we will add later mix
                evenly during the reaction.
            </>
            }
            top="25%"
            left="50%"
            height="220px"
            width="380px"
        />
        )}

        {lessonStep === 24 && (
        <Explanations
            text={
            <>
                <strong>Ethanol</strong> is added as a solvent
                to help the chemicals we will add later mix
                evenly during the reaction.
            </>
            }
            top="25%"
            left="50%"
            height="220px"
            width="380px"
        />
        )}

      {/* =============================================
          ADD HALOGENOALKANES
      ============================================= */}

      {lessonStep === 40 && (
        <Explanations
          text={
            <>
             All three labelled test tubes now contain 5cm3 of <strong>Ethanol</strong>
            </>
          }
          top="25%"
          left="25%"
          height="230px"
          width="380px"
        />
      )}

      {lessonStep === 44 && (
        <Explanations
          text={
            <>
              Squeezing the <strong>filler </strong> 
              forces air out of the pipette.
            </>
          }
          top="25%"
          left="48%"
          height="180px"
          width="380px"
        />
      )}

      {lessonStep === 48 && (
        <Explanations
          text={
            <>
            By gently releasing the <strong>pipette filler</strong>,
            we drew the iodobutane into the pipette.
            </>
          }
          top="25%"
          left="48%"
          height="180px"
          width="380px"
          compactLeft={"30%"}
        />
      )}

      {lessonStep === 53 && (
        <Explanations
        text={
                <>
                    <strong>Iodobutane</strong> has now been added to its
                    labelled test tube containing ethanol. Ethanol helps
                    the iodobutane mix with the aqueous silver nitrate
                    solution when it is added later.
                </>
                }
          top="25%"
          left="25%"
          height="220px"
          width="380px"
        />
      )}


    {lessonStep === 63 && (
    <Explanations
        text={
        <>
            <strong>Bromobutane</strong> has been added to its labelled
            test tube. Ethanol helps it mix with the aqueous
            silver nitrate solution later.
        </>
        }
        top="25%"
        left="25%"
        height="220px"
        width="380px"
    />
    )}

      {/* =============================================
          PLACE BUNGS
      ============================================= */}

      {lessonStep === 74 && (
        <Explanations
          text={
        <>
            <strong>Chlorobutane</strong> has been added to its labelled
            test tube. Ethanol helps it mix with the aqueous
            silver nitrate solution later.
        </>
          }
          top="25%"
          left="28%"
          height="190px"
          width="380px"
        />
      )}


      {/* =============================================
          PLACE TEST TUBES IN WATER BATH
      ============================================= */}

      {lessonStep === 79 && (
        <Explanations
          text={
            <>
              Placing the test tubes in the same
              <strong> water bath</strong> helps maintain
              the same temperature for all samples.
            </>
          }
          top="25%"
          left="30%"
          height="220px"
          width="380px"
        />
      )}


      {/* =============================================
          PREPARE SILVER NITRATE
      ============================================= */}

      {lessonStep === 81 && (
        <Explanations
          text={
                <>
                    <strong>Silver nitrate</strong> is used to detect
                    released halide ions by forming a precipitate,
                    allowing us to compare the rates of hydrolysis.
                </>
                }
                        top="25%"
          left="50%"
          height="220px"
          width="380px"
          compactLeft="20%"
        />
      )}


      {/* =============================================
          WARM REACTANT SOLUTIONS
      ============================================= */}

      {lessonStep === 95 && (
        <Explanations
          text={
            <>
              Three test tubes now contains 5cm3 of <strong>Silver Nitrate
          </strong>
            </>
          }
          top="25%"
          left="30%"
          height="220px"
          width="380px"
        />
      )}

      {lessonStep === 99 && (
        <Explanations
            text={
            <>
                All six <strong>test tubes</strong> have now been warmed
                to the same temperature, ensuring a fair comparison
                of reaction rates.
            </>
            }
          top="25%"
          left="30%"
          height="220px"
          width="380px"
          compactLeft="8%"
        />
      )}


      {/* =============================================
          IODOBUTANE REACTION
      ============================================= */}

      {lessonStep === 102 && (
        <Explanations

            text={
            <>
                We will now add <strong>silver nitrate solution</strong> to
                the iodobutane test tube and observe how long it takes
                for a precipitate to appear.
            </>
            }
          top="25%"
          left="10%"
          height="210px"
          width="380px"
        />
      )}

      {/* {lessonStep === 103 && (
        <Explanations
            text={
            <>
                Observe the solution until a <strong>yellow precipitate</strong>
                of silver iodide (AgI) appears. This is expected to take
                around 40–50 seconds in this simulation.
            </>
            }
          top="55%"
          left="30%"
          height="210px"
          width="380px"
        />
      )} */}

      {lessonStep === 104 && (
        <Explanations
            text={
            <>
                After 51 seconds, the solution became cloudy and pale
                yellow due to the formation of a <strong>silver iodide
                (AgI) precipitate</strong>.
            </>
            }
          top="55%"
          left="30%"
          height="210px"
          width="380px"
        />
      )}
      {/* =============================================
          BROMOBUTANE REACTION
      ============================================= */}

      {lessonStep === 109 && (
        <Explanations
            text={
            <>
                We will now add <strong>silver nitrate solution</strong> to
                the Bromobutane test tube and observe how long it takes
                for a precipitate to appear.
            </>
            }
          text02={
            <>
              During hydrolysis, bromobutane releases
              <strong> bromide ions</strong>, which react
              with silver ions.
            </>
          }
          top="25%"
          left="10%"
          height="210px"
          width="380px"
        />
      )}

      {/* {lessonStep === 110 && (
        <Explanations
            text={
            <>
                Observe the solution until a <strong>cream precipitate</strong>
                of silver bromide (AgBr) appears. This is expected to take
                around 1.2 minutes in this simulation.
            </>
            }
          top="60%"
          left="30%"
          height="230px"
          width="380px"
        />
      )} */}


      {lessonStep === 111 && (
        <Explanations
            text={
            <>
                After <strong>1 minute and 21 seconds (85s)</strong>, the solution became 
                <strong> cloudy and cream-coloured</strong> due to the formation of a
                <strong> silver bromide (AgBr) precipitate</strong>.
            </>
            }
          top="60%"
          left="30%"
          height="230px"
          width="380px"
          compactTop="40%"
          compactLeft="40%"

        />
      )}


      {/* =============================================
          CHLOROBUTANE REACTION
      ============================================= */}

      {lessonStep === 116 && (
        <Explanations
          text={
            <>
                We will now add <strong>silver nitrate solution</strong> to
                the Chlorobutane test tube and observe how long it takes
                for a precipitate to appear.
            </>
          }
          text02={
            <>
              During hydrolysis, chlorobutane releases
              <strong> chloride ions</strong>, which react
              with silver ions.
            </>
          }
          top="30%"
          left="10%"
          height="210px"
          width="380px"
        />
      )}

      {lessonStep === 118 && (
        <Explanations
          text={
            <>
              After 9 minutes and 2 seconds (594s), the solution became cloudy
              and white due to the formation of a
              <strong> silver chloride (AgCl) precipitate</strong>.
            </>
          }
          top="35%"
          left="30%"
          height="210px"
          width="380px"
        />
      )}


      {/* =============================================
          FINAL CONCLUSION
      ============================================= */}

      {/* {lessonStep === 120 && (
        <Explanations
          text={
            <>
              Iodobutane hydrolyses the fastest because
              the <strong>carbon–iodine bond</strong> is
              the weakest of the three carbon–halogen bonds.
            </>
          }
          top="25%"
          left="30%"
          height="240px"
          width="380px"
        />
      )} */}

    </>
  )
}

export default AllExplanationLesson10