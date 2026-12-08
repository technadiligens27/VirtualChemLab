import { useContext, useEffect } from "react"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"
import LessonGuide from "../../LessonGuide/LessonGuide";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox";
import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext";
import LessonDetails from "../../LessonDetails/LessonDetails";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview";
import { molarVolumeReactionData,molarVolumeGuidelineData} from "../../Data/molarVolumeReactionData/molarVolumeReactionData";
import SafetyScreen from "../../SafetyScreen/SafetyScreen";
import { safetyInstructionData } from "../../Data/SafetyInstruction/SafetyInstruction";
import HessGuidelines from "../../HessGuidelines/HessGuidelines";
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines";
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext";
import MolarVolumeLiveDataPanel from "../../../Experience/Interactions/MolarVolumeLiveDataPanel/MolarVolumeLiveDataPanel";
import MolarVolumeReduced from "../../../Experience/Interactions/MolarVolumeReduced/MolarVolumeReduced";
import MolarVolumeCalciumCarbonateUsed from "../../../Experience/Interactions/MolarVolumeCalciumCarbonateUsed/MolarVolumeCalciumCarbonateUsed";
import MolarVolumeResults from "../../MolarVolumeResults/MolarVolumeResults";
import QuestionCard from "../../QuestionCard/QuestionCard";
import {useResetLesson} from "../../ResetLessonButton/ResetLessonButton.jsx"
import MolarVolumeSummary from "../../Summary/MolarVolumeSummary/MolarVolumeSummary.jsx";
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview.jsx";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";


const MolarVolumeLesson = ()=>{

    const {isFillBeakerBoxOpen,setShowQuestionCardNo,showQuestionCardNo,setIsPourIntoTestube,  mobilePour,
  setMobilePour,
  showMobilePourButton,setIsPourModeDeliveryTube,
      isTouchDevice} = useContext(InteractionContext)
    const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,showSummary,setShowSummary
      ,setShowApparatus,showApparatus
    } = useContext(MainGuidelineContext);
    const {graduatedBeakerRef} = useContext(ModelContext)

    const resetLesson = useResetLesson()

    useEffect(()=>{
      if(lessonStep===21){
        setIsPourIntoTestube(false)
      }

      if(lessonStep==30){
        setIsPourModeDeliveryTube(false)
      }
    },[lessonStep])

 return(
       <>
       {
         lessonStep===1 && !showApparatus && <EnthalpyLessonOverview
          reactionData={molarVolumeReactionData[0]}
          onStartLesson={() => {
            setShowApparatus(true)
          }}
        />
        }

        {
          showApparatus && (
            <ApparatusOverview
              title="Apparatus Overview"
              onContinue={() => {
                setShowApparatus(false)
                setLessonStep(3)
              }}
              apparatusItems={[
                // {
                //   id: "safety-goggles",

                //   name: "Safety Goggles",

                //   modelName:
                //     "goggles",

                //   imagePath:
                //     "./safety-goggles.webp",

                //   description:
                //     "Used to protect the eyes during the experiment.",
                // },

                {
                  id: "boiling-tube",

                  name: "Boiling Tube",

                  modelName:
                    "boiling-tube",

                  imagePath:
                    "./boiling-tube.webp",

                  description:
                    "Used to contain ethanoic acid and calcium carbonate during the reaction.",
                },

                {
                  id: "retort-stand-clamp",

                  name: "Retort Stand and Clamp",

                  modelName:
                    "retort-stand-clamp",

                  imagePath:
                    "./burette-stand-clamp.webp",

                  description:
                    "Used to hold the boiling tube securely upright.",
                },

                {
                  id: "bung-delivery-tube",

                  name: "Bung and Delivery Tube",

                  modelName:
                    "delivery-tube-bung",

                  imagePath:
                    "./bung-delivery-tube.webp",

                  description:
                    "Used to direct carbon dioxide into the measuring cylinder.",
                },

                {
                  id: "water-bath",

                  name: "Water Bath (Glass Beaker)",

                  modelName:
                    "water-bath",

                  imagePath:
                    "./water-bath.webp",

                  description:
                    "Used to hold water for collecting carbon dioxide gas.",
                },

                {
                  id: "measuring-cylinder-100",

                  name: "100 cm³ Measuring Cylinder",

                  modelName:
                    "measuring-cylinder-100",

                  imagePath:
                    "./measuring-cylinder-100.webp",

                  description:
                    "Used to collect and measure the volume of carbon dioxide.",
                },

                {
                  id: "measuring-cylinder-50",

                  name: "50 cm³ Measuring Cylinder",

                  modelName:
                    "measuring-cylinder-50",

                  imagePath:
                    "./measuring-cylinder-50.webp",

                  description:
                    "Used to measure 30 cm³ of ethanoic acid.",
                },

                {
                  id: "test-tube",

                  name: "Test Tube",

                  modelName:
                    "test-tube",

                  imagePath:
                    "./testube-apparatus.webp",

                  description:
                    "Used to hold calcium carbonate before it is added to the acid.",
                },

                {
                  id: "digital-balance",

                  name: "Digital Mass Balance",

                  modelName:
                    "digital-balance",

                  imagePath:
                    "./weighTestube.webp",

                  description:
                    "Used to measure the mass of calcium carbonate transferred.",
                },

                {
                  id: "calcium-carbonate-container",

                  name: "Calcium Carbonate Container",

                  modelName:
                    "calcium-carbonate-container",

                  imagePath:
                    "./calcium-carbonate-container.webp",

                  description:
                    "Contains powdered calcium carbonate for the reaction.",
                },

                {
                  id: "ethanoic-acid-container",

                  name: "Ethanoic Acid Container",

                  modelName:
                    "ethanoic-acid-container",

                  imagePath:
                    "./ethanoic-acid-container.webp",

                  description:
                    "Contains ethanoic acid used to produce carbon dioxide.",
                },
              ]}
              onSelectApparatus={(apparatus) => {
                console.log(
                  "Selected apparatus:",
                  apparatus.modelName
                )
              }}
            />
          )
        }
        {/* {lessonStep === 2 && (
        <SafetyScreen
          safetyData={
            safetyInstructionData
          }
          onContinue={() =>
            setLessonStep(
              (previous) =>
                previous + 1
            )
          }
          onBack={() =>
            setLessonStep(
              (previous) =>
                previous - 1
            )
          }
        />
      )} */}

      {lessonStep>=3 && lessonStep<4 && (<SulfamicGuidelines guidelineData={molarVolumeGuidelineData[0]}/>)}

      {lessonStep===3 && (<DialogBox text={<>
          Pick Up <strong>Boiling Tube</strong> to <strong>Left Hand</strong>
        
        </>}/>
      )}
      {lessonStep===3.1 && (<DialogBox text={<>
         Click The <strong>Measuring Cylinder</strong> and Select <strong>Right Hand</strong>
        
        </>}/>
      )}

      {lessonStep===3.2 && (<DialogBox text={<>
         Click The <strong>Held Measuring Cylinder</strong> and Select <strong>Add Liquid</strong>
        
        </>}/>
      )}

      {lessonStep===3.3 && (<DialogBox text={<>
         Fill With <strong>Ethanoic Acid (30 cm³)</strong> 
         
        </>}/>
      )}   

      {lessonStep===3.4 && !isTouchDevice && (<DialogBox text={<>
         Press <strong>P to enter Pouring Mode </strong>
        </>}/>
      )}      

      {lessonStep===3.4 && isTouchDevice && (<DialogBox text={<>
         <strong>Enter Pour Mode </strong>
        </>}/>
      )}  

      {isTouchDevice && lessonStep === 3.4 &&
        (
          <MobileDialogBox
            button1Text="Pour Mode"
            onbtnClick={() => {
              setLessonStep(3.5)
            }}
          />
      )}



      {lessonStep===3.5 && (<DialogBox text={<>
        <strong>Pour</strong> from <strong>Measuring Cylinder</strong>
        </>}/>
      )}    


     {isTouchDevice && lessonStep === 3.5 &&
        (
          <MobileDialogBox
            button1Text="Pour"
            onbtnClick={() => {
              setLessonStep(3.5)
            }}
          />
      )}



      {lessonStep===3.6 && (<DialogBox text={<>
         Press <strong> P to exit Pouring Mode </strong>
        </>}/>
      )}

      {lessonStep===3.7 && (<DialogBox text={<>
          Keep <strong>Measuring Cylinder</strong> Back In Table
        </>}/>
      )}  





      {lessonStep>=4 && lessonStep<16 && (<SulfamicGuidelines guidelineData={molarVolumeGuidelineData[1]}/>)}








      {lessonStep===4 && (<DialogBox text={<>
          Click Held <strong>Boiling Tube</strong> and select <strong>Clamp</strong>
        
        </>}/>)}      
        
      {lessonStep===5 && (<DialogBox text={<>
          Pick Up <strong>Beaker</strong> to <strong>Right Hand</strong>
        
        </>}/>
      )}

      {lessonStep===6 && (<DialogBox text={<>
         Click The <strong>Held Beaker</strong> and Select <strong>Add Liquid</strong>
        
        </>}/>
      )}

      {lessonStep===7 && (<DialogBox text={<>
         Fill With <strong>Water (100 cm³)</strong> 
        
        </>}/>
      )}

      {lessonStep===8 && (<DialogBox text={<>
         Pick Up <strong>Measuring Cylinder</strong> to <strong>Left Hand</strong>         
        </>}/>
      )}

      {lessonStep===9 && (<DialogBox text={<>
         Click The <strong>Measuring Cylinder</strong> and Select <strong>Add Liquid</strong>        
        </>}/>
      )}


      {lessonStep===10 && (<DialogBox text={<>
         Fill With <strong>Water (100 cm³)</strong> 
        </>}/>
      )}    

      {lessonStep===11 && (<DialogBox text={<>
         Click The <strong>Measuring Cylinder</strong> and Select <strong>Invert Into Water Bath</strong>        
        </>}/>
      )}                     
      {lessonStep===12 && (<DialogBox text={<>
         Click The <strong>Beaker </strong> and Select <strong>Place In Center</strong>        
        </>}/>
      )}  

      {lessonStep===13 && (<DialogBox text={<>
        Click The <strong>Clamp </strong> and Select <strong>Place In Center</strong>     
        </>}/>
      )}

      {lessonStep===14 && (<DialogBox text={<>
        Now Click <strong>Clamp</strong> and Select <strong>Connect Delivery Tube</strong>    
        </>}/>
      )}  








      {lessonStep >= 16 && lessonStep < 22 && (<SulfamicGuidelines guidelineData={molarVolumeGuidelineData[2]}/>)}









      {lessonStep===15 && (<DialogBox text={<>
          Pick Up <strong>Test Tube</strong> to <strong>Left Hand</strong>
        </>}/>
      )} 



      {lessonStep===16 && (<DialogBox text={<>
         Now Pick Up <strong>Spatula</strong> to <strong>Right Hand</strong>
        </>}/>
      )} 

      {lessonStep===17 && (<DialogBox text={<>
         Select <strong>Calcium Carbonate </strong>Container and take <strong>Calcium Carbonate</strong>
        </>}/>
      )}

      {lessonStep===18 && (<DialogBox text={<>
         Now Click Held <strong>Spatula</strong> and select <strong>Pour Into Testube</strong>
        </>}/>
      )}

      {lessonStep===19 && !isTouchDevice && (<DialogBox text={
        <>
        <strong>Scroll Down</strong> to Pour <strong>Calcium Carbonate</strong> to Test Tube
        </>}/>
      )}


      {lessonStep===19 && isTouchDevice & (<DialogBox text={
        <>
        <strong>Pour</strong> <strong>Calcium Carbonate</strong> to Test Tube
        </>}/>
      )}


      

      {lessonStep===20 && (<DialogBox text={
        <>
         Now Click Held <strong>Spatula</strong> and select <strong>Disable Pour Mode</strong>
        </>}/>
      )}   

      {lessonStep===21 && (<DialogBox text={
        <>
         Now Click Held <strong>Spatula</strong> and select <strong>Keep Back On Table</strong>
        </>}/>
      )}

      {lessonStep===22 && (<DialogBox text={
        <>
        Select <strong>Digital Balance</strong>  and Select <strong>Place Balance</strong> to get the Balance to the Center
        </>}/>
      )}






      {lessonStep >= 22 && lessonStep < 26 && (<SulfamicGuidelines guidelineData={molarVolumeGuidelineData[3]}/>)}






      {lessonStep===23 && (<DialogBox text={
        <>
         Now Select <strong>Held Test Tube</strong> and Select <strong>Weigh Test Tube</strong> 
        </>}/>
      )}  
      
      {lessonStep===24 && (<DialogBox text={
        <>
        Click <strong>Weighed Test Tube</strong> and Select <strong>Remove Test Tube</strong>
        </>}/>
      )}







      {lessonStep >= 26 && lessonStep < 32 && (<SulfamicGuidelines guidelineData={molarVolumeGuidelineData[4]}/>)}








      {lessonStep===25 && (<DialogBox text={
        <>
        Select the <strong>Clamp</strong> and Click <strong>Disconnect Delivery Tube</strong>
        </>}/>
      )}            
      {lessonStep===26 && (<DialogBox text={
        <>
        Select <strong>Held Test Tube</strong> Containing Calcium Carbonate and click <strong>Pour Mode</strong>
        </>}/>
      )}

        {/* DESKTOP POUR INSTRUCTION */}

        {lessonStep === 27 && !isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Scroll Down</strong> to{" "}
                <strong>Pour Calcium Carbonate</strong>{" "}
                to Boiling Tube
              </>
            }
          />
        )}

        {/* MOBILE POUR INSTRUCTION */}

        {lessonStep === 27 && isTouchDevice && (
          <DialogBox
            text={
              <>
                <strong>Pour Calcium Carbonate</strong>{" "}
                to Boiling Tube
              </>
            }
          />
        )}

        {/* MOBILE POUR BUTTON */}

        {isTouchDevice &&
          lessonStep === 27 &&
            (
            <MobileDialogBox
              button1Text="Pour"
              onbtnClick={() => {
                setMobilePour(true)
              }}
            />
        )}


      {lessonStep===28 && (<DialogBox text={
        <>
        Observe the Reaction   
        </>}/>
      )}

      {/* {lessonStep==29 && <MolarVolumeReduced/>} */}

      {lessonStep===29 && (<DialogBox text={
        <>
        Click the <strong>Testube</strong> We poured From and Select <strong>Disable Pour Mode</strong>
        </>}/>
      )}

      {lessonStep===30 && (<DialogBox text={
        <>
         Now Select <strong>Held Test Tube</strong> and Select <strong>Weigh Test Tube</strong> 
        </>}/>
      )}
      {lessonStep===31 && (<DialogBox text={
        <>
        Select <strong>Weighed Testube</strong> and select <strong>Remove Testube</strong>
        </>}/>
      )}

      {lessonStep===32 && <MolarVolumeCalciumCarbonateUsed onButtonContinue={()=>setLessonStep(33)}/>}


      {lessonStep ==33 && <MolarVolumeResults onButtonContinue={()=>{setLessonStep(34)}}/>}

      {lessonStep==34 && <MolarVolumeSummary onResult={()=>{setLessonStep(33)}} onQuestions={()=>{setShowQuestionCardNo(13.1)}} onEndLesson={resetLesson}/>}        

      {lessonStep>=33 && <DialogBox
      text={"Core Practical One Finished!"}
          // button1Text = "Summary"
          button2Text="End Lesson"
          // onbtnClick=
          // {() => {
          //    setLessonStep(34)
          // }}

          onbtn2Click={resetLesson}
          onExit={()=>{setShowQuestionCardNo(null)}}

      />}

      {
      showQuestionCardNo ==13.1 && (<QuestionCard
      questionSetTitle="Question Set — Molar Volume of a Gas"

      questionNumber={1}

      question="Why is the carbon dioxide collected in an inverted measuring cylinder?"

      answers={[
        {
          id: "A",
          text: "To measure the volume of gas produced",
        },
        {
          id: "B",
          text: "To increase the reaction temperature",
        },
        {
          id: "C",
          text: "To dissolve the calcium carbonate",
        },
        {
          id: "D",
          text: "To measure the mass of the gas",
        },
      ]}

      correctAnswer="A"

      hintText="Think about how the collected carbon dioxide can be measured."

      correctMessage="Correct! The inverted measuring cylinder allows the volume of carbon dioxide produced to be measured."

      incorrectMessage="Incorrect. The carbon dioxide is collected in an inverted measuring cylinder so its volume can be measured."

      submitButtonText="Submit Answer"

      continueButtonText="Continue"

      onContinue={() => {
        setShowQuestionCardNo(13.2)
      }}

                onExit={()=>{setShowQuestionCardNo(null)}}

    />
    )      
      }

      {
        showQuestionCardNo ===13.2 && (<QuestionCard
  questionSetTitle="Question Set — Molar Volume of a Gas"

  questionNumber={2}

  question="Why is the bung replaced quickly after adding the calcium carbonate?"

  answers={[
    {
      id: "A",
      text: "To prevent carbon dioxide from escaping",
    },
    {
      id: "B",
      text: "To stop the reaction",
    },
    {
      id: "C",
      text: "To cool the boiling tube",
    },
    {
      id: "D",
      text: "To increase the mass of calcium carbonate",
    },
  ]}

  correctAnswer="A"

  hintText="Think about what could happen to the gas before the apparatus is sealed."

  correctMessage="Correct! Replacing the bung quickly prevents carbon dioxide from escaping."

  incorrectMessage="Incorrect. The bung is replaced quickly to prevent carbon dioxide from escaping before it can be collected."

  submitButtonText="Submit Answer"

  continueButtonText="Continue"

  onContinue={() => {
    setShowQuestionCardNo(13.3)
  }}
          onExit={()=>{setShowQuestionCardNo(null)}}


/>)
      }


{
  showQuestionCardNo === 13.3 && (
    <QuestionCard
      questionSetTitle="Question Set — Molar Volume of a Gas"

      questionNumber={3}

      question="Why is the test tube containing calcium carbonate weighed before and after the reaction?"

      answers={[
        {
          id: "A",
          text: "To determine the mass of calcium carbonate used by difference",
        },
        {
          id: "B",
          text: "To measure the volume of ethanoic acid",
        },
        {
          id: "C",
          text: "To find the concentration of ethanoic acid",
        },
        {
          id: "D",
          text: "To measure the volume of carbon dioxide",
        },
      ]}

      correctAnswer="A"

      hintText="Think about the difference between the test-tube masses before and after transferring the calcium carbonate."

      correctMessage="Correct! The difference between the two masses gives the mass of calcium carbonate used."

      incorrectMessage="Incorrect. The test tube is weighed before and after the transfer to determine the mass of calcium carbonate used by difference."

      submitButtonText="Submit Answer"

      continueButtonText="Continue"

      onContinue={() => {
        setShowQuestionCardNo(13.4)
      }}
          onExit={()=>{setShowQuestionCardNo(null)}}


    />
  )
}


{
  showQuestionCardNo === 13.4 && (
    <QuestionCard
      questionSetTitle="Question Set — Molar Volume of a Gas"

      questionNumber={4}

      question="What happens to the volume of carbon dioxide collected as more calcium carbonate is used?"

      answers={[
        {
          id: "A",
          text: "It generally increases",
        },
        {
          id: "B",
          text: "It always decreases",
        },
        {
          id: "C",
          text: "It remains zero",
        },
        {
          id: "D",
          text: "It becomes negative",
        },
      ]}

      correctAnswer="A"

      hintText="Think about how using more calcium carbonate affects the amount of carbon dioxide produced."

      correctMessage="Correct! Using more calcium carbonate generally produces a greater volume of carbon dioxide."

      incorrectMessage="Incorrect. As more calcium carbonate is used, the volume of carbon dioxide collected generally increases."

      submitButtonText="Submit Answer"

      continueButtonText="Continue"

      onContinue={() => {
        setShowQuestionCardNo(13.5)
      }}

      onExit={()=>{setShowQuestionCardNo(null)}}


    />
  )
}
{
  showQuestionCardNo === 13.5 && (
    <QuestionCard
      questionSetTitle="Question Set — Molar Volume of a Gas"

      questionNumber={5}

      question="What is the mole ratio of calcium carbonate to carbon dioxide in this reaction?"

      answers={[
        {
          id: "A",
          text: "1 : 1",
        },
        {
          id: "B",
          text: "1 : 2",
        },
        {
          id: "C",
          text: "2 : 1",
        },
        {
          id: "D",
          text: "2 : 3",
        },
      ]}

      correctAnswer="A"

      hintText="Look at the coefficients of calcium carbonate and carbon dioxide in the balanced equation."

      correctMessage="Correct! One mole of calcium carbonate produces one mole of carbon dioxide, giving a 1 : 1 ratio."

      incorrectMessage="Incorrect. The balanced equation shows that calcium carbonate and carbon dioxide have a 1 : 1 mole ratio."

      submitButtonText="Submit Answer"

      continueButtonText="Continue"

      onContinue={() => {
        setShowQuestionCardNo(null)
      }}
      onExit={()=>{setShowQuestionCardNo(null)}}


    />
  )
}
      {/* <MolarVolumeLiveDataPanel
        trialNumber={1}
        totalTrials={7}

        ethanoicAcidVolume={
          lessonStep >= 3.6
            ? 30
            : null
        }

        // Test tube + CaCO3 mass before transfer
        massBeforeTransfer={
          lessonStep >= 24
            ? 21.77
            : null
        }

        // Test tube mass after CaCO3 has been transferred
        massAfterTransfer={
          lessonStep >= 31
            ? 21.72
            : null
        }

        // Difference between the two masses
        calciumCarbonateMass={
          lessonStep >= 31
            ? 0.05
            : null
        }

        // Gas begins being collected once reaction starts
        currentCO2Volume={
          lessonStep >= 28
            ? 12
            : null
        }

        // Final reading only after reaction finishes
        finalCO2Volume={
          lessonStep >= 29
            ? 12
            : null
        }

        reactionStatus={
          lessonStep >= 29
            ? "Complete"
            : lessonStep >= 28
              ? "Reacting"
              : null
        }

        trialResults={[
          {
            mass:
              lessonStep >= 31
                ? 0.05
                : null,

            co2Volume:
              lessonStep >= 29
                ? 12
                : null,
          },

          {
            mass: null,
            co2Volume: null,
          },

          {
            mass: null,
            co2Volume: null,
          },

          {
            mass: null,
            co2Volume: null,
          },

          {
            mass: null,
            co2Volume: null,
          },

          {
            mass: null,
            co2Volume: null,
          },

          {
            mass: null,
            co2Volume: null,
          },
        ]}

        selectedLesson={
          selectedLesson
        }

        lessonStep={
          lessonStep
        }

        autoHideDelay={
          3000
        }

        autoShowConditions={[
          // Acid volume recorded
          {
            selectedLesson:
              selectedLesson,

            lessonStep:
              3.6,
          },

          // Initial mass recorded
          {
            selectedLesson:
              selectedLesson,

            lessonStep:
              24,
          },

          // Reaction starts
          {
            selectedLesson:
              selectedLesson,

            lessonStep:
              28,
          },

          // Final CO2 reading
          {
            selectedLesson:
              selectedLesson,

            lessonStep:
              29,
          },

          // Final test-tube mass / CaCO3 mass
          {
            selectedLesson:
              selectedLesson,

            lessonStep:
              31,
          },
        ]}
      /> */}



       </>
    )
}

export default MolarVolumeLesson