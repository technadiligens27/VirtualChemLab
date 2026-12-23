export const bromineData = [
  {
    id: 1,

    topTitle:
      "Core Practical 8",

    label:
      "Identification of Unknown Substances",

    title: (
      <>
        Analysis of Inorganic
        <br />
        and Organic Unknowns
      </>
    ),

    reactionType:
      "Qualitative Analysis",

    reactionIcon: "🧪",

    equation: [
      {
        id: "reactant-1",
        content: "Unknown",
      },
      {
        id: "arrow-1",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "reactant-2",
        content: "Test",
      },
      {
        id: "arrow-2",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "product-1",
        content: "Observation",
      },
      {
        id: "arrow-3",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "product-2",
        content: "Identification",
      },
    ],

    noticeTitle:
      "What You Should Notice",

    notices: [
      "Bromine water changes from orange to colourless in the presence of an alkene.",
      "Acidified potassium dichromate changes from orange to green when oxidising certain alcohols.",
      "Different ions produce characteristic precipitates.",
      "Carbonate ions produce carbon dioxide gas when treated with dilute acid.",
    ],

    informationTitle:
      "What Happens",

    information: [
      <>
        We will investigate three unknown{" "}
        <strong>organic liquids</strong> using different
        chemical reagents to identify their functional groups.
      </>,

      <>
        We will test three unknown{" "}
        <strong>inorganic solids</strong> to identify the
        anions present in each substance.
      </>,

      <>
        We will observe <strong>colour changes</strong>,{" "}
        <strong>precipitate formation</strong> and{" "}
        <strong>gas production</strong> to identify the
        unknown substances.
      </>,
    ],

    importantTitle: "Important:",

    importantText:
      "Wear goggles and suitable gloves, use clean test tubes for each test and handle chemical reagents under appropriate laboratory supervision.",

    buttonText: "Start Experiment",
  },
]

export const bromineWaterGuidelineData = [
  {
    id: 1,

    title: "Prepare the Unknown Organic Liquids",

    description:
      "Prepare three labelled test tubes containing the unknown organic liquids. Correct labelling allows the observations from the bromine water test to be matched to each unknown sample.",

    implementationSteps: [
      "Prepare three clean test tubes.",
      "Label each test tube according to its unknown sample.",
      "Add the appropriate unknown organic liquid to each test tube.",
      "Place all three test tubes in the test tube rack.",
      "Ensure that each unknown sample can be clearly identified.",
    ],

    image: "./prepareUnknownOrganicLiquids.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 2,

    title: "Draw Bromine Water into the Pipette",

    description:
      "Use a dropping pipette to collect bromine water from the reagent bottle. Bromine water is an orange-coloured reagent used to test for unsaturation in organic compounds.",

    implementationSteps: [
      "Pick up the dropping pipette.",
      "Pick up the bromine water bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the bromine water bottle.",
      "Release the pipette filler to draw bromine water.",
    ],

    image: "./drawBromineWater.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 3,

    title: "Add Bromine Water to the Test Tubes",

    description:
      "Add the same quantity of bromine water to each test tube containing an unknown organic liquid. Using equal quantities of the reagent allows the colour changes to be compared under similar conditions.",

    implementationSteps: [
      "Position the pipette above the first test tube.",
      "Add bromine water to the first unknown liquid.",
      "Move the pipette above the second test tube.",
      "Add the same quantity of bromine water.",
      "Repeat the procedure for the third test tube.",
      "Return the pipette to the table.",
    ],

    image: "./addBromineWater.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

{
  id: 4,

  title: "Swirl and Test the Unknown Liquids",

  description:
    "Gently swirl each test tube to thoroughly mix the unknown organic liquid with bromine water. Observe whether the orange colour disappears or remains unchanged in each tube.",

  implementationSteps: [
    "Gently swirl the first test tube three times.",
    "Observe and record whether the bromine water is decolourised.",
    "Repeat the same procedure for the second test tube.",
    "Repeat the same procedure for the third test tube.",
    "Compare the colour changes in all three test tubes.",
  ],

  image: "./swirlBromineWater.webp",

  onButtonContinue: () => {
    setHessGuidelineNumber(false)
  },
},
  {
    id: 6,

    title: "Compare the Bromine Water Results",

    description:
      "Compare the final colours of the three reaction mixtures. Decolourisation of bromine water indicates a positive result and suggests possible unsaturation, while an unchanged orange colour indicates a negative result.",

    implementationSteps: [
      "Observe all three test tubes carefully.",
      "Identify which mixtures have become colourless.",
      "Identify which mixtures have retained their orange colour.",
      "Record the positive and negative test results.",
      "Compare the chemical reactivity of the unknown liquids.",
    ],

    image: "./compareBromineWaterResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]

export const potassiumDichromateData = [
  {
    id: 1,

    topTitle:
      "Core Practical 8",

    label:
      "Identification of Organic Unknowns",

    title: (
      <>
        Acidified Potassium
        <br />
        Dichromate Test
      </>
    ),

    reactionType:
      "Oxidation Reaction",

    reactionIcon: "🧪",

    equation: [
      {
        id: "reactant-1",
        content: "Alcohol",
      },
      {
        id: "plus-1",
        content: "+",
      },
      {
        id: "reactant-2",
        content: "[O]",
      },
      {
        id: "arrow",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "product-1",
        content: "Aldehyde / Ketone",
      },
      {
        id: "plus-2",
        content: "+",
      },
      {
        id: "product-2",
        content: (
          <>
            H<sub>2</sub>O
          </>
        ),
      },
    ],

    noticeTitle:
      "What You Should Notice",

    notices: [
      "Acidified potassium dichromate(VI) solution is initially orange.",
      "The solution changes from orange to green when a primary or secondary alcohol is oxidised.",
      "A warm water bath increases the rate of oxidation.",
      "Samples that do not react under these conditions remain orange.",
    ],

    informationTitle:
      "What Happens",

    information: [
      <>
        We will investigate three unknown{" "}
        <strong>organic liquids</strong> using acidified
        potassium dichromate(VI) solution.
      </>,

      <>
        We will warm the samples in a{" "}
        <strong>60°C water bath</strong> to encourage
        the oxidation reaction.
      </>,

      <>
        We will observe the{" "}
        <strong>orange-to-green colour change</strong>{" "}
        to identify which unknown liquid contains an
        oxidisable functional group.
      </>,
    ],

    importantTitle: "Important:",

    importantText:
      "Wear goggles and suitable gloves, avoid contact with acidified potassium dichromate(VI), and handle heated test tubes carefully.",

    buttonText: "Start Experiment",
  },
]


export const potassiumDichromateGuidelineData = [


  {
    id: 2,

    title: "Draw Potassium Dichromate into the Pipette",

    description:
      "Use a dropping pipette to collect acidified potassium dichromate(VI) solution from the reagent bottle. This orange-coloured reagent is used to identify organic compounds that can undergo oxidation.",

    implementationSteps: [
      "Pick up the dropping pipette.",
      "Pick up the potassium dichromate bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw the solution.",
    ],

    image: "./pottassium-dichromate-draw.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 3,

    title: "Add Potassium Dichromate to the Test Tubes",

    description:
      "Add the same quantity of acidified potassium dichromate(VI) solution to each unknown organic liquid. Using equal quantities of the reagent allows the oxidation reactions to be compared under similar conditions.",

    implementationSteps: [
      "Position the pipette above the first test tube.",
      "Add acidified potassium dichromate to the first unknown liquid.",
      "Move the pipette above the second test tube.",
      "Add the same quantity of potassium dichromate solution.",
      "Repeat the procedure for the third test tube.",
      "Return the pipette to the table.",
    ],

    image: "./addPotassiumDichromate.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 5,

    title: "Observe the Oxidation Reactions",

    description:
      "Observe the colour of each reaction mixture while the test tubes are warmed. A change from orange to green indicates that the acidified potassium dichromate(VI) has been reduced during oxidation of the organic compound.",

    implementationSteps: [
      "Observe the first test tube carefully.",
      "Watch for a colour change from orange to green.",
      "Observe the reactions in the remaining test tubes.",
      "Identify which reaction mixtures remain orange.",
      "Record the colour changes of all three samples.",
    ],

    image: "./oxidation.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 6,

    title: "Compare the Potassium Dichromate Results",

    description:
      "Compare the final colours of the three reaction mixtures. A green colour indicates a positive oxidation test, while an unchanged orange colour indicates that oxidation has not occurred under the experimental conditions.",

    implementationSteps: [
      "Observe the final colours of all three test tubes.",
      "Identify which mixtures have turned green.",
      "Identify which mixtures have remained orange.",
      "Record the positive and negative test results.",
      "Compare the oxidation behaviour of the unknown organic liquids.",
    ],

    image: "./comparePotassiumDichromateResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]