import { useContext, useEffect } from "react";
import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext";
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox";
import LessonGuide from "../../LessonGuide/LessonGuide";
import LessonDetails from "../../LessonDetails/LessonDetails";
import HessGuidelines from "../../HessGuidelines/HessGuidelines";
import HessLessonIntroduction from "../../HessLessonIntroduction/HessLessonIntroduction";
import HessReactionOneResults from "../../HessReactionOneResults/HessReactionOneResults";
import HessStartingTemperature from "../../HessStartingTemperature/HessStartingTemperature";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview";
import HessLiveDataPanel from "../../HessLiveDataPanel/HessLiveDataPanel";
import { enthalpyReactionData } from "../../Data/enthalpyReactionData/enthalpyReactionData"
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext";
import QuestionCard from "../../QuestionCard/QuestionCard";
import {resetModel} from "../../../Experience/resetModels/resetModels"
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines";
import ExothermicReactionSummary from "../../Summary/ExothermicReactionSummary/ExothermicReactionSummary";
import { useResetLesson } from "../../ResetLessonButton/ResetLessonButton";
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar";

const EnthalpyHessLaw = () =>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,
    showEnthalyResultOne,setShowEnthalyResultOne,showEnthalyResultTwo,isTouchDevice,pouringModeHand,
  showQuestionCardNo,setShowQuestionCardNo,setShowFeedBackForm,setMobilePouringModeHand} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSelectedLesson,setShowApparatus,showApparatus, setIsExplanationOpen
    
  } = useContext(MainGuidelineContext);

// const {
//   normalBeakerRef,
//   conicalBeakerRef,
//   roundBeakerRef,
//   graduatedBeakerRef,

//   spoonRef,
//   saltRef,

//   redLitmusRef,
//   blueLitmusRef,

//   testube01Ref,
//   testube02Ref,
//   testube03Ref,

//   filterPaperRef,
//   filterFoldedPaperRef,

//   funnelRef,

//   mainDropperRef,

//   digitalBalanceRef,

//   mainPolystereneRef,

//   mainBuiretteRef,

//   mainThermometerRef,
//   nichromeWireRef,
//   heatingMantleRef,
//   heatingMatRef,
//   kettleRef,
//   seperatingFunnelRef
// } = useContext(ModelContext)

  const Enthalpy = [
  {
    step1:
      "In this experiment, potassium carbonate reacts with hydrochloric acid inside a polystyrene cup. The temperature change is measured and later used in Hess’s Law calculations.",

    step2:
      "Click the <strong>normal beaker</strong> and select the Left Hand option to pick it up.",

    step3:
      "Click the <strong>Polystyrene Cup</strong> and select the Right Hand option to pick it up.", 

    step4:
      "Click the polystyrene cup and select Place in Beaker.",

    step5:
      "Click the normal beaker and select Keep Back on Table.",

    step6:
      "Click the test tube and select the Left Hand option.",

    step7:
      "Click the spatula and select the Right Hand option.",

    step8:
      "Click the potassium carbonate container and select Take Potassium Carbonate.",

    step9:
      "Click the spatula and select Pour into Test Tube.",

    step10:
      "Scroll down to rotate the spatula and transfer the potassium carbonate into the test tube.",

    step11:
      "Click the spatula and disable Pour Mode.",

    step12:
      "Click the digital balance and select Place Balance.",

    step13:
      "Click the spatula and select Keep Back on Table.",

    step14:
      "Click the test tube and select Weigh Test Tube.",

    step15:
      "Click the test tube again and select Keep on Table.",

    step16:
      "Click the burette and select the Left Hand option.",

    step17:
      "Click the burette and select Add Liquid.",

    step18:
      "Add 30 cm³ of hydrochloric acid to the burette.",

    step19:
      "Click the normal beaker and select the Right Hand option.",

     

    step20:
      "Click the digital balance and select Remove Balance.",

    step21:
      "Click the burette and select Clamp Burette.",

    step22:
      "Click the burette clamp and select the required clamp option.",

    step23:
      "Click the burette clamp and select Place in Centre.",

    step24:
      "Click the normal beaker and select Place Beaker.",

    step25:
      "Scroll down to pour hydrochloric acid from the burette into the polystyrene cup.",

    step26:
      "Click the normal beaker and select Remove Beaker.",

    step26_5:
      "Click the normal beaker and select Cover Cup.",   

    step27:
      "Click the burette clamp and select Remove from Centre.",

    step28:
      "Click the thermometer and select the Right Hand option.",

    step29:
      "Click the thermometer again and select Place Thermometer.",

    step30:
      "Click the test tube and select the Right Hand option.",

    step31:
      "Click the normal beaker and select Stir.",

    step32:
      "Press P to enter Pouring Mode.",

    step33:
      "Scroll down to stir the mixture and gradually pour the potassium carbonate from the test tube.",

    step34:
      "Press P again to exit Pouring Mode.",

    step35:
      "Click the normal beaker and select Unstir to remove the stirring tool.",

    step36:
      "Place the digital balance again to reweigh the emptied test tube.",

    step37:
      "Click the test tube and select Weigh Test Tube.",

    step38:
      "Click the normal beaker and select Remove Thermometer.",

    step39:
      "Click the thermometer and select Reset Thermometer.",

    step40:
      "Click the normal beaker and select Dispose Cup.",

    step41:
      "Click the thermometer and select Keep Back on Table.",

    step42:
      "Reaction 1 is complete. Review the recorded results before continuing.",

    step43:
      "43",  
  },
]

 const resetLesson = useResetLesson()   

//-----------------------

  const guidelineData = [
    {
      id: 1,

      title: "Let's Prepare the Polystyrene Cup",

      description:
        "Place the polystyrene cup inside the normal beaker. The beaker supports the lightweight cup and helps keep it stable while the temperature change is measured.",

      implementationSteps: [
        "Pick up the normal beaker.",
        "Pick up the polystyrene cup with the other hand.",
        "Place the polystyrene cup inside the normal beaker.",
        "Make sure the cup is positioned upright in the centre.",
        "Keep the top of the polystyrene cup open for adding the reactants.",
      ],

      image: "./polystyreneCupInBeaker.webp",

      onButtonContinue: () => {
        setHessGuidelineNumber(false)
        setLessonStep(3)
        setShowNormalBeakerArrow(true)
      },
    },

    {
      id: 2,

      title: "Prepare the Potassium Carbonate",

      description:
        "Fill the burette with hydrochloric acid, secure it vertically in the clamp, and position the normal beaker containing the polystyrene cup beneath the burette. The hydrochloric acid can then be delivered accurately into the polystyrene cup.",

      implementationSteps: [
        "Pick up an empty test tube.",
        "Pick up the spatula with the other hand.",
        "Use the spatula to collect potassium carbonate.",
        "Carefully transfer the potassium carbonate from the spatula into the test tube.",
      ],

      image: "./TestubePottasiumAdd.webp",

      onButtonContinue: () => {
        setHessGuidelineNumber(false)
      },
    },

    {
      id: 3,

      title: "Measure the Temperature",

      description:
        "Place the thermometer in the hydrochloric acid and wait for the reading to become stable.",

      implementationSteps: [
        "Keep the thermometer inside the cup.",
        "Make sure the thermometer bulb is fully immersed in the liquid.",
        "Do not allow the thermometer to touch the bottom or sides of the cup.",
        "Wait until the temperature reading becomes stable.",
        "Record the initial temperature of the hydrochloric acid.",
      ],

      image: "./beakerWithThermometer.webp",

      onButtonContinue: () => {
        setHessGuidelineNumber(false)
      },
    },

    {
      id: 4,

      title: "Weigh Test Tube and Potassium Carbonate",

      description:
        "Measure and record the combined mass of the test tube and potassium carbonate. This measurement will later be used to determine the exact mass of potassium carbonate added to the hydrochloric acid.",

      implementationSteps: [
        "Close the test tube securely with its cap.",
        "Place the test tube on the centre of the balance.",
        "Wait until the balance reading becomes stable.",
        "Record the combined mass of the test tube and potassium carbonate.",
      ],

      image: "./weighTestube.webp",

      onButtonContinue: () => {
        setHessGuidelineNumber(false)
      },
    },

    {
  id: 5,

  title: "Add HCL Acid to the Polystyrene Cup",

  description:
    "Fill the burette with hydrochloric acid, secure it vertically in the clamp, and place the polystyrene cup beneath it so the acid can be delivered accurately.",
  implementationSteps: [
    "Add hydrochloric acid to the burette.",
    "Secure the burette vertically in the burette clamp.",
    "Place the normal beaker beneath the burette tip.",
    "Open the burette tap gradually.",
    "Close the burette tap when the required volume has been delivered.",
  ],

  image: "./BuretteHCLPour.webp",

  onButtonContinue: () => {
    setHessGuidelineNumber(false)
  },
},
{
  id: 6,

  title: "Add Potassium Carbonate and Measure the Temperature Change",

  description:
    "Add the potassium carbonate to the hydrochloric acid while stirring continuously. Observe the thermometer and record the highest stable temperature reached during the reaction.",

  implementationSteps: [
    "Position the test tube above the polystyrene cup.",
    "Add the potassium carbonate gradually to the hydrochloric acid.",
    "Stir the mixture continuously while adding the potassium carbonate.",
    "Wait until the temperature reaches its highest value ",
  ],

  image: "./addPotassiumCarbonateAndStir.webp",

  onButtonContinue: () => {
    setHessGuidelineNumber(false)
  },
},
  ]

  // useEffect(()=>{
  //   if(mainDropperRef.current){
  //     mainDropperRef.current.visible = false
  //   }

  //   if(nichromeWireRef.current){
  //     nichromeWireRef.current.visible = false
  //   }

  //   if(heatingMatRef.current){
  //     heatingMatRef.current.visible = false
  //   }
  //   if(heatingMantleRef.current){
  //     heatingMantleRef.current.visible = false
  //   }

  //   if(kettleRef.current){
  //     kettleRef.current.visible = false
  //   }

  //   if(seperatingFunnelRef.current){
  //     seperatingFunnelRef.current.visible = false
  //   }

  // },[])

  useEffect(()=>{
    setIsExplanationOpen(
                false
              )
  },[])

    return(
        <>

        {/* {lessonStep===1 && 
            <LessonGuide
               title={"Lesson Overview"} 
               icon={'./CopperSulphateTest.webp'}
               text={CopperSulfatePrecipitate[0].step1} 
               onButton1={() => setLessonStep(2)}/>
        } */}



        {/* {
          lessonStep===1 &&
          <LessonDetails
            lessonData={lessonDetailsData[0]}
            onContinue={() => setLessonStep(2)}
          />
        } */}
{/* 
        {
          lessonStep===1 && <HessLessonIntroduction
            onStartLesson={() => {
              setLessonStep(2)
  }}
/>
        } */}


        <ExperimentTaskSidebar
          title="Exothermic Reaction"

          tasks={[
            {
              id: 1,
              text: "Prepare the polystyrene cup",
              selectedLesson: 8,
              startStep: 2,
              completedStep: 8,
            },
            {
              id: 2,
              text: "Prepare the potassium carbonate",
              selectedLesson: 8,
              startStep: 8,
              completedStep: 14,
            },
            {
              id: 3,
              text: "Weigh the test tube and potassium carbonate",
              selectedLesson: 8,
              startStep: 14,
              completedStep: 18,
            },
            {
              id: 4,
              text: "Add hydrochloric acid to the polystyrene cup",
              selectedLesson: 8,
              startStep: 18,
              completedStep: 33,
            },
            {
              id: 5,
              text: "Add potassium carbonate and measure the temperature change",
              selectedLesson: 8,
              startStep: 33,
              completedStep: 39,
            },
            {
              id: 6,
              text: "Reweigh the test tube",
              selectedLesson: 8,
              startStep: 39,
              completedStep: 40,
            },
            {
              id: 7,
              text: "Clean up the apparatus",
              selectedLesson: 8,
              startStep: 40,
              completedStep: 44,
            },
          ]}
        />


        {
         lessonStep===1 && !showApparatus && <EnthalpyLessonOverview
          reactionData={enthalpyReactionData[0]}
          onStartLesson={() => {
            setShowApparatus(true)
          }}
        />
        }

        {
          showApparatus &&  <ApparatusOverview
          title="Apparatus Overview"
          onContinue={()=>{setShowApparatus(false);setLessonStep(2)}}
          apparatusItems={[
            {
              id: "polystyrene-cup",

              name: "Polystyrene cup",

              modelName:
                "mainPolystyrene",

              imagePath:
                "./polysterene-cup.webp",

              description:
                "Used to reduce heat loss to the surroundings, allowing accurate measurement of temperature changes during exothermic reactions.",
            },

            {
              id: "glass-beaker",

              name: "Glass Beaker",

              modelName:
                "main-normal-beaker",

              imagePath:
                "./main-normal-beaker.webp",

              description:
              "Used to support the polystyrene cup, providing stability during the exothermic reaction.",
            },

          {
            id: "thermometer",

            name: "Thermometer",

            modelName:
              "mainThermometer",

            imagePath:
              "./thermometer.webp",

            description:
              "Used to measure temperature changes during exothermic reactions.",
          },

        {
          id: "burette",

          name: "Burette",

          modelName:
            "burette",

          imagePath:
            "./burette.webp",

          description:
            "Used to accurately measure and deliver controlled volumes of liquid during titration.",
        },

        {
          id: "burette-stand-clamp",

          name: "Burette Stand and Clamp",

          modelName:
            "burette-stand-clamp",

          imagePath:
            "./burette-stand-clamp.webp",

          description:
            "Used to hold the burette securely in a vertical position during titration.",
        },

        {
          id: "test-tube",

          name: "Test Tube",

          modelName:
            "test-tube",

          imagePath:
            "./testube-apparatus.webp",

          description:
            "Used to hold small amounts of chemicals during experiments.",
        },

        {
          id: "mass-balance",

          name: "Mass Balance",

          modelName:
            "mass-balance",

          imagePath:
            "./weighTestube.webp",

          description:
            "Used to accurately measure the mass of chemicals used in reactions.",
        },

        {
          id: "spatula",

          name: "Spatula",

          modelName:
            "spatula",

          imagePath:
            "./spatula.webp",

          description:
            "Used to transfer small amounts of solid chemicals or powders.",
        },
          ]}
          onSelectApparatus={(apparatus) => {
            console.log(
              "Selected apparatus:",
              apparatus.modelName
            )
          }}
        /> 
        }


    {/* {lessonStep !==44  &&  <HessLiveDataPanel
        reactionNumber={1}

        volumeOfSolution={
          lessonStep >= 28
            ? 30
            : null
        }

        solutionDensity={
          lessonStep >= 28
            ? 1
            : null
        }

        startingTemperature={
          lessonStep >= 32
            ? 22.0
            : null
        }

        currentTemperature={
          lessonStep >= 32
            ? lessonStep >= 36
              ? 31.5
              : 22.0
            : null
        }

        highestTemperature={
          lessonStep >= 36
            ? 31.5
            : null
        }

        massWithPowder={
          lessonStep >= 17
            ? 24.7
            : null
        }

        massAfterEmptying={
          lessonStep >= 40
            ? 21.70
            : null
        }

        selectedLesson={selectedLesson}
        lessonStep={lessonStep}
        autoDelay={3000}

        autoShowConditions={[
          {
            selectedLesson: selectedLesson,
            lessonStep: 17,
          },
          {
            selectedLesson: selectedLesson,
            lessonStep: 28,
          },
          {
            selectedLesson: selectedLesson,
            lessonStep: 32,
          },
          {
            selectedLesson: selectedLesson,
            lessonStep: 36,
          },
          {
            selectedLesson: selectedLesson,
            lessonStep: 40,
          },
        ]}
      />} */}


        {(lessonStep >= 2 && lessonStep <= 7 ) && ( <SulfamicGuidelines guidelineData={guidelineData[0]}/>)}
        
        {
          (lessonStep>=8 && lessonStep<=13)  && <SulfamicGuidelines guidelineData={guidelineData[1]}/>
        }

        {
          (lessonStep>=14 && lessonStep<=17)  && <SulfamicGuidelines guidelineData={guidelineData[3]}/>
        }

        {
          (lessonStep>=18 && lessonStep<=32)  && <SulfamicGuidelines guidelineData={guidelineData[4]}/>
        }

        {/* {
          (lessonStep>=31 &&  lessonStep<=31)  && <HessStartingTemperature />
        } */}

        {
          (lessonStep>=33 && lessonStep<=38)  && <SulfamicGuidelines guidelineData={guidelineData[5]}/>
        }

        {
          showEnthalyResultOne && <HessReactionOneResults 
          onQuestions={() => {
           setShowQuestionCardNo(8.1);setShowEnthalyResultOne(false)
          }}
          
          onButtonContinue={()=>{
            setShowEnthalyResultOne(false)
          }}
          
          />
        }

        {
          showEnthalyResultTwo && <HessReactionOneResults/>
        }

        {showQuestionCardNo === 8.1 &&  <QuestionCard
            questionSetTitle="Question Set 1 — After Reaction 1: Potassium carbonate"
            questionNumber={1}
            question="What happened to the temperature when potassium carbonate was added to hydrochloric acid?"
            answers={[
              {
                id: "A",
                text: "Increased",
              },
              {
                id: "B",
                text: "Decreased",
              },
              {
                id: "C",
                text: "Stayed constant",
              },
              {
                id: "D",
                text: "Increased then immediately became 0°C",
              },
            ]}

            correctAnswer="A"
            hintText="Choose the most appropriate answer."
            correctMessage="Correct! The temperature increased."
            incorrectMessage="Incorrect. The temperature increased during Reaction 1."
            submitButtonText="Submit Answer"
            continueButtonText="Continue"
            onContinue={() => {setShowQuestionCardNo(8.2)}}
            onExit={()=>{setShowQuestionCardNo(null);setLessonStep(44)}}
    />}

      {showQuestionCardNo === 8.2 && (
        <QuestionCard
          questionSetTitle="Question Set 1 — After Reaction 1: Potassium carbonate"
          questionNumber={2}
          question="What does this temperature change indicate?"
          answers={[
            {
              id: "A",
              text: "The reaction is endothermic",
            },
            {
              id: "B",
              text: "The reaction is exothermic",
            },
            {
              id: "C",
              text: "No reaction occurred",
            },
            {
              id: "D",
              text: "The reaction is reversible",
            },
          ]}
          correctAnswer="B"
          hintText="Think about what an increase in temperature means."
          correctMessage="Correct! The reaction is exothermic."
          incorrectMessage="Incorrect. A temperature increase indicates an exothermic reaction."
          submitButtonText="Submit Answer"
          continueButtonText="Continue"
          onContinue={() => {
            setShowQuestionCardNo(8.3)
          }}
            onExit={()=>{setShowQuestionCardNo(null);setLessonStep(44)}}
          
        />
      )}

      {showQuestionCardNo === 8.3 && (
        <QuestionCard
          questionSetTitle="Question Set 1 — After Reaction 1: Potassium carbonate"
          questionNumber={3}
          question="Why is the test tube weighed again after the potassium carbonate has been transferred?"
          answers={[
            {
              id: "A",
              text: "To find the temperature change",
            },
            {
              id: "B",
              text: "To determine the actual mass of potassium carbonate used",
            },
            {
              id: "C",
              text: "To find the volume of HCl",
            },
            {
              id: "D",
              text: "To measure the mass of carbon dioxide",
            },
          ]}
          correctAnswer="B"
          hintText="Think about why two mass readings are taken before and after transferring the solid."
          correctMessage="Correct! The two mass readings allow the actual mass of potassium carbonate used to be determined."
          incorrectMessage="Incorrect. Reweighing the test tube allows the actual mass of potassium carbonate transferred to be calculated."
          submitButtonText="Submit Answer"
          continueButtonText="Continue"
          onContinue={() => {
            setShowQuestionCardNo(null);setLessonStep(44)
          }}

            onExit={()=>{setShowQuestionCardNo(null);setLessonStep(44)}}


        />
      )}      

        {/* {lessonStep===2 && 
                <LessonGuide 
                title={"Lesson Overview"}    
                 icon={'./CopperSulphateTest.webp'}            
                text={Enthalpy[0].step2}
                onButton1={() =>{ setLessonStep(3);setShowNormalBeakerArrow(true)}}
        />}   */}
        {
          lessonStep === 3 && (
            <DialogBox
              text={
                <>
                  Click the <strong>Beaker</strong> and select the <strong>Left Hand</strong> option to pick it up.
                </>
              }
            />
          )
        }

        {
          lessonStep === 4 && (
            <DialogBox
              text={
                <>
                Click the <strong>Polystyrene Cup</strong> and select the <strong>Right Hand</strong> option to pick it up.
                 </>
              }
            />
          )
        }        

        {
          lessonStep === 6  && (
            <DialogBox
              text={
                <>
                Click the <strong>Polystyrene Cup</strong> and select <strong>Place in Beaker</strong> 
                </>
              }
            />
          )
        }     


        {
          lessonStep === 7  && (
            <DialogBox
              text={
                <>
                Click the <strong>Held Beaker </strong> and select <strong>Keep Back on Table</strong>
                </>
              }
            />
          )
        }  


        {
          lessonStep === 8  && (
            <DialogBox
              text={
                <>
                Click the <strong>Test Tube</strong> and select the <strong>Left Hand</strong> option

                </>
              }
            />
          )
        } 
        {
          lessonStep === 9  && (
            <DialogBox
              text={
                <>
                Click the <strong>Spatula</strong> and select the <strong>Right Hand</strong> option.
                </>
              }
            />
          )
        } 

        {
          lessonStep === 10  && (
            <DialogBox
              text={
                <>
                Click the <strong>potassium carbonate container</strong> and select <strong>Take Potassium Carbonate</strong>
                </>
              }
            />
          )
        } 
        {
          lessonStep === 11  && (
            <DialogBox
              text={
                <>
                Click the <strong>Spatula</strong> and select <strong>Pour into Test Tube</strong>
                </>
              }
            />
          )
        } 
  
        {
          lessonStep === 12 && !isTouchDevice  && (
            <DialogBox
              text={
                <>
                <strong>Scroll Down Continously</strong> to <strong>Pour</strong>
                </>
              }
            />
          )
        } 

        {
          lessonStep === 12 && isTouchDevice  && (
            <DialogBox
              text={
                <>
               Click  <strong>Pour </strong> to  Continously Pour From<strong>  Spoon</strong>
                </>
              }
            />
          )
        } 

 
        {
          lessonStep === 13  && (
            <DialogBox
              text={
                <>
                Click the <strong>Spatula</strong> and <strong>Disable Pour Mode</strong>
                </>
              }
            />
          )
        } 
        {
          lessonStep === 14  && (
            <DialogBox
              text={
                <>
                Click the <strong>Digital Balance</strong> and select <strong>Place Balance</strong>
                </>
              }
            />
          )
        } 

        {
          lessonStep === 15  && (
            <DialogBox
              text={
                <>
                Click the <strong>Spatula</strong> and select <strong>Keep Back on Table</strong>
                </>
              }
            />
          )
        } 
        {
          lessonStep === 16  && (
            <DialogBox
              text={
                <>
                Click the <strong>Test Tube</strong> and select <strong>Weigh Test Tube</strong>
                </>
              }
            />
          )
        }

        {
          lessonStep === 17  && (
            <DialogBox
              text={
                <>
                Click the <strong>Weighed Test Tube</strong> and select <strong>Keep Back on Table</strong>
                </>
              }
            />
          )
        }
        
        {
          lessonStep === 18  && (
            <DialogBox
              text={
                <>
                Click the <strong>Burette</strong> and select the <strong>Left Hand</strong> 
                </>
              }
            />
          )
        }

        {
          lessonStep === 19  && (
            <DialogBox
              text={
                <>
                Click the <strong>Burette</strong> and select the <strong>Add Liquid</strong> 
                </>
              }
            />
          )
        }

        {
          lessonStep === 20  && (
            <DialogBox
              text={
                <>
                Add <strong>30 cm³ of Hydrochloric acid</strong> to the Burette 
                </>
              }
            />
          )
        }


        {
          lessonStep === 21  && (
            <DialogBox
              text={
                <>
                Click the <strong>Beaker</strong> and select the <strong>Right Hand</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 22  && (
            <DialogBox
              text={
                <>
                Click the <strong>Digital Balance</strong> and select <strong>Remove Balance</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 23  && (
            <DialogBox
              text={
                <>
                Click the <strong>Burette</strong> and select <strong>Clamp Burette</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 24  && (
            <DialogBox
              text={
                <>
                Click the <strong>Burette</strong> and select <strong>Clamp Burette</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 25  && (
            <DialogBox
              text={
                <>
                Click the <strong>Burette</strong> and select <strong>Place in Centre</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 26  && (
            <DialogBox
              text={
                <>
                Click the <strong>Held Beaker</strong> and select <strong>Place Beaker</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 27 && !isTouchDevice  && (
            <DialogBox
              text={
                <>
                <strong>Scroll Down</strong> to <strong>Pour Hydrochloric acid</strong> from the <strong>Burette</strong> into the <strong>Polystyrene cup</strong>
                </>
              }
            />
          )
        }

        {
          lessonStep === 27 && isTouchDevice && (
            <DialogBox
              text={
                <>
                <strong>Click Pour Button</strong> to <strong>Pour HCL acid</strong> from the <strong>Burette</strong> into the <strong>Polystyrene cup</strong>
                </>
              }
            />
          )
        }


        {
          lessonStep === 28  && (
            <DialogBox
              text={
                <>
                Now click the <strong>Beaker</strong> and select <strong>Pick Up</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 28.5  && (
            <DialogBox
              text={
                <>
                Click the <strong>Beaker</strong> and select <strong>Cover Cup</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 29  && (
            <DialogBox
              text={
                <>
                Click the <strong>Burette Clamp</strong> and select <strong>Remove from Centre</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 30  && (
            <DialogBox
              text={
                <>
                Click the <strong>Thermometer</strong> and select the <strong>Right Hand</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 31  && (
            <DialogBox
              text={
                <>
                Click the <strong>Held Thermometer</strong> and select <strong>Place Thermometer</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 32  && (
            <DialogBox
              text={
                <>
                Click the <strong>Held Test Tube</strong> and Select the <strong>Right Hand</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 33  && (
            <DialogBox
              text={
                <>
                Click the <strong>Held Beaker</strong>and Select <strong>Stir</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 34 && !isTouchDevice && (
            <DialogBox
              text={
                <>
                Press <strong>P</strong> to <strong>Enter Pour Mode</strong>
                </>
              }
            />
          )
        }

        {
          lessonStep === 34 && isTouchDevice && (
            <DialogBox
              text={
                <>
                Click <strong>Pour Mode </strong> to <strong>Enter Pour Mode</strong>
                </>
              }
            />
          )
        }


        {isTouchDevice &&
          selectedLesson === 8 &&
          lessonStep === 34 &&
          !pouringModeHand && (

            <MobileDialogBox
              button1Text="Enter Pouring Mode"
              onbtnClick={() => {
                setMobilePouringModeHand("right")
              }}
            />
      )}

        {
          lessonStep === 35 && !isTouchDevice  && (
            <DialogBox
              text={
                <>
                <strong>Scroll Down Continously</strong>
                </>
              }
            />
          )
        }


        {
          lessonStep === 35 && isTouchDevice && (
            <DialogBox
              text={
                <>
                <strong>Click Pour</strong> to Pour From Testube
                </>
              }
            />
          )
        }


        {
          lessonStep === 36 && !isTouchDevice  && (
            <DialogBox
              text={
                <>
                <strong>Press P again</strong> to exit Pouring Mode
                </>
              }
            />
          )
        }
        {
          lessonStep === 36 && isTouchDevice  && (
            <DialogBox
              text={
                <>
                <strong>Click Exit Pouring Mode</strong>
                </>
              }
            />
          )
        }
      {isTouchDevice &&
        selectedLesson === 8 &&
        lessonStep === 36 &&
        pouringModeHand && (
          <MobileDialogBox
            button1Text="Exit Pouring Mode"
            onbtnClick={() => {
              setMobilePouringModeHand(pouringModeHand)
            }}
          />
      )}

        {
          lessonStep === 37  && (
            <DialogBox
              text={
                <>
                Click the normal beaker and select Unstir to remove the stirring tool
                </>
              }
            />
          )
        }
        {
          lessonStep === 39  && (
            <DialogBox
              text={
                <>
                Click the <strong>Held Test Tube</strong> and select <strong>Weigh Test Tube</strong>.
                </>
              }
            />
          )
        }
        {
          lessonStep === 40  && (
            <DialogBox
              text={
                <>
                Click the <strong>Held Beaker</strong>  and select <strong>Remove Thermometer</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 41  && (
            <DialogBox
              text={
                <>
                Click the <strong>Thermometer</strong> and select <strong>Reset Thermometer</strong>
                </>
              }
            />
          )
        }

        {
          lessonStep === 42  && (
            <DialogBox
              text={
                <>
                Click the <strong>Thermometer</strong> and select <strong>Keep Back On Table</strong>
                </>
              }
            />
          )
        }
        {
          lessonStep === 43  && (
            <DialogBox
              text={
                <>
                Click the <strong>Held Beaker</strong> and select <strong>Dispose Cup</strong>
                </>
              }
            />
          )
        }

        {
          lessonStep===44 && <ExothermicReactionSummary onQuestions={()=>{setShowQuestionCardNo(8.1);setLessonStep(45)}}
          onEndLesson={()=>{setShowFeedBackForm(true)}}
          
          
          />
        }




        {
          lessonStep >= 44  && (
            <DialogBox
              text={
                <>
                Reaction 1 is complete. Review the recorded results before continuing.
                </>
              }
              onbtnClick={() => {
                setShowEnthalyResultOne(true)
                }}

            //  onbtn2Click={() => {
            //         labModels.forEach((modelRef) => {
            //           if (modelRef?.current) {
            //             resetModel(modelRef.current)
            //           }
            //         })

            //         setSelectedLesson(9)
            //         setLessonStep(1)
            //       }}
            />
          )
        }


      {lessonStep ===44 && 
           <DialogBox text={Enthalpy[0].step42}
            onbtnClick={() => {
            setShowEnthalyResultOne(true)
            }}
            onbtn2Click={() => {
              setShowFeedBackForm(true)
            }}
            button2Text="End Lesson"
            //  onbtn2Click={() => {
            //         labModels.forEach((modelRef) => {
            //           if (modelRef?.current) {
            //             resetModel(modelRef.current)
            //           }
            //         })

            //         setSelectedLesson(9)
            //         setLessonStep(1)
            //       }}
                        
           />
      }     

      {/* {
         lessonStep===45 && <EnthalpyLessonOverview onStartLesson={() => {
              setLessonStep(2)
         }}/>
      }  */}

        </>
    )
}

export default EnthalpyHessLaw