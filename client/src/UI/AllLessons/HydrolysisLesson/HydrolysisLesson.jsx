import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext.jsx";
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext.jsx";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview.jsx";
import {hydrolysisReactionData,guidelineData} from '../../Data/HydrolysisofHalogenoalkanes/HydrolysisofHalogenoalkanes.jsx'
import { useContext, useEffect } from "react";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx";
import {safetyInstructionData} from '../../Data/SafetyInstruction/SafetyInstruction.jsx'
import SafetyScreen from "../../SafetyScreen/SafetyScreen.jsx";
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext.jsx";
import HessGuidelines from "../../HessGuidelines/HessGuidelines.jsx";
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";
import HydrolysisLesson02 from "./HydrolysisLesson02.jsx";

const HydrolysisLesson = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef} = useContext(ModelContext)

        
useEffect(() => {
  const makeModelAndChildrenVisible = (modelRef) => {
    if (!modelRef?.current) {
      return
    }

    modelRef.current.traverse((child) => {
        child.visible = true
      }
    )
  }

  if (digitalBalanceRef.current) {
    digitalBalanceRef.current.visible = false
  }

  if (kettleRef.current) {
    kettleRef.current.visible = true
  }

  if (mainDropperRef.current) {
    mainDropperRef.current.visible = false
  }

  makeModelAndChildrenVisible(labelIodobutaneRef)
  makeModelAndChildrenVisible(labelBromobutaneRef)
  makeModelAndChildrenVisible(labelChlorobutaneRef)
}, [
  digitalBalanceRef,
  kettleRef,
  mainDropperRef,
  labelIodobutaneRef,
  labelBromobutaneRef,
  chlorobutaneBottleRef,
])

    return(
        <>
         {lessonStep===1 && <EnthalpyLessonOverview reactionData={hydrolysisReactionData[0]} onStartLesson={() => {
            setLessonStep(2)
          }}/>}

        {lessonStep === 2 && (
        <SafetyScreen safetyData={safetyInstructionData} onContinue={() => {setLessonStep((previous) => previous + 1 )}}
            onBack={() => {setLessonStep((previous) => previous - 1)}}
        />)}

        {lessonStep >=3 && lessonStep <10 && <SulfamicGuidelines guidelineData={guidelineData[0]}/>}

        {lessonStep===3 && (<DialogBox text={<>
          Click the <strong>Glass beaker</strong> and select <strong>left hand</strong>.          
          </>}/>
        )}
 
        {lessonStep === 4 && (
          <DialogBox 
            text={ 
              <>
                Click the <strong>Kettle</strong> and select
                <strong> Right hand</strong>.
              </>
            }
          />
        )} 
        
        {lessonStep === 5 && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to enter{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}

        {lessonStep === 6 && (
          <DialogBox
            text={
              <>
                Scroll <strong>down</strong> to pour
                water from the <strong>kettle</strong>.
              </>
            }
          />
        )}

        {lessonStep === 7 && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to exit{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}


      {lessonStep === 8 && (
        <DialogBox
          text={
            <>
              Click the held <strong>Beaker</strong> and
              select <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}       


      {lessonStep === 9 && (
        <DialogBox
          text={
            <>
              Click the held <strong>Kettle</strong> and
              select <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}

        {lessonStep >=10 && lessonStep <19 && <SulfamicGuidelines guidelineData={guidelineData[1]}/>}

        {lessonStep === 10 && <DialogBox text={'Select Testube and click Left Hand Option'}/>}
        {lessonStep === 11 && <DialogBox text={'Click the held Testube and select Label (Iodobutane)'}/>}
        {lessonStep === 12 && <DialogBox text={'Click the Second Testube in The Rack and select Right hand Option'}/>}
        {lessonStep === 13 && <DialogBox text={'Click the held Testube and select Label (Iodobutane)'}/>}
        {lessonStep === 14 && <DialogBox text={'Keep Left Hand Testube on the rack'}/>}
        {lessonStep === 15 && <DialogBox text={'Now select The Last Testube and select Left Hand Option'}/>}
        {lessonStep === 16 && <DialogBox text={'Now click Tetsube and select label'}/>}
        {lessonStep === 17 && <DialogBox text={'Now keep the right hand testube back in table'}/>}
        {lessonStep === 18 && <DialogBox text={'Now keep the Left hand testube back in table'}/>}

        {lessonStep >=19 && lessonStep <41 && <SulfamicGuidelines guidelineData={guidelineData[2]}/>}

        {lessonStep === 19 && (
          <DialogBox
            text={
              <>
                Click the <strong>Measuring Cylinder</strong> and
                select the <strong>Right Hand</strong> option.
              </>
            }
          />
        )}

        {lessonStep === 20 && (
          <DialogBox
            text={
              <>
                Click the held <strong>Measuring Cylinder</strong>{" "}
                and select <strong>Add Liquid</strong>.
              </>
            }
          />
        )}

        {lessonStep === 20.5 && (
          <DialogBox
            text={
              <>
                Add <strong>5 cm³ of ethanol</strong>.
              </>
            }
          />
        )}


        {lessonStep === 21 && (
          <DialogBox
            text={
              <>
                Click the labelled <strong>Iodobutane test tube</strong>{" "}
                and select the <strong>Left Hand</strong> option.
              </>
            }
          />
        )}

        {lessonStep === 22 && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to enter{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}

        {lessonStep === 23 && (
          <DialogBox
            text={
              <>
                <strong>Scroll Down</strong> to pour the{" "}
                <strong>Ethanol</strong> into the <strong>Testube</strong>.
              </>
            }
          />
        )}
        {lessonStep === 24 && <DialogBox text={'Press P to exit Pour Mode'}/>}

      {lessonStep === 25 && (
        <DialogBox
          text={
            <>
              Click the held <strong>Test Tube</strong> and
              select <strong>Keep Back on Table</strong>.
            </>
          }
        />
      )}      

      {lessonStep === 26 && (
          <DialogBox
            text={
              <>
                Click the labelled <strong>Bromobutane Test Tube</strong>{" "}
                and select the <strong>Left Hand</strong>
              </>
            }
          />
        )}
        
        
        {lessonStep === 27 && (
          <DialogBox
            text={
              <>
                Click the held <strong>Measuring Cylinder</strong>{" "}
                and select <strong>Add Ethanol 5cm³</strong>.
              </>
            }
          />
        )} 
        
        {lessonStep === 28 && (
          <DialogBox
            text={
              <>
                Add <strong>5 cm³ of ethanol</strong>.
              </>
            }
          />
        )}
        
        {lessonStep === 29 && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to enter{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}
        
        
        {lessonStep === 30 && (
          <DialogBox
            text={
              <>
               <strong> Scroll Down</strong> to pour.
              </>
            }
          />
        )}

        {lessonStep === 32 && (
          <DialogBox
            text={
              <>
                Click the held <strong>Test Tube</strong> and
                select <strong>Keep Back on Table</strong>.
              </>
            }
          />
        )}
      {lessonStep === 33 && (
          <DialogBox
            text={
              <>
                Click the labelled <strong>Chlorobutane Test Tube</strong>{" "}
                and select the <strong>Left Hand</strong>
              </>
            }
          />
        )}
        {lessonStep === 34 && (
          <DialogBox
            text={
              <>
                Click the held <strong>Measuring Cylinder</strong>{" "}
                and select <strong>Add Ethanol 5cm³</strong>.
              </>
            }
          />
        )} 
        
        {lessonStep === 35 && (
          <DialogBox
            text={
              <>
                Press <strong>P</strong> to enter{" "}
                <strong>Pouring Mode</strong>.
              </>
            }
          />
        )}
        
        
        {lessonStep === 36 && (
          <DialogBox
            text={
              <>
               <strong> Scroll Down</strong> to pour.
              </>
            }
          />
        )}


        {lessonStep === 39 && (
          <DialogBox
            text={
              <>
                Click the <strong>Held Test Tube</strong> and
                select <strong>Keep Back on Table</strong>.
              </>
            }
          />
        )}
        
        {lessonStep === 40 && (
          <DialogBox
            text={
              <>
                Keep the <strong>Held Measuring Cylinder</strong>
                 <strong>Back on Table</strong>.
              </>
            }
          />
        )}


        {lessonStep > 40 && <HydrolysisLesson02/>}

        </>
    )
}

export default HydrolysisLesson