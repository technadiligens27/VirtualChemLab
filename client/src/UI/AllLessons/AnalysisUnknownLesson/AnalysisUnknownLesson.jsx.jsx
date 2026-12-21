import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext.jsx";
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext.jsx";
import EnthalpyLessonOverview from "../../EnthalpyLessonOverview.jsx/EnthalpyLessonOverview.jsx";
import { useContext, useEffect } from "react";
import DialogBox from "../../AllDialogBox/DialogBox/DialogBox.jsx";
import { ModelContext } from "../../../Contexts/ModelContext/ModelContext.jsx";
import SulfamicGuidelines from "../../SulfamicGuidelines/SulfamicGuidelines.jsx";
import {effectOfMolecularData,guidelineData} from "../../Data/effectOfMolecularData/effectOfMolecularData.jsx"
import ApparatusOverview from "../../ApparatusOverview/ApparatusOverview.jsx";
import MobileDialogBox from "../../MobileDialogBox/MobileDialogBox.jsx";
import ConfirmResetLesson from "../../ConfirmResetLesson/ConfirmResetLesson.jsx";
import ExperimentTaskSidebar from "../../ExperimentTaskSidebar/ExperimentTaskSidebar.jsx";
import {unknownAnalysisReactionData} from "../../Data/analysisUnknownData/analysisUnknownData.jsx"


const AnalysisUnknownLesson = ()=>{

  const {isFillBeakerBoxOpen,hessGuidelineNumber,setHessGuidelineNumber,setIsPipetteMode,setIsPipetteFilled,
setFillPipette,isTouchDevice,isPipetteMode,setMobileSqueezePipette,
setPipetteDroplet,setIsPlaceModelInBeaker,setIsModelCentre,
    showEnthalyResultOne,setShowEnthalyResultOne} = useContext(InteractionContext)
    
  const {lessonStep,selectedLesson,setLessonStep,setShowNormalBeakerArrow,setSafetyStep,showApparatus,setShowApparatus,
} = useContext(MainGuidelineContext);
  const {digitalBalanceRef,kettleRef,chlorobutaneBottleRef,mainDropperRef,testube01Ref,testube02Ref,testube03Ref,testube04Ref,
    testube05Ref,testube06Ref,
        labelIodobutaneRef,labelBromobutaneRef,labelChlorobutaneRef,gogglesRef,gloverightRef, gloveleftRef,
    iodobutanebottleCapRef,bromobutanebottleCapRef,chlorobutanebottleCapRef,normalBeakerRef} = useContext(ModelContext)
 
 

    useEffect(()=>{
      if(lessonStep==9){
        setIsPipetteMode(false)
      }
      if([11,12,13].includes(lessonStep)){
          setFillPipette(true)
          setIsPipetteFilled(true)
          setPipetteDroplet(false)
        }
    },[lessonStep])

    useEffect(()=>{
      setIsModelCentre(true)
    },[])


  useEffect(() => {
    const model = normalBeakerRef?.current

    if (!model) return

    model.traverse((child) => {
      const childName = child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes("liquid") &&
        !childName.includes("bubble")
      ) {
        // Clone material independently
        child.material = child.material.clone()

        child.visible = true
        child.scale.y = 0.6

        // Set liquid colour and opacity
        child.material.color.set("#0073a0")
        child.material.transparent = true
        child.material.opacity = 0.35
        child.material.needsUpdate = true

        child.updateMatrixWorld(true)
      }
    })
  }, [])

useEffect(() => {
  const testubeConfigs = [
    { ref: testube01Ref, scaleY: 15 },
    { ref: testube02Ref, scaleY: 39 },
    { ref: testube03Ref, scaleY: 68.5576 },
    { ref: testube04Ref, scaleY: 35 },
    { ref: testube05Ref, scaleY: 35 },
    { ref: testube06Ref, scaleY: 35 },
  ]

  testubeConfigs.forEach(({ ref, scaleY }) => {
    const model = ref?.current

    if (!model) return

    model.traverse((child) => {
      const childName = child.name?.toLowerCase() || ""

      if (
        child.isMesh &&
        childName.includes("liquid") &&
        !childName.includes("bubble")
      ) {
        // Clone material and colour independently
        child.material = child.material.clone()
        child.material.color = child.material.color.clone()

        child.visible = true
        child.scale.y = scaleY

        child.material.color.set("#FFFFFF")
        child.material.transparent = true
        child.material.opacity = 0.35
        child.material.needsUpdate = true

        child.updateMatrixWorld(true)
      }
    })
  })
}, [])



    return(
        <>    
      
       {lessonStep===1 && !showApparatus && <EnthalpyLessonOverview reactionData={unknownAnalysisReactionData[0]} onStartLesson={() => {
          setShowApparatus(true)
       }}/>}

      {
  showApparatus && (
    <ApparatusOverview
      title="Apparatus Overview"

      onContinue={() => {
        setShowApparatus(false)
        setLessonStep(3)
      }}

      apparatusItems={[
        {
          id: "glass-beaker",

          name: "Glass Beaker",

          modelName:
            "main-normal-beaker",

          imagePath:
            "./main-normal-beaker.webp",

          description:
            "Used as a warm water bath to heat the organic samples during oxidation, Fehling's and hydrolysis tests.",
        },

        {
          id: "kettle",

          name: "Kettle",

          modelName:
            "kettle",

          imagePath:
            "./kettle.webp",

          description:
            "Used to supply warm water for preparing the water bath.",
        },

        {
          id: "test-tubes",

          name: "Test Tubes",

          modelName:
            "main-testube-01",

          imagePath:
            "./testube-apparatus.webp",

          description:
            "Used to hold the unknown organic liquids and inorganic solutions while carrying out chemical tests.",
        },

        {
          id: "test-tube-rack",

          name: "Test Tube Rack",

          modelName:
            "testube-rack",

          imagePath:
            "./testube-rack.webp",

          description:
            "Used to hold labelled test tubes upright and keep the unknown samples organised throughout the experiment.",
        },

        {
          id: "measuring-cylinder",

          name: "Measuring Cylinder",

          modelName:
            "main-graduated-cylinder",

          imagePath:
            "./measuring-cylinder-100.webp",

          description:
            "Used to measure the required volumes of liquid reagents and distilled water.",
        },

        {
          id: "pipette",

          name: "Dropping Pipette",

          modelName:
            "pipette",

          imagePath:
            "./Pipette.webp",

          description:
            "Used to transfer small quantities of unknown organic liquids and chemical reagents into the test tubes.",
        },

        {
          id: "rubber-bung",

          name: "Rubber Bung",

          modelName:
            "testube-bung",

          imagePath:
            "./bung.webp",

          description:
            "Used to temporarily close test tubes during suitable mixing and shaking procedures.",
        },

        {
          id: "thermometer",

          name: "Thermometer",

          modelName:
            "thermometer",

          imagePath:
            "./thermometer.webp",

          description:
            "Used to monitor the temperature of the water bath during the organic chemical tests.",
        },

        {
          id: "spatula",

          name: "Spatula",

          modelName:
            "spatula",

          imagePath:
            "./spatula.webp",

          description:
            "Used to transfer small quantities of the unknown inorganic solids X, Y and Z into their respective test tubes.",
        },

        {
          id: "wash-bottle",

          name: "Wash Bottle",

          modelName:
            "wash-bottle",

          imagePath:
            "./wash-bottle.webp",

          description:
            "Used to supply distilled water for dissolving the unknown inorganic solids and rinsing laboratory equipment.",
        },

        {
          id: "delivery-tube",

          name: "Delivery Tube",

          modelName:
            "delivery-tube",

          imagePath:
            "./delivery-tube.webp",

          description:
            "Used to transfer carbon dioxide gas into limewater to confirm the presence of carbonate ions.",
        },

        {
          id: "delivery-tube-bung",

          name: "Rubber Bung with Delivery Tube",

          modelName:
            "delivery-tube-bung",

          imagePath:
            "./delivery-tube-bung.webp",

          description:
            "Used to connect the gas-producing test tube to the delivery tube during the carbonate test.",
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


        {lessonStep === 3 && (
          <ConfirmResetLesson
            text="Since we covered the preparation process in the previous experiment, the water bath and reactant solutions have been prepared in advance."
            button1Text="Continue"
            onYesClick={() => {setLessonStep(4)}}
          />
        )}

        {lessonStep === 4 &&  (
          <DialogBox 
            text={ 
              <>
                Pick up the <strong>Pipette</strong> to your <strong>Right Hand</strong>
              </>
            }
          />
        )} 
        {lessonStep === 5 &&  (
          <DialogBox 
            text={ 
              <>
                Now <strong>Pick up </strong>the <strong>Bromine Bottle</strong>
              </>
            }
          />
        )}

        {lessonStep === 6 &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Scroll Down</strong> to Squeeze the  <strong>Pipette Filler </strong>
              </>
            }
          />
        )} 

        {lessonStep === 7 &&  (
          <DialogBox 
            text={ 
              <>
              Select <strong>Held Pipette</strong> Click  <strong>Pipette Mode </strong>
              </>
            }
          />
        )}    
        {lessonStep === 8 &&  (
          <DialogBox 
            text={ 
              <>
               <strong>Scroll Up</strong> to draw <strong>bromine water </strong>
              </>
            }
          />
        )}  
        {lessonStep === 9.5 &&  (
          <DialogBox 
            text={ 
              <>
               Now Click the <strong>Pipette</strong> and select <strong>Pour Mode</strong>
              </>
            }
          />
        )}  
        {lessonStep === 10 &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> 
              </>
            }
          />
        )}
        {lessonStep === 11 &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down11 </strong> to Pour <strong>Bromine Water</strong> into the Second Test Tube
              </>
            }
          />
        )}         
        {lessonStep === 12 &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> into the Second Test Tube
              </>
            }
          />
        )}  
        {lessonStep === 12.5 &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> into the Third Test Tube
              </>
            }
          />
        )} 
        {lessonStep === 13 &&  (
          <DialogBox 
            text={ 
              <>
               <strong> Scroll Down </strong> to Pour <strong>Bromine Water</strong> into the Third Test Tube
              </>
            }
          />
        )}  



        {lessonStep === 15 &&  (
          <DialogBox 
            text={ 
              <>
               Click the  <strong>Test Tube Rack </strong> and Pick Up the <strong>First Test Tube </strong>
              </>
            }
          />
        )}


        </>
    )
}

export default AnalysisUnknownLesson