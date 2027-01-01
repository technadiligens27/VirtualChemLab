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

export const fehlingData = [
  {
    id: 1,

    topTitle:
      "Core Practical 8",

    label:
      "Identification of Organic Unknowns",

    title: (
      <>
        Fehling's
        <br />
        Solution Test
      </>
    ),

    reactionType:
      "Oxidation-Reduction Reaction",

    reactionIcon: "🧪",

    equation: [
      {
        id: "reactant-1",
        content: "Aldehyde",
      },
      {
        id: "plus-1",
        content: "+",
      },
      {
        id: "reactant-2",
        content: (
          <>
            Cu<sup>2+</sup>
          </>
        ),
      },
      {
        id: "arrow",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "product-1",
        content: "Carboxylate",
      },
      {
        id: "plus-2",
        content: "+",
      },
      {
        id: "product-2",
        content: (
          <>
            Cu<sub>2</sub>O
          </>
        ),
      },
    ],

    noticeTitle:
      "What You Should Notice",

    notices: [
      "Fehling's solution is initially deep blue.",
      "A brick-red precipitate forms when a suitable aldehyde is oxidised.",
      "Heating the reaction mixtures in a water bath encourages the reaction.",
      "Samples that give a negative result remain blue without forming a brick-red precipitate.",
    ],

    informationTitle:
      "What Happens",

    information: [
      <>
        We will investigate three unknown{" "}
        <strong>organic liquids</strong> and a known
        aldehyde using freshly prepared Fehling's solution.
      </>,

      <>
        We will warm all four samples in a{" "}
        <strong>hot water bath</strong> to encourage
        the oxidation-reduction reaction.
      </>,

      <>
        We will observe the formation of a{" "}
        <strong>brick-red precipitate</strong> to
        identify which unknown liquids give a
        positive aldehyde test.
      </>,
    ],

    importantTitle: "Important:",

    importantText:
      "Wear goggles and suitable gloves, avoid contact with alkaline Fehling's solution, and handle heated test tubes carefully.",

    buttonText: "Start Experiment",
  },
]

export const fehlingGuidelineData = [
  {
    id: 1,

    title: "Draw Fehling's Solution into the Pipette",

    description:
      "Use a dropping pipette to collect freshly prepared Fehling's solution from the reagent bottle. This deep-blue reagent is used to test for the presence of aldehydes in organic compounds.",

    implementationSteps: [
      "Pick up the dropping pipette.",
      "Pick up the Fehling's solution bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw the solution.",
    ],

    image: "./drawFehlingSolution.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 2,

    title: "Add Fehling's Solution to the Test Tubes",

    description:
      "Add the same quantity of Fehling's solution to each unknown organic liquid and the positive control. Using equal quantities of the reagent allows the reactions to be compared under similar experimental conditions.",

    implementationSteps: [
      "Position the pipette above the first test tube.",
      "Add Fehling's solution to the first unknown liquid.",
      "Move the pipette above the second test tube.",
      "Add the same quantity of Fehling's solution.",
      "Repeat the procedure for the third test tube.",
      "Add Fehling's solution to the fourth test tube.",
      "Return the pipette to the table.",
    ],

    image: "./addFehlingSolution.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 3,

    title: "Warm the Test Tubes",

    description:
      "Place all four test tubes into a hot water bath to encourage the oxidation-reduction reaction. Heating increases the reaction rate and allows a brick-red precipitate to form in samples that give a positive result.",

    implementationSteps: [
      "Pick up the prepared hot water bath.",
      "Position the water bath near the test tubes.",
      "Place all four test tubes into the water bath.",
      "Allow the reaction mixtures to warm.",
      "Observe each test tube carefully.",
    ],

    image: "./fehlingWaterBath.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 4,

    title: "Observe the Precipitate Formation",

    description:
      "Observe each reaction mixture while the test tubes are warmed. The formation of a brick-red copper(I) oxide precipitate indicates that copper(II) ions have been reduced during oxidation of the organic compound.",

    implementationSteps: [
      "Observe the first test tube carefully.",
      "Watch for the formation of a brick-red precipitate.",
      "Observe the reactions in the remaining test tubes.",
      "Allow the precipitate particles to settle.",
      "Identify which reaction mixtures remain blue.",
      "Record the observations of all four samples.",
    ],

    image: "./fehlingPrecipitateFormation.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 5,

    title: "Compare the Fehling's Test Results",

    description:
      "Compare the final appearance of all four reaction mixtures. A brick-red precipitate indicates a positive Fehling's test, while an unchanged blue solution without precipitate indicates a negative result under the experimental conditions.",

    implementationSteps: [
      "Observe the final appearance of all four test tubes.",
      "Identify which samples have formed a brick-red precipitate.",
      "Identify which samples have remained blue.",
      "Compare the unknown samples with the positive control.",
      "Record the positive and negative test results.",
      "Identify which unknown liquids may contain aldehyde groups.",
    ],

    image: "./compareFehlingResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]

export const halogenData = [
  {
    id: 1,

    topTitle:
      "Core Practical 8",

    label:
      "Identification of Organic Unknowns",

    title: (
      <>
        Halogen
        <br />
        Identification Test
      </>
    ),

    reactionType:
      "Hydrolysis and Precipitation Reaction",

    reactionIcon: "🧪",

    equation: [
      {
        id: "reactant-1",
        content: (
          <>
            Ag<sup>+</sup>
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
            X<sup>−</sup>
          </>
        ),
      },
      {
        id: "arrow",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "product-1",
        content: "AgX(s)",
      },
    ],

    noticeTitle:
      "What You Should Notice",

    notices: [
      "Hydrolysis releases halide ions from halogenoalkanes.",
      "Dilute nitric acid neutralises excess sodium hydroxide before silver nitrate is added.",
      "Silver chloride forms a white precipitate, silver bromide forms a cream precipitate, and silver iodide forms a yellow precipitate.",
      "Samples that do not release halide ions remain without a characteristic silver halide precipitate.",
    ],

    informationTitle:
      "What Happens",

    information: [
      <>
        We will investigate three unknown{" "}
        <strong>organic liquids</strong> to determine
        whether they contain halogens.
      </>,

      <>
        We will warm the samples with{" "}
        <strong>ethanol and dilute sodium hydroxide</strong>{" "}
        to encourage hydrolysis and release halide ions.
      </>,

      <>
        We will acidify the mixtures and add{" "}
        <strong>silver nitrate solution</strong> to
        identify the halide ions through characteristic
        precipitate formation.
      </>,
    ],

    importantTitle: "Important:",

    importantText:
      "Wear goggles and suitable gloves, avoid contact with chemical reagents, keep ethanol away from naked flames, and handle heated test tubes carefully.",

    buttonText: "Start Experiment",
  },
]

export const halogenGuidelineData = [


{
    id: 2,

    title: "Add Ethanolic Sodium Hydroxide",

    description:
      "Add ethanolic sodium hydroxide solution to each unknown organic liquid. Ethanol helps dissolve the organic samples, while hydroxide ions promote hydrolysis of halogenoalkanes, releasing halide ions into the reaction mixture.",

    implementationSteps: [
      "Pick up the ethanolic sodium hydroxide solution bottle.",
      "Measure the required quantity of ethanolic sodium hydroxide.",
      "Add the solution to the first test tube.",
      "Repeat the procedure for the second test tube.",
      "Add the same quantity to the third test tube.",
      "Return the apparatus to the table.",
    ],

    image: "./addHalogenSodiumHydroxide.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
},

  {
    id: 3,

    title: "Warm the Test Tubes",

    description:
      "Place all three test tubes into a warm water bath to encourage hydrolysis. Heating increases the reaction rate and allows halide ions to be released from any halogenoalkanes present.",

    implementationSteps: [
      "Pick up the prepared warm water bath.",
      "Position the water bath near the test tubes.",
      "Place all three test tubes into the water bath.",
      "Allow the reaction mixtures to warm for five minutes.",
      "Remove the test tubes and allow them to cool.",
    ],

    image: "./halogenWaterBath.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 4,

    title: "Acidify the Reaction Mixtures",

    description:
      "Add dilute nitric acid to each reaction mixture to neutralise excess sodium hydroxide. This prevents hydroxide ions from interfering with the silver nitrate test by forming silver oxide.",

    implementationSteps: [
      "Pick up a clean dropping pipette.",
      "Draw dilute nitric acid into the pipette.",
      "Add dilute nitric acid to the first test tube.",
      "Repeat the procedure for the second test tube.",
      "Acidify the reaction mixture in the third test tube.",
      "Return the pipette to the table.",
    ],

    image: "./acidifyHalogenMixtures.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 5,

    title: "Draw Silver Nitrate into the Pipette",

    description:
      "Use a clean dropping pipette to collect silver nitrate solution from the reagent bottle. Silver nitrate reacts with chloride, bromide and iodide ions to form characteristic insoluble precipitates.",

    implementationSteps: [
      "Pick up the clean dropping pipette.",
      "Pick up the silver nitrate bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw the solution.",
    ],

    image: "./drawHalogenSilverNitrate.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 6,

    title: "Add Silver Nitrate to the Test Tubes",

    description:
      "Add silver nitrate solution to each acidified reaction mixture. If chloride, bromide or iodide ions are present, they will react with silver ions to form a silver halide precipitate.",

    implementationSteps: [
      "Position the pipette above the first test tube.",
      "Add silver nitrate solution to the first sample.",
      "Move the pipette above the second test tube.",
      "Add the same quantity of silver nitrate solution.",
      "Repeat the procedure for the third test tube.",
      "Return the pipette to the table.",
    ],

    image: "./acidifyHalogenMixtures.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 7,

    title: "Observe the Precipitate Formation",

    description:
      "Observe each reaction mixture carefully after adding silver nitrate solution. The formation and colour of a silver halide precipitate can be used to identify the halide ions released during hydrolysis.",

    implementationSteps: [
      "Observe the first test tube carefully.",
      "Watch for cloudiness or precipitate formation.",
      "Observe the reactions in the remaining test tubes.",
      "Allow any precipitate particles to settle.",
      "Identify the colour of each precipitate formed.",
      "Record the observations of all three samples.",
    ],

    image: "./halogenPrecipitateFormation.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 8,

    title: "Compare the Halogen Test Results",

    description:
      "Compare the final appearance of all three reaction mixtures. White, cream and yellow precipitates indicate chloride, bromide and iodide ions respectively, while the absence of a precipitate indicates a negative result under the experimental conditions.",

    implementationSteps: [
      "Observe the final appearance of all three test tubes.",
      "Identify which samples have formed a precipitate.",
      "Compare the colours of the precipitates.",
      "Identify which samples remain without a precipitate.",
      "Record the positive and negative test results.",
      "Identify the possible halogens present in the unknown liquids.",
    ],

    image: "./compareHalogenResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]

export const silverNitrateData = [
  {
    id: 1,

    topTitle:
      "Core Practical 8",

    label:
      "Identification of Inorganic Unknowns",

    title: (
      <>
        Silver Nitrate
        <br />
        Test
      </>
    ),

    reactionType:
      "Precipitation Reaction",

    reactionIcon: "🧪",

    equation: [
      {
        id: "reactant-1",
        content: (
          <>
            Ag<sup>+</sup>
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
            X<sup>−</sup>
          </>
        ),
      },
      {
        id: "arrow",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "product-1",
        content: "AgX(s)",
      },
    ],

    noticeTitle:
      "What You Should Notice",

    notices: [
      "Carbonate ions produce carbon dioxide gas when dilute nitric acid is added.",
      "Silver chloride forms a white precipitate, silver bromide forms a cream precipitate, and silver iodide forms a yellow precipitate.",
      "Silver chloride dissolves in dilute ammonia, while silver bromide requires concentrated ammonia to dissolve.",
      "Silver iodide remains insoluble in both dilute and concentrated ammonia.",
    ],

    informationTitle:
      "What Happens",

    information: [
      <>
        We will investigate three unknown{" "}
        <strong>inorganic solutions</strong> to determine
        whether they contain halide ions.
      </>,

      <>
        We will add <strong>dilute nitric acid</strong>{" "}
        followed by silver nitrate solution to observe
        characteristic precipitate formation.
      </>,

      <>
        We will use <strong>dilute and concentrated ammonia</strong>{" "}
        to investigate the solubility of the precipitate
        and confirm the identity of the halide ions.
      </>,
    ],

    importantTitle: "Important:",

    importantText:
      "Wear goggles and suitable gloves, avoid contact with nitric acid and silver nitrate, and handle ammonia solutions in a suitable fume cupboard under laboratory supervision.",

    buttonText: "Start Experiment",
  },
]

export const silverNitrateGuidelineData = [
  {
    id: 1,

    title: "Draw Dilute Nitric Acid into the Pipette",

    description:
      "Use a clean dropping pipette to collect dilute nitric acid from the reagent bottle. Nitric acid removes carbonate ions that could interfere with the silver nitrate test.",

    implementationSteps: [
      "Pick up the clean dropping pipette.",
      "Pick up the dilute nitric acid bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw the solution.",
    ],

    image: "./drawLiquid.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 2,

    title: "Acidify the Unknown Solutions",

    description:
      "Add dilute nitric acid to each unknown inorganic solution. Carbonate ions react with the acid to produce carbon dioxide gas, preventing them from interfering with the silver nitrate test.",

    implementationSteps: [
      "Position the pipette above the first test tube.",
      "Add dilute nitric acid to the first unknown solution.",
      "Repeat the procedure for the second test tube.",
      "Add dilute nitric acid to the third test tube.",
      "Observe whether any gas bubbles are produced.",
      "Allow any effervescence to finish.",
      "Return the pipette to the table.",
    ],

    image: "./addToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 3,

    title: "Draw Silver Nitrate into the Pipette",

    description:
      "Use a clean dropping pipette to collect silver nitrate solution from the reagent bottle. Silver nitrate reacts with halide ions to form characteristic insoluble silver halide precipitates.",

    implementationSteps: [
      "Pick up the clean dropping pipette.",
      "Pick up the silver nitrate bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw the solution.",
    ],

    image: "./drawLiquid.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 4,

    title: "Add Silver Nitrate to the Test Tubes",

    description:
      "Add the same quantity of silver nitrate solution to each acidified inorganic solution. Halide ions react with silver ions to produce precipitates with characteristic colours.",

    implementationSteps: [
      "Position the pipette above the first test tube.",
      "Add silver nitrate solution to the first sample.",
      "Move the pipette above the second test tube.",
      "Add the same quantity of silver nitrate solution.",
      "Repeat the procedure for the third test tube.",
      "Return the pipette to the table.",
    ],

    image: "./addToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 5,

    title: "Observe the Precipitate Formation",

    description:
      "Observe each reaction mixture carefully after adding silver nitrate solution. White, cream and yellow precipitates indicate the possible presence of chloride, bromide and iodide ions respectively.",

    implementationSteps: [
      "Observe the first test tube carefully.",
      "Watch for cloudiness or precipitate formation.",
      "Observe the reactions in the remaining test tubes.",
      "Allow any precipitate particles to settle.",
      "Identify the colour of the precipitate formed.",
      "Record the observations of all three samples.",
    ],

    image: "./silverNitratePrecipitateFormation.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 6,

    title: "Add Dilute Ammonia Solution",

    description:
      "Add dilute ammonia solution to the test tube containing the precipitate. Silver chloride dissolves in dilute ammonia, while silver bromide and silver iodide remain largely undissolved.",

    implementationSteps: [
      "Pick up a clean dropping pipette.",
      "Draw dilute ammonia solution into the pipette.",
      "Position the pipette above the first test tube.",
      "Add dilute ammonia solution to the precipitate.",
      "Observe whether the precipitate dissolves.",
      "Record the appearance of the reaction mixture.",
    ],

    image: "./addToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 7,

    title: "Add Concentrated Ammonia Solution",

    description:
      "Add sufficient concentrated ammonia solution to the remaining precipitate. Silver bromide dissolves in concentrated ammonia to form a colourless solution, while silver iodide remains insoluble.",

    implementationSteps: [
      "Pick up a clean dropping pipette.",
      "Draw concentrated ammonia solution into the pipette.",
      "Position the pipette above the first test tube.",
      "Add concentrated ammonia solution to the precipitate.",
      "Observe the gradual disappearance of the precipitate.",
      "Observe whether the reaction mixture becomes clear.",
      "Record the final appearance of the reaction mixture.",
    ],

    image: "./addToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 8,

    title: "Compare the Silver Nitrate Test Results",

    description:
      "Compare the recorded observations from the silver nitrate and ammonia tests. The colour of the precipitate and its solubility in ammonia can be used together to identify the halide ions present.",

    implementationSteps: [
      "Review the observations of all three test tubes.",
      "Identify which sample formed a precipitate.",
      "Recall the original colour of the precipitate.",
      "Compare its solubility in dilute and concentrated ammonia.",
      "Record the positive and negative test results.",
      "Identify the halide ions present in the unknown sample.",
    ],

    image: "./compareSilverNitrateResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]

export const bariumChlorideData = [
  {
    id: 1,

    topTitle:
      "Core Practical 8",

    label:
      "Identification of Inorganic Unknowns",

    title: (
      <>
        Barium Chloride
        <br />
        Test
      </>
    ),

    reactionType:
      "Precipitation Reaction",

    reactionIcon: "🧪",

    equation: [
      {
        id: "reactant-1",
        content: (
          <>
            Ba<sup>2+</sup>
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
            SO<sub>4</sub><sup>2−</sup>
          </>
        ),
      },
      {
        id: "arrow",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "product-1",
        content: (
          <>
            BaSO<sub>4</sub>(s)
          </>
        ),
      },
    ],

    noticeTitle:
      "What You Should Notice",

    notices: [
      "Carbonate ions produce carbon dioxide gas when dilute hydrochloric acid is added.",
      "Dilute hydrochloric acid removes carbonate ions that could interfere with the barium chloride test.",
      "Barium ions react with sulfate ions to form an insoluble white precipitate of barium sulfate.",
      "Samples without sulfate ions remain without a characteristic white precipitate under the experimental conditions.",
    ],

    informationTitle:
      "What Happens",

    information: [
      <>
        We will investigate three unknown{" "}
        <strong>inorganic solutions</strong> to determine
        whether they contain sulfate ions.
      </>,

      <>
        We will add <strong>dilute hydrochloric acid</strong>{" "}
        to remove carbonate ions that could interfere
        with the precipitation reaction.
      </>,

      <>
        We will add <strong>barium chloride solution</strong>{" "}
        and observe the formation of a{" "}
        <strong>white precipitate</strong> to identify
        the presence of sulfate ions.
      </>,
    ],

    importantTitle: "Important:",

    importantText:
      "Wear goggles and suitable gloves, avoid contact with hydrochloric acid and toxic barium chloride solution, and handle all chemical reagents under appropriate laboratory supervision.",

    buttonText: "Start Experiment",
  },
]

export const bariumChlorideGuidelineData = [
  {
    id: 1,

    title: "Draw Dilute Hydrochloric Acid into the Pipette",

    description:
      "Use a clean dropping pipette to collect dilute hydrochloric acid from the reagent bottle. Hydrochloric acid removes carbonate ions that could interfere with the barium chloride test.",

    implementationSteps: [
      "Pick up the clean dropping pipette.",
      "Pick up the dilute hydrochloric acid bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw the solution.",
    ],

    image: "./drawLiquid.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 2,

    title: "Acidify the Unknown Solutions",

    description:
      "Add dilute hydrochloric acid to each unknown inorganic solution. Carbonate ions react with the acid to produce carbon dioxide gas, preventing them from interfering with the barium chloride test.",

    implementationSteps: [
      "Add dilute hydrochloric acid to the first unknown solution.",
      "Repeat the procedure for the second test tube.",
      "Add dilute hydrochloric acid to the third test tube.",
      "Observe whether any gas bubbles are produced.",
      "Ensure sufficient acid has been added and allow any effervescence to finish.",
    ],

    image: "./addToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 3,

    title: "Draw Barium Chloride into the Pipette",

    description:
      "Use a clean dropping pipette to collect barium chloride solution from the reagent bottle. Barium chloride provides barium ions that react with sulfate ions to form an insoluble white precipitate.",

    implementationSteps: [
      "Pick up the clean dropping pipette.",
      "Pick up the barium chloride bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw the solution.",
    ],

    image: "./drawLiquid.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 4,

    title: "Add Barium Chloride to the Test Tubes",

    description:
      "Add the same quantity of barium chloride solution to each acidified inorganic solution. If sulfate ions are present, they will react with barium ions to form a white precipitate of barium sulfate.",

    implementationSteps: [
      "Position the pipette above the first test tube.",
      "Add barium chloride solution to the first sample.",
      "Move the pipette above the second test tube.",
      "Add the same quantity of barium chloride solution.",
      "Repeat the procedure for the third test tube.",
      "Return the pipette to the table.",
    ],

    image: "./addToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 5,

    title: "Observe the Precipitate Formation",

    description:
      "Observe each reaction mixture carefully after adding barium chloride solution. The formation of an insoluble white precipitate of barium sulfate indicates the presence of sulfate ions in the unknown sample.",

    implementationSteps: [
      "Observe the first test tube carefully.",
      "Watch for cloudiness or white precipitate formation.",
      "Observe the reactions in the remaining test tubes.",
      "Allow any precipitate particles to settle.",
      "Identify which sample has formed a white precipitate.",
      "Record the observations of all three samples.",
    ],

    image: "./bariumChloridePrecipitateFormation.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 6,

    title: "Compare the Barium Chloride Test Results",

    description:
      "Compare the final appearance of all three reaction mixtures. The formation of a white precipitate after acidification indicates a positive sulfate ion test, while the absence of a precipitate indicates a negative result under the experimental conditions.",

    implementationSteps: [
      "Observe the final appearance of all three test tubes.",
      "Identify which sample has formed a white precipitate.",
      "Identify which samples remain clear and colourless.",
      "Compare the observations of all three samples.",
      "Record the positive and negative test results.",
      "Identify which unknown sample contains sulfate ions.",
    ],

    image: "./compareBariumChlorideResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]

export const carbonateIonData = [
  {
    id: 1,

    topTitle:
      "Core Practical 8",

    label:
      "Identification of Inorganic Unknowns",

    title: (
      <>
        Carbonate Ion
        <br />
        Test
      </>
    ),

    reactionType:
      "Gas Evolution and Precipitation Reaction",

    reactionIcon: "🧪",

    equation: [
      {
        id: "reactant-1",
        content: (
          <>
            CO<sub>3</sub><sup>2−</sup>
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
            2H<sup>+</sup>
          </>
        ),
      },
      {
        id: "arrow",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "product-1",
        content: (
          <>
            CO<sub>2</sub>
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
            H<sub>2</sub>O
          </>
        ),
      },
    ],

    noticeTitle:
      "What You Should Notice",

    notices: [
      "Carbonate ions react with dilute hydrochloric acid to release carbon dioxide gas.",
      "Effervescence occurs in the test tube containing carbonate ions.",
      "Carbon dioxide passes through the delivery tube and bubbles through the limewater.",
      "Limewater turns milky white due to the formation of insoluble calcium carbonate.",
    ],

    informationTitle:
      "What Happens",

    information: [
      <>
        We will investigate a fresh sample of{" "}
        <strong>Unknown Z</strong> to confirm the
        presence of carbonate ions.
      </>,

      <>
        We will add <strong>dilute hydrochloric acid</strong>{" "}
        to the unknown solution and observe the
        production of carbon dioxide gas.
      </>,

      <>
        We will pass the gas through{" "}
        <strong>limewater</strong> using a delivery tube
        and observe the formation of a{" "}
        <strong>milky white precipitate</strong>.
      </>,
    ],

    importantTitle: "Important:",

    importantText:
      "Wear goggles and suitable gloves, avoid contact with hydrochloric acid, ensure the delivery tube is unobstructed, and handle all apparatus under appropriate laboratory supervision.",

    buttonText: "Start Experiment",
  },
]

export const carbonateIonGuidelineData = [
  {
    id: 1,

    title: "Draw Dilute Hydrochloric Acid into the Pipette",

    description:
      "Use a clean dropping pipette to collect dilute hydrochloric acid from the reagent bottle. Hydrochloric acid reacts with carbonate ions to produce carbon dioxide gas, water and a salt.",

    implementationSteps: [
      "Pick up the clean dropping pipette.",
      "Pick up the dilute hydrochloric acid bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw the solution.",
    ],

    image: "./drawLiquid.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 2,

    title: "Add Hydrochloric Acid to Unknown Z",

    description:
      "Add dilute hydrochloric acid to the third test tube containing a fresh sample of Unknown Z. If carbonate ions are present, they will react with the acid to release carbon dioxide gas.",

    implementationSteps: [
      "Ensure the delivery tube and limewater are ready.",
      "Position the pipette above the third test tube.",
      "Add dilute hydrochloric acid to Unknown Z.",
      "Observe the formation of gas bubbles.",
      "Immediately proceed to connect the delivery tube.",
    ],

    image: "./addToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 3,

    title: "Connect the Delivery Tube",

    description:
      "Connect the third test tube to the fourth test tube using a rubber bung and delivery tube. This allows the carbon dioxide gas produced during the reaction to pass into the limewater.",

    implementationSteps: [
      "Pick up the rubber bung with the delivery tube.",
      "Position the rubber bung above the third test tube.",
      "Secure the rubber bung into the opening.",
      "Position the other end of the delivery tube inside the fourth test tube.",
      "Ensure the outlet is submerged in the limewater.",
    ],

    image: "./connectCarbonateDeliveryTube.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 4,

    title: "Observe the Carbon Dioxide Production",

    description:
      "Observe the effervescence in the third test tube as carbonate ions react with hydrochloric acid. The carbon dioxide gas travels through the delivery tube and bubbles through the limewater.",

    implementationSteps: [
      "Observe the reaction in the third test tube.",
      "Watch the gas bubbles rising through the solution.",
      "Observe the gas entering the fourth test tube.",
      "Watch the bubbles rising through the limewater.",
      "Observe any changes in the appearance of the limewater.",
    ],

    image: "./carbonateGasProduction.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 5,

    title: "Observe the Limewater Reaction",

    description:
      "Observe the limewater as carbon dioxide gas passes through it. Carbon dioxide reacts with calcium hydroxide to form insoluble calcium carbonate, causing the limewater to gradually become milky white.",

    implementationSteps: [
      "Observe the fourth test tube carefully.",
      "Watch the colourless limewater gradually become cloudy.",
      "Observe the formation of fine white calcium carbonate particles.",
      "Identify the milky white appearance of the limewater.",
      "Record the positive carbon dioxide test result.",
    ],

    image: "./carbonateLimewaterReaction.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 6,

    title: "Review the Carbonate Ion Test Results",

    description:
      "Review the observations from both test tubes. Effervescence after adding dilute hydrochloric acid and the formation of milky white limewater confirm the production of carbon dioxide, providing evidence of carbonate ions in Unknown Z.",

    implementationSteps: [
      "Remove the delivery tube from the limewater before removing the rubber bung.",
      "Review the gas production in the third test tube.",
      "Observe the final appearance of the limewater.",
      "Identify the white precipitate as calcium carbonate.",
      "Record the positive carbonate ion test result.",
      "Confirm the presence of carbonate ions in Unknown Z.",
    ],

    image: "./compareCarbonateIonResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]

export const chlorineWaterData = [
  {
    id: 1,

    topTitle:
      "Core Practical 8",

    label:
      "Identification of Inorganic Unknowns",

    title: (
      <>
        Chlorine Water
        <br />
        Test
      </>
    ),

    reactionType:
      "Halogen Displacement Reaction",

    reactionIcon: "🧪",

    equation: [
      {
        id: "reactant-1",
        content: (
          <>
            Cl<sub>2</sub>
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
            2Br<sup>−</sup>
          </>
        ),
      },
      {
        id: "arrow",
        content: "→",
        className: "reaction-one-arrow",
      },
      {
        id: "product-1",
        content: (
          <>
            Br<sub>2</sub>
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
            2Cl<sup>−</sup>
          </>
        ),
      },
    ],

    noticeTitle:
      "What You Should Notice",

    notices: [
      "Chlorine water is initially pale yellow-green.",
      "Chlorine displaces bromide ions to produce orange-coloured bromine.",
      "Cyclohexane is immiscible with water and forms a separate upper organic layer.",
      "An orange cyclohexane layer indicates the presence of bromide ions.",
    ],

    informationTitle:
      "What Happens",

    information: [
      <>
        We will investigate three unknown{" "}
        <strong>inorganic solutions</strong> to confirm
        the presence of bromide ions.
      </>,

      <>
        We will add <strong>chlorine water</strong>{" "}
        to the unknown solutions to observe
        characteristic colour changes caused by
        halogen displacement.
      </>,

      <>
        We will add <strong>cyclohexane</strong>{" "}
        and gently mix the solutions to observe
        the formation of two separate liquid layers.
        An <strong>orange upper layer</strong> indicates
        the presence of bromide ions.
      </>,
    ],

    importantTitle: "Important:",

    importantText:
      "Wear goggles and suitable gloves, handle chlorine water in a suitable fume cupboard, keep highly flammable cyclohexane away from ignition sources, and work under appropriate laboratory supervision.",

    buttonText: "Start Experiment",
  },
]

export const chlorineWaterGuidelineData = [
  {
    id: 1,

    title: "Draw Chlorine Water into the Pipette",

    description:
      "Use a clean dropping pipette to collect chlorine water from the reagent bottle. Chlorine is a reactive halogen that can displace bromide ions from aqueous solutions.",

    implementationSteps: [
      "Pick up the clean dropping pipette.",
      "Pick up the chlorine water bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw the solution.",
    ],

    image: "./drawLiquid.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 2,

    title: "Add Chlorine Water to the Test Tubes",

    description:
      "Add chlorine water to each unknown inorganic solution. Chlorine displaces bromide ions to produce bromine, resulting in an orange colour when bromide ions are present.",

    implementationSteps: [
      "Position the pipette above the first test tube.",
      "Add chlorine water to the first unknown solution.",
      "Move the pipette above the second test tube.",
      "Add the same quantity of chlorine water.",
      "Repeat the procedure for the third test tube.",
      "Return the pipette to the table.",
    ],

    image: "./addToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 3,

    title: "Observe the Halogen Displacement Reaction",

    description:
      "Observe the colour changes in the three reaction mixtures. Chlorine displaces bromide ions to produce orange-coloured bromine. Slight effervescence may also occur in the sample containing carbonate ions.",

    implementationSteps: [
      "Observe the first test tube carefully.",
      "Watch for a colour change from colourless to orange.",
      "Observe the appearance of the second test tube.",
      "Observe any gas bubbles in the third test tube.",
      "Compare the colours of all three reaction mixtures.",
    ],

    image: "./chlorineWaterReaction.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 4,

    title: "Draw Cyclohexane into the Pipette",

    description:
      "Use a clean dropping pipette to collect cyclohexane from the reagent bottle. Cyclohexane is a colourless organic solvent in which bromine dissolves readily, making its characteristic colour easier to identify.",

    implementationSteps: [
      "Pick up the clean dropping pipette.",
      "Pick up the cyclohexane bottle with the other hand.",
      "Squeeze the pipette filler.",
      "Position the pipette inside the reagent bottle.",
      "Release the pipette filler to draw cyclohexane.",
    ],

    image: "./drawLiquid.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 5,

    title: "Add Cyclohexane to the Test Tubes",

    description:
      "Add cyclohexane to each reaction mixture. Cyclohexane is immiscible with water and less dense than water, allowing it to form a separate upper organic layer.",

    implementationSteps: [
      "Position the pipette above the first test tube.",
      "Add cyclohexane to the first reaction mixture.",
      "Move the pipette above the second test tube.",
      "Add the same quantity of cyclohexane.",
      "Repeat the procedure for the third test tube.",
      "Return the pipette to the table.",
    ],

    image: "./addToTestTubes.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 6,

    title: "Swirl the Reaction Mixtures",

    description:
      "Gently swirl the reaction mixtures to increase contact between the aqueous and organic liquids. This allows the bromine produced during the displacement reaction to dissolve in the cyclohexane layer.",

    implementationSteps: [
      "Gently swirl the three test tubes.",
      "Complete three swirling movements.",
      "Allow the reaction mixtures to mix thoroughly.",
      "Stop swirling the test tubes.",
      "Allow the test tubes to return to their upright positions.",
    ],

    image: "./swirlChlorineWater.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 7,

    title: "Observe the Liquid Layer Separation",

    description:
      "Allow the reaction mixtures to settle until two separate liquid layers become visible. Cyclohexane forms the upper organic layer, while the aqueous solution forms the lower layer. Bromine gives the organic layer a characteristic orange colour.",

    implementationSteps: [
      "Allow all three reaction mixtures to settle.",
      "Observe the formation of two separate liquid layers.",
      "Identify the upper cyclohexane layer.",
      "Identify the lower aqueous layer.",
      "Observe the orange upper layer in the first test tube.",
      "Compare the upper layer colours of all three samples.",
    ],

    image: "./chlorineWaterLayerSeparation.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },

  {
    id: 8,

    title: "Compare the Chlorine Water Test Results",

    description:
      "Compare the final appearance of the upper organic layers in all three test tubes. An orange cyclohexane layer indicates a positive bromide ion test, while the absence of an orange layer indicates a negative result under the experimental conditions.",

    implementationSteps: [
      "Observe the final appearance of all three test tubes.",
      "Identify which sample has formed an orange upper layer.",
      "Compare the colours of the remaining organic layers.",
      "Record the positive and negative test results.",
      "Recall the observations from the silver nitrate test.",
      "Confirm the presence of bromide ions in Unknown X.",
    ],

    image: "./compareChlorineWaterResults.webp",

    onButtonContinue: () => {
      setHessGuidelineNumber(false)
    },
  },
]