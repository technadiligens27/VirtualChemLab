export const effectOfMolecularData = [
  {
    id: 1,

    topTitle: "Reaction Overview",

    label: "Effect of Structure on Hydrolysis Rate",

    title: (
      <>
        Bromoalkane Hydrolysis
        <br />
        and Silver Bromide Formation
      </>
    ),

    reactionType: "Nucleophilic Substitution",

    reactionIcon: "⚗",

    equation: [
      {
        id: "reactant-1",
        content: (
          <>
            R–Br
          </>
        ),
      },
      {
        id: "plus-1",
        content: "+",
      },
      {
        id: "reactant-2",
        content: (
          <>
            H<sub>2</sub>O
          </>
        ),
      },
      {
        id: "arrow-1",
        content: "→",
        className: "hydrolysis-reaction-arrow",
      },
      {
        id: "product-1",
        content: (
          <>
            R–OH
          </>
        ),
      },
      {
        id: "plus-2",
        content: "+",
      },
      {
        id: "product-2",
        content: (
          <>
            H<sup>+</sup>
          </>
        ),
      },
      {
        id: "plus-3",
        content: "+",
      },
      {
        id: "product-3",
        content: (
          <>
            Br<sup>−</sup>
          </>
        ),
      },
    ],

    secondaryEquation: [
      {
        id: "secondary-reactant-1",
        content: (
          <>
            Ag<sup>+</sup>(aq)
          </>
        ),
      },
      {
        id: "secondary-plus-1",
        content: "+",
      },
      {
        id: "secondary-reactant-2",
        content: (
          <>
            Br<sup>−</sup>(aq)
          </>
        ),
      },
      {
        id: "secondary-arrow",
        content: "→",
        className: "hydrolysis-reaction-arrow",
      },
      {
        id: "secondary-product-1",
        content: (
          <>
            AgBr(s)
          </>
        ),
      },
    ],

    noticeTitle: "What You Should Notice",

    notices: [
      "The mixtures become cloudy at different rates.",
      "A cream silver bromide precipitate forms.",
      "Tertiary bromoalkanes hydrolyse faster than secondary and primary bromoalkanes under these conditions.",
    ],

    informationTitle: "What Happens",

    information: [
      "Water hydrolyses the bromoalkanes and releases bromide ions.",
      "The bromide ions react with silver ions to produce an insoluble silver bromide precipitate.",
    ],

    importantTitle: "Important:",

    importantText:
      "Stop the timer as soon as cloudiness first becomes visible.",

    buttonText: "Begin Lesson",
  },
]

export const guidelineData = [
  {
    id: 1,

    title: "Prepare the Water Bath",

    description:
      "Prepare a warm water bath at approximately 50°C. The water bath keeps the reaction mixtures at a consistent temperature so that the rates of hydrolysis of the different bromoalkanes can be compared fairly.",

    implementationSteps: [
      "Pick up the normal beaker.",
      "Pick up the warm-water container or kettle with the other hand.",
      "Pour warm water into the beaker.",
      "Fill the beaker to approximately three-quarters full.",
      "Keep the prepared water bath on the table.",
    ],

    image: "./water-bath.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
      setLessonStep(3)
      setShowNormalBeakerArrow(true)
    },
  },

  {
    id: 2,

    title: "Label the Bromoalkane Test Tubes",

    description:
      "Prepare three test tubes and label them according to the bromoalkane that will be placed in each tube. Correct labelling is important so that the reaction times can later be matched to the correct bromoalkane.",

    implementationSteps: [
      "Select the first test tube and label it 1-Bromobutane.",
      "Select the second test tube and label it 2-Bromobutane.",
      "Select the third test tube and label it 2-Bromo-2-methylpropane.",
      "Place the labelled test tubes back in the rack.",
      "Make sure each test tube can be clearly identified.",
    ],

    image: "./labelHalogenoalkaneTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 3,

    title: "Add Ethanol to the Test Tubes",

    description:
      "Measure 5 cm³ of ethanol and transfer it into each labelled test tube. Ethanol allows the bromoalkanes to mix sufficiently with the aqueous silver nitrate used later in the experiment.",

    implementationSteps: [
      "Pick up the measuring cylinder and measure 5 cm³ of ethanol.",
      "Pour the ethanol into the 1-Bromobutane test tube.",
      "Measure 5 cm³ of ethanol and add it to the 2-Bromobutane test tube.",
      "Measure 5 cm³ of ethanol and add it to the 2-Bromo-2-methylpropane test tube.",
      "Return the measuring cylinder to the table.",
    ],

    image: "./addEthanolToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 4,

    title: "Add the Bromoalkanes",

    description:
      "Use a dropping pipette to add the appropriate bromoalkane to each labelled test tube. The same amount should be used for each sample so that the comparison between reaction rates is fair.",

    implementationSteps: [
      "Use the pipette to take up 1-Bromobutane.",
      "Add four drops of 1-Bromobutane to the 1-Bromobutane test tube.",
      "Add four drops of 2-Bromobutane to the 2-Bromobutane test tube.",
      "Add four drops of 2-Bromo-2-methylpropane to its labelled test tube.",
      "Return the pipette and chemical bottles to the table.",
    ],

    image: "./addHalogenoalkanes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 5,

    title: "Fit the Test Tube Bungs",

    description:
      "Loosely fit a bung into each test tube after the ethanol and bromoalkane have been added. This helps minimise evaporation while the mixtures are warmed in the water bath.",

    implementationSteps: [
      "Pick up the 1-Bromobutane test tube.",
      "Loosely fit a bung into the test tube.",
      "Repeat for the 2-Bromobutane test tube.",
      "Repeat for the 2-Bromo-2-methylpropane test tube.",
      "Check that all three bungs are loosely fitted.",
    ],

    image: "./bungTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 6,

    title: "Warm the Bromoalkane Mixtures",

    description:
      "Place the three test tubes into the warm water bath. Warming the mixtures to approximately the same temperature ensures that temperature does not affect the comparison between the different bromoalkanes.",

    implementationSteps: [
      "Pick up the beaker containing the warm water bath.",
      "Place the 1-Bromobutane test tube into the water bath.",
      "Place the 2-Bromobutane test tube into the water bath.",
      "Place the 2-Bromo-2-methylpropane test tube into the water bath.",
      "Make sure all three test tubes are standing securely in the water bath.",
      "Allow the mixtures to warm.",
    ],

    image: "./testTubesInWaterBath.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 7,

    title: "Prepare the Silver Nitrate",

    description:
      "Prepare three separate portions of silver nitrate solution. Each bromoalkane mixture must receive the same volume of silver nitrate so that their hydrolysis rates can be compared accurately.",

    implementationSteps: [
      "Select an empty test tube.",
      "Add 5 cm³ of 0.05 mol dm⁻³ silver nitrate solution.",
      "Prepare a second test tube containing 5 cm³ of silver nitrate.",
      "Prepare a third test tube containing 5 cm³ of silver nitrate.",
      "Place the three silver nitrate test tubes in the water bath.",
      "Allow all six solutions to reach approximately 50°C.",
    ],

    image: "./prepareSilverNitrate.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 8,

    title: "Start the Hydrolysis Reactions",

    description:
      "Add the warmed silver nitrate solution to each warmed bromoalkane mixture and begin timing immediately. Hydrolysis releases bromide ions, which react with silver ions to form a cloudy silver bromide precipitate.",

    implementationSteps: [
      "Remove a warmed bromoalkane test tube from the water bath.",
      "Remove the bung and add 5 cm³ of warmed silver nitrate solution.",
      "Start the timer as the silver nitrate is added.",
      "Replace the bung and mix the contents of the test tube.",
      "Watch for the first appearance of cloudiness or precipitate.",
      "Record the time taken.",
      "Repeat the same procedure for the remaining bromoalkanes.",
    ],

    image: "./startHydrolysisReaction.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: "9",

    title: "Measure the 1-Bromobutane Reaction",

    description:
      "Observe the primary bromoalkane reaction and measure the time taken for cloudiness or precipitate to appear.",

    implementationSteps: [
      "Start timing the 1-Bromobutane reaction.",
      "Observe the mixture carefully.",
      "Watch for cream cloudiness or precipitate.",
      "Record the reaction time.",
    ],

    image: "./compareHydrolysisResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 10,

    title: "Measure the 2-Bromobutane Reaction",

    description:
      "Observe the secondary bromoalkane reaction and measure the time taken for cloudiness or precipitate to appear.",

    implementationSteps: [
      "Start timing the 2-Bromobutane reaction.",
      "Observe the mixture carefully.",
      "Watch for cream cloudiness or precipitate.",
      "Record the reaction time.",
    ],

    image: "./compareHydrolysisResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 11,

    title: "Measure the 2-Bromo-2-methylpropane Reaction",

    description:
      "Observe the tertiary bromoalkane reaction and measure the time taken for cloudiness or precipitate to appear.",

    implementationSteps: [
      "Start timing the 2-Bromo-2-methylpropane reaction.",
      "Observe the mixture carefully.",
      "Watch for cream cloudiness or precipitate.",
      "Record the reaction time.",
    ],

    image: "./compareHydrolysisResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]