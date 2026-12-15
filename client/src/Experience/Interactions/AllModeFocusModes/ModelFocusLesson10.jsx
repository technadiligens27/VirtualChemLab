import { useContext } from "react"

import { ModelContext } from "../../../Contexts/ModelContext/ModelContext"

import ModelFocusMode from "./ModelFocusMode/ModelFocusMode"

import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

const ModelFocusLesson10 = () => {

  const {
    normalBeakerRef,
    kettleRef,
    graduatedBeakerRef,

    pipetteRef,

    testube01Ref,
    testube02Ref,
    testube03Ref,

    testube04Ref,
    testube05Ref,
    testube06Ref,

    iodobutaneBottleRef,
    bromobutaneBottleRef,
    chlorobutaneBottleRef,

  } = useContext(ModelContext)

  const { lessonStep } = useContext(MainGuidelineContext)

  return (
    <>

      {/* =============================================
          PREPARE WATER BATH
      ============================================= */}

      {lessonStep === 4 && (
        <ModelFocusMode
          modelRef={normalBeakerRef}
          blurResolution={350}
          blurStrength={3}
        />
      )}

      {lessonStep === 6 && (
        <ModelFocusMode
          modelRefs={[
            normalBeakerRef,
            kettleRef,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          LABEL TEST TUBES
      ============================================= */}

      {lessonStep === 10 && (
        <ModelFocusMode
          modelRefs={[
            testube01Ref,
            testube02Ref,
            testube03Ref,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          ADD ETHANOL
      ============================================= */}

      {lessonStep === 20 && (
        <ModelFocusMode
          modelRef={graduatedBeakerRef}
          blurResolution={350}
          blurStrength={3}
        />
      )}

      {lessonStep === 21 && (
        <ModelFocusMode
          modelRef={graduatedBeakerRef}
          blurResolution={350}
          blurStrength={3}
        />
      )}

      {lessonStep === 24 && (
        <ModelFocusMode
          modelRef={graduatedBeakerRef}
          blurResolution={350}
          blurStrength={3}
        />
      )}
      {/* =============================================
          HALOGENOALKANE BOTTLES
      ============================================= */}

      {lessonStep === 40 && (
        <ModelFocusMode
          modelRefs={[
            testube01Ref,
            testube02Ref,
            testube03Ref,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          SQUEEZE PIPETTE
      ============================================= */}

      {lessonStep === 44 && (
        <ModelFocusMode
          modelRef={pipetteRef}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          DRAW IODOBUTANE
      ============================================= */}

      {lessonStep === 48 && (
        <ModelFocusMode
          modelRefs={[
            pipetteRef
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          ADD IODOBUTANE TO TEST TUBE
      ============================================= */}

      {lessonStep === 53 && (
        <ModelFocusMode
          modelRefs={[
            testube01Ref
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}

      {lessonStep === 63 && (
        <ModelFocusMode
          modelRefs={[
            testube02Ref
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}

      {/* =============================================
          PLACE BUNGS
      ============================================= */}

      {lessonStep === 74 && (
        <ModelFocusMode
          modelRefs={[
            testube03Ref,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          PLACE TEST TUBES IN WATER BATH
      ============================================= */}

      {lessonStep === 79 && (
        <ModelFocusMode
          modelRefs={[
            normalBeakerRef,
            testube01Ref,
            testube02Ref,
            testube03Ref,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          PREPARE SILVER NITRATE
      ============================================= */}

      {lessonStep === 81 && (
        <ModelFocusMode
          modelRef={graduatedBeakerRef}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          WARM ALL REACTANT SOLUTIONS
      ============================================= */}

      {lessonStep === 95 && (
        <ModelFocusMode
          modelRefs={[
            testube04Ref,
            testube05Ref,
            testube06Ref,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}

      {lessonStep === 99 && (
        <ModelFocusMode
          modelRefs={[
            testube01Ref,
            testube02Ref,
            testube03Ref,            
            testube04Ref,
            testube05Ref,
            testube06Ref,
            normalBeakerRef
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}



      {/* =============================================
          IODOBUTANE REACTION
      ============================================= */}

      {lessonStep === 102 && (
        <ModelFocusMode
          modelRefs={[
            testube01Ref,
            testube04Ref,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}

      {lessonStep === 104 && (
        <ModelFocusMode
          modelRef={testube01Ref}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          BROMOBUTANE REACTION
      ============================================= */}

      {lessonStep === 109 && (
        <ModelFocusMode
          modelRefs={[
            testube02Ref,
            testube05Ref,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}

      {lessonStep === 111 && (
        <ModelFocusMode
          modelRef={testube02Ref}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          CHLOROBUTANE REACTION
      ============================================= */}

      {lessonStep === 116 && (
        <ModelFocusMode
          modelRefs={[
            testube03Ref,
            testube06Ref,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )}

      {lessonStep === 118 && (
        <ModelFocusMode
          modelRef={testube03Ref}
          blurResolution={350}
          blurStrength={3}
        />
      )}


      {/* =============================================
          FINAL COMPARISON
      ============================================= */}

      {/* {lessonStep === 120 && (
        <ModelFocusMode
          modelRefs={[
            testube01Ref,
            testube02Ref,
            testube03Ref,
          ]}
          blurResolution={350}
          blurStrength={3}
        />
      )} */}

    </>
  )
}

export default ModelFocusLesson10