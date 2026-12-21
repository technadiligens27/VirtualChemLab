export const unknownAnalysisReactionData = [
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