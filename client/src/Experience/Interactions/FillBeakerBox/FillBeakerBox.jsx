import "./FillBeakerBox.css"
import { useContext, useEffect, useState } from "react"
import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext"
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext"

const FillBeakerBox = () => {
  const {
    setIsFillBeakerBoxOpen,
    setIsFillUpBeaker,
    fillBeakerHand,
    setLeftBeakerFillData,
    setRightBeakerFillData,fillBeakerModel
  } = useContext(InteractionContext)



  const {setSelectedLesson,selectedLesson,isMainGuideline,
    lessonStep,setLessonStep,setShowErrorMsgNo} = useContext(MainGuidelineContext)

  const [selectedAcidData, setSelectedAcidData] = useState({
    name: "",
    color: "",
  })

  const [selectedAmount, setSelectedAmount] = useState("")

// const acids = [
//   // { name: "Salt (NaCl)", color: "#F5F5F5",imgPath:'./water.webp' },
//   { name: "Water (H2O)", color: "#0073a0",imgPath:'./water.webp' },
//   { name: "Universal indicator", color: "#4ade80",imgPath:'./IndicatorSolution.webp' },
//   { name: "Hydrochloric Acid (HCl)", color: "#f8fafc",imgPath:'./Hcl.webp' },
//   { name: "Sodium Hydroxide (NaOH)", color: "#e0f2fe",imgPath:'./Protein.webp' },
//   { name: "Starch solution", color: "#e5e7eb",imgPath:'./starch.webp' },
//   { name: "Iodine solution", color: "#92400e",imgPath:'./Iodine.webp' },
//   { name: "Copper Sulfate (CuSO4)", color: "#2563eb",imgPath:'./CuSo4.webp' }, 
//   { name: "Protein Sample", color: "#F5F1D8",imgPath:'./Protein.webp' },
//   { name: "Biuret Reagent", color: "#2F80ED",imgPath:'./Buirette.webp' },
// ]

  const getAcids = ()=>{
    if([10,10.4].includes(selectedLesson)){
      return [
        { name: "Water (H2O)", color: "#0073a0", imgPath: "./water.webp" },
        { name: "Ethanol (C2H5OH)", color: "#f3f4f6", imgPath: "./Ethanol.webp" },
        { name: "Hydrochloric Acid (HCl)", color: "#f8fafc", imgPath: "./Hcl.webp" },
        { name: "Sodium Hydroxide (NaOH)", color: "#e0f2fe", imgPath: "./Protein.webp" },
        { name: "Starch solution", color: "#e5e7eb", imgPath: "./Hcl.webp" },
        { name: "Silver Nitrate (AgNO3)", color: "#f8fafc", imgPath: "./Hcl.webp" },
        { name: "Copper Sulfate (CuSO4)", color: "#2563eb", imgPath: "./water.webp" },
        // { name: "Protein Sample", color: "#F5F1D8", imgPath: "./Protein.webp" },
        // { name: "Silver Nitrate (AgNO3)", color: "#f8fafc", imgPath: "./Hcl.webp" },
      ]
    }
    if([14,14.1,14.2,14.3,14.4].includes(selectedLesson)){
      return [
        { name: "Water (H2O)", color: "#0073a0",imgPath:'./water.webp' },
        { name: "Silver Nitrate (AgNO3)", color: "#f8fafc", imgPath: "./Hcl.webp " },
        { name: "2-methylpropan-2-ol", color: "#f8fafc",imgPath:'./Hcl.webp' },
        { name: "Hydrochloric Acid (HCl)", color: "#f8fafc",imgPath:'./Hcl.webp' },
        { name: "Nitric Acid (HNO3)", color: "#f8fafc", imgPath: "./Hcl.webp" },,
        { name: "Ethanol (C2H5OH)", color: "#f3f4f6", imgPath: "./Hcl.webp" },
        // { name: "Copper Sulfate (CuSO4)", color: "#2563eb",imgPath:'./CuSo4.webp' }, 
        { name: "Aqueous sodium hydroxide", color: "#f8fafc",imgPath:'./Protein.webp' },
        { name: "Sodium Hydrogencarbonate", color: "#EAF7FF", imgPath: "./Hcl.webp" },
      ]
    }
    
    else{
      return [
        { name: "Water (H2O)", color: "#0073a0",imgPath:'./water.webp' },
        { name: "Ethanoic Acid (CH3COOH)", color: "#f8fafc", imgPath: "./Hcl.webp" }, 
        { name: "Hydrochloric Acid (HCl)", color: "#f8fafc",imgPath:'./Hcl.webp' },
        { name: "Sodium Hydroxide (NaOH)", color: "#e0f2fe",imgPath:'./Hcl.webp' },
        { name: "Starch solution", color: "#e5e7eb",imgPath:'./starch.webp' },
        { name: "Ethanol (C2H5OH)", color: "#f3f4f6", imgPath: "./Hcl.webp" },
        // { name: "Copper Sulfate (CuSO4)", color: "#2563eb",imgPath:'./CuSo4.webp' }, 
        { name: "Protein Sample", color: "#F5F1D8",imgPath:'./Protein.webp' },
        { name: "Sodium Hydrogencarbonate", color: "#EAF7FF", imgPath: "./Hcl.webp" },
      ]
    }
  }

  const acids = getAcids()

  const getAmounts = () => {

    if(selectedLesson ===11 || selectedLesson===12 || selectedLesson===13){
      if (fillBeakerModel === "main-normal-beaker") {
        return [10, 25, 50, 100, 250]
      }   
    }

    if(fillBeakerModel === "graduated-pipette"){
      return [1,3,5,7,10]
    }

    if(fillBeakerModel === "main-dropper"){
      return [2,5,7,9,10]
    }    

    if (fillBeakerModel === "main-graduated-cylinder-100") {
      return [10,30,50,80,100]
    } 
    if (fillBeakerModel === "main-graduated-cylinder" || "main-testube-04" || "main-testube-05") {
      return [5, 10, 20,30,35, 50]
    }

    return [50, 100, 200, 250]
  }

  const amounts = getAmounts()
  

  useEffect(()=>{
    if(lessonStep === 4){
      setLessonStep(5)
    }
  },[lessonStep])



  const handleConfirm = () => {
    if (!selectedAcidData.name || !selectedAmount || !fillBeakerHand) return

    const amount = Number(selectedAmount)

    const checkFill = (chemical, correctAmount) => {
      const isCorrectChemical = selectedAcidData.name === chemical
      const isCorrectAmount = amount === correctAmount

      if (!isCorrectChemical || !isCorrectAmount) {
        setShowErrorMsgNo(2)
        return false
      }

      return true
    }



    if([12,12.1].includes(selectedLesson)){
      if([17].includes(lessonStep)){
        if(!checkFill("Water (H2O)",100)) return
      }
      if([31,37].includes(lessonStep)){
        if(!checkFill("Water (H2O)",30)) return
      }


    }
    if([11,11.1].includes(selectedLesson)){
      if([5].includes(lessonStep)){
        if(!checkFill("Hydrochloric Acid (HCl)",25)) return
      }
      if([32,65].includes(lessonStep)){
        if(!checkFill("Sodium Hydroxide (NaOH)",30)) return
      }
      if([56].includes(lessonStep)){
        if(!checkFill("Hydrochloric Acid (HCl)",30)) return
      }
    }

    if([8,9].includes(selectedLesson)){
      if([20,18].includes(lessonStep)){
        if(!checkFill("Hydrochloric Acid (HCl)",30)) return
      }
    }

    if([10,10.4].includes(selectedLesson)){
      if([20.5,28].includes(lessonStep)){
        if(!checkFill("Ethanol (C2H5OH)",5)) return
      }
    if(lessonStep==80.2){
        if(!checkFill("Silver Nitrate (AgNO3)",5)) return
      }         
      
    }


    if([14,14.1,14.3,14.4].includes(selectedLesson)){

      if(lessonStep===5){
        if(!checkFill("2-methylpropan-2-ol",10)) return
      }      
      if(lessonStep===46){
        if(!checkFill("Sodium Hydrogencarbonate",20)) return
      } 
     if(lessonStep===64){
        if(!checkFill("Sodium Hydrogencarbonate",20)) return
      }   
     if(lessonStep==127){
        if(!checkFill("Ethanol (C2H5OH)",5)) return
     }    
      if(lessonStep==135){
        if(!checkFill("Aqueous sodium hydroxide",1)) return
     }   
      if(lessonStep==149){
        if(!checkFill("Nitric Acid (HNO3)",2)) return
     }     
      if(lessonStep==155){
        if(!checkFill("Silver Nitrate (AgNO3)",2)) return
     }       
          
     
     
    }



    if(selectedLesson===13){
      if(lessonStep===7){
        if(!checkFill("Water (H2O)",100)) return
      }

      if(lessonStep===11){
        if(!checkFill("Water (H2O)",100)) return
      }
      if(lessonStep===3.3){
        if(!checkFill("Ethanoic Acid (CH3COOH)",30)) return
      }         
      
    }

    if(selectedLesson===15){



      if(lessonStep===8){
        if(!checkFill("Hydrochloric Acid (HCl)",30)) return
      } 
    }

    const fillData = {
      name: selectedAcidData.name,
      color: selectedAcidData.color,
      amount,
    }

    if (fillBeakerHand === "left") {
      setLeftBeakerFillData(fillData)
    } else if (fillBeakerHand === "right") {
      setRightBeakerFillData(fillData)
    }

    setIsFillBeakerBoxOpen(false)
    setIsFillUpBeaker(true)
  }



  useEffect(()=>{
   if(lessonStep===7 && selectedLesson ===15){
      setLessonStep(8)
    }
    
    if(lessonStep===4 && selectedLesson ===14){
      setLessonStep(5)
    }
    if(lessonStep===10 && selectedLesson ===14){
      setLessonStep(11)
    }
    if(selectedLesson==14.1 && lessonStep==45){
      setLessonStep(46)
    }
    if(selectedLesson==14.1 && lessonStep==63){
      setLessonStep(64)
    }
    if(selectedLesson==14.3 && lessonStep==128){
      setLessonStep(129)
    }
    if(selectedLesson==14.4 && lessonStep==148){
      setLessonStep(149)
    }
    if(selectedLesson==14.4 && lessonStep==154){
      setLessonStep(155)
    }    

  },[lessonStep,selectedLesson])

  
  useEffect(()=>{
    if(lessonStep===80.1 && selectedLesson ===10.4){
      setLessonStep(80.2)
    }
  },[lessonStep,selectedLesson]) 


  useEffect(()=>{
    if(lessonStep===3.2 && selectedLesson ===13){
      setLessonStep(3.3)
    }
  },[lessonStep,selectedLesson]) 

  useEffect(()=>{
    if(lessonStep===6 && selectedLesson ===13){
      setLessonStep(7)
    }
  },[lessonStep,selectedLesson]) 

   useEffect(()=>{
    if(selectedLesson ===13 && lessonStep ===9){
      setLessonStep(10)
    }
  },[selectedLesson,lessonStep])
 

  useEffect(()=>{
    if(selectedLesson ===9 && lessonStep ===17){
      setLessonStep(18)
    }
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    if(selectedLesson ===8 && lessonStep ===19){
      setLessonStep(20)
    }
  },[selectedLesson,lessonStep])


   useEffect(()=>{
    if(selectedLesson==2 && lessonStep ===7 ){
      setLessonStep(8)
    }
  },[selectedLesson,lessonStep])


  useEffect(()=>{
    if(selectedLesson==6 && lessonStep ===7 ){
      setLessonStep(8)
    }
  },[selectedLesson,lessonStep])
  
  useEffect(()=>{
    if(selectedLesson==4 && lessonStep ===7 ){
      setLessonStep(8)
    }
  },[selectedLesson,lessonStep])  

  useEffect(()=>{
    if(selectedLesson==5 && lessonStep ===7 ){
      setLessonStep(8)
    }
  },[selectedLesson,lessonStep])  

  useEffect(()=>{
    if(selectedLesson==7 && lessonStep ===7 ){
      setLessonStep(8)
    }
  },[selectedLesson,lessonStep])

  useEffect(()=>{
    if(lessonStep===11 && selectedLesson ===7){
      setLessonStep(12)
    }
  },[lessonStep,selectedLesson])


  useEffect(()=>{
    if(lessonStep===20 && selectedLesson ===10){
      setLessonStep(20.5)
    }
  },[lessonStep,selectedLesson])  

  useEffect(()=>{
    if(lessonStep===27 && selectedLesson ===10){
      setLessonStep(28)
    }
  },[lessonStep,selectedLesson])

  useEffect(()=>{
    if(lessonStep===34 && selectedLesson ===10){
      setLessonStep(35)
    }
  },[lessonStep,selectedLesson]) 
  

  useEffect(()=>{
    if(lessonStep===90 && selectedLesson ===10){
      setLessonStep(91)
    }
  },[lessonStep,selectedLesson])   

  useEffect(()=>{
    if(lessonStep===93 && selectedLesson ===10){
      setLessonStep(94)
    }
  },[lessonStep,selectedLesson])   


  useEffect(()=>{
    if(lessonStep===97 && selectedLesson ===10){
      setLessonStep(98)
    }
  },[lessonStep,selectedLesson])  
  
  
  useEffect(()=>{
    if(lessonStep===3 && selectedLesson ===11){
      setLessonStep(4)
    }
  },[lessonStep,selectedLesson])  
   
  useEffect(()=>{
    if(lessonStep===134 && selectedLesson ===14.4){
      setLessonStep(135)
    }
  },[lessonStep,selectedLesson])   
  
  // useEffect(()=>{
  //   if(lessonStep===18 && selectedLesson ===11){
  //     setLessonStep(19)
  //   }
  // },[lessonStep,selectedLesson])   

  
  useEffect(()=>{
    if(lessonStep===31 && selectedLesson ===11){
      setLessonStep(32)
    }
  },[lessonStep,selectedLesson])   

  useEffect(()=>{
    if(lessonStep===55 && selectedLesson ===11.1){
      setLessonStep(56)
    }
  },[lessonStep,selectedLesson]) 
  
  useEffect(()=>{
    if(lessonStep===64 && selectedLesson ===11.1){
      setLessonStep(65)
    }
  },[lessonStep,selectedLesson])  

  useEffect(()=>{
    if(lessonStep===16 && selectedLesson ===12){
      setLessonStep(17)
    }
  },[lessonStep,selectedLesson]) 

  useEffect(()=>{
    if(lessonStep===30 && selectedLesson ===12.1){
      setLessonStep(31)
    }
  },[lessonStep,selectedLesson])
  
  useEffect(()=>{
    if(lessonStep===36 && selectedLesson ===12.1){
      setLessonStep(37)
    }
  },[lessonStep,selectedLesson])    

  useEffect(()=>{
    if(lessonStep===64 && selectedLesson ===12.2){
      setLessonStep(65)
    }
  },[lessonStep,selectedLesson]) 
  return (
    <div className="fill-dialog-overlay">
      <div className="fill-dialog">
        {/* <h2>Fill Beaker</h2> */}
        
        <div className="fill-dialog-content">
          <div className="fill-title-container">
            <h3>Select Chemical</h3>
            <div className="fill-divider"></div>
          </div>

          <div className="fill-dialog-section">

            {acids.map((acid) => (
              <button
                key={acid.name}
                className={`option-btn ${
                  selectedAcidData.name === acid.name ? "selected" : ""
                }`}
                onClick={() => setSelectedAcidData(acid)}
              >
                <img src={acid.imgPath}/>
                {acid.name}
              </button>
            ))}
          </div>

          <div className="fill-amount-container">
            <div className="fill-amount-title-container">
              <h3>Select Amount</h3>
            </div>
            <div className="amount-btn-container">
               {amounts.map((amount) => (
              <button
                key={amount}
                className={`option-btn amount-btn ${
                  selectedAmount === amount ? "selected" : ""
                }`}
                onClick={() => setSelectedAmount(amount)}
              >
                {amount} cm³
              </button>
            ))}    
            </div>
          </div>
           <button
            className="confirm-btn"
            disabled={!selectedAcidData.name || !selectedAmount || !fillBeakerHand}
            onClick={handleConfirm}
          >
          Confirm
        </button>
        </div>
      </div>
    </div>
  )
}

export default FillBeakerBox