//Grade Calculation Validation Code
function calculateMathPercentage()
{
    let mathMark = Number(document.getElementById('mathMark').value);
    let maxMark=100;
    let mathPercentage;
    let symbol="%";
    if(mathMark != 0){
        if(mathMark >100){
            alert("Maths Mark should be less than or equal to 100");
        }else{
            mathPercentage=Math.round((mathMark/maxMark)*100);
            document.getElementById('mathPercentage').value =mathPercentage+symbol;            
        }
    }else{
        alert("Please Enter the Math Mark")
    }
}

function calculateEngPercentage()
{
    let engMark = Number(document.getElementById('engMark').value);
    let maxMark=100;
    let engPercentage;
    let symbol="%";
    if(engMark != 0){
        if(engMark >100){
            alert("English Mark should be less than or equal to 100");
        }else{
            engPercentage=Math.round((engMark/maxMark)*100);
            document.getElementById('engPercentage').value = engPercentage+symbol;
        }
    }else{
        alert("Please Enter the English Mark")
    }
}

function calculateSciPercentage()
{
    let sciMark = Number(document.getElementById('sciMark').value);
    let maxMark=100;
    let sciPercentage;
    let symbol="%";
    if(sciMark != 0){
        if(sciMark >100){
            alert("Science Mark should be less than or equal to 100");
        }else{
            sciPercentage=Math.round((sciMark/maxMark)*100);
            document.getElementById('sciPercentage').value = sciPercentage+symbol;
        }
    }else{
        alert("Please Enter the Science Mark")
    }
}

function calculateSocPercentage()
{
    let socMark = Number(document.getElementById('socMark').value);
    let maxMark=100;
    let socPercentage;
    let symbol="%";
    if(socMark != 0){
        if(socMark >100){
            alert("SocialStudies Mark should be less than or equal to 100");
        }else{
            socPercentage=Math.round((socMark/maxMark)*100);
            document.getElementById('socPercentage').value = socPercentage+symbol;
        }
    }else{
        alert("Please Enter the Social Studies Mark")
    }
}

function calculateCompPercentage()
{
    let compMark = Number(document.getElementById('compMark').value);
    let maxMark=100;
    let compPercentage;
    let symbol="%";
    if(compMark != 0){
        if(compMark >100){
            alert("Computer Science Mark should be less than or equal to 100");
        }else{
            compPercentage=Math.round((compMark/maxMark)*100);
            document.getElementById('compPercentage').value = compPercentage+symbol;
        }
    }else{
        alert("Please Enter the Computer Science Mark")
    }
}

function validateMarks()
{
    let k=0;
    let count = 0;
    let sum = 0;
    // Initialize an empty array
    const marksArray = [];
    let math =document.getElementById('mathMark').value;
    let eng = document.getElementById('engMark').value;
    let sci = document.getElementById('sciMark').value;
    let soc = document.getElementById('socMark').value;
    let comp = document.getElementById('compMark').value;   

    // Add the values to the array
    marksArray.push(math, eng, sci, soc, comp);

    //Convert the String Array into Number
    let numberArray = [];
    marksArray.forEach( ele => numberArray.push(+ele));

    if((math != 0 ||  math != "")  && (eng !=0 || eng !="") && (sci !=0 || sci !="") && (soc !=0 || soc !="") && (comp !=0 || comp !="")){
        for (let i = 0; i < numberArray.length; i++) 
        {
            let a =numberArray[i];
            sum+=a;
            if(a >= 35){
                count++;
            }
        }
        
        
        //find the total percentage
        let percentage = Math.round((sum/500)*100);
        if(count<5 && allsubMarksEntered() == true){
            document.getElementById('calcMark').style.color="red";
            document.getElementById('calcMark').innerHTML = 'Status : Failed'+'- Percentage : '+percentage+'%';
        }else if(count>=5 && allsubMarksEntered() == true){
            document.getElementById('calcMark').style.color="green";
            document.getElementById('calcMark').innerHTML = 'Status : Passed'+'- Percentage : '+percentage+'%';
        }else if(allsubMarksEntered() == false){
            alert("Please Enter the Marks");
        }
    }else{
        alert("Please Enter the Marks");
    }   
}

function allsubMarksEntered()
{
    let sub = false;
    let math =document.getElementById('mathMark').value;
    let eng = document.getElementById('engMark').value;
    let sci = document.getElementById('sciMark').value;
    let soc = document.getElementById('socMark').value;
    let comp = document.getElementById('compMark').value;
    if((math != 0 ||  math != "")  && (eng !=0 || eng !="") && (sci !=0 || sci !="") && (soc !=0 || soc !="") && (comp !=0 || comp !="")){
        sub = true;
    }else{
        sub = false;
    }
    console.log(sub);
    return sub;
}

function clearInputField(value){
    if(value=="math"){
        document.getElementById("mathMark").value="";
        document.getElementById("mathPercentage").value="";
        document.getElementById('calcMark').innerHTML="";
    }
    if(value=="eng"){
        document.getElementById("engMark").value="";
        document.getElementById("engPercentage").value="";
        document.getElementById('calcMark').innerHTML="";
    }
    if(value=="sci"){
        document.getElementById("sciMark").value="";
        document.getElementById("sciPercentage").value="";
        document.getElementById('calcMark').innerHTML="";
    }
    if(value=="soc"){
        document.getElementById("socMark").value="";
        document.getElementById("socPercentage").value="";
        document.getElementById('calcMark').innerHTML="";
    }
    if(value=="comp"){
        document.getElementById("compMark").value="";
        document.getElementById("compPercentage").value="";
        document.getElementById('calcMark').innerHTML="";
    }
    if(value=="res"){
        document.getElementById('calcMark').innerHTML="";
    }
}



//Prompt Validations Code
function validateInPrompt()
{
    
    let mathMark = prompt("Enter the Math Mark :");
    let math = 0;
    let count = 0;
    let subStatus;
    if (mathMark != "") {
        if(mathMark > 100){
            alert("Math Mark should be less than or equal to 100");
            mathMark = prompt("Enter the Math Mark :");
            math=mathMark;
        }else{
            math=mathMark;
        }
    }else{
        alert("Enter the Math Mark");
        mathMark = prompt("Enter the Math Mark :");
        math=mathMark;
    }

    if(math>=35){
        count++;
    }

    let engMark = prompt("Enter the English Mark :");
    let eng = 0;
    if (engMark != "") {
        if(engMark > 100){
            alert("English Mark should be less than or equal to 100");
            engMark = prompt("Enter the ScEnglishience Mark :");
            eng=engMark;
        }else{
            eng=engMark;
        }
    }else{
        alert("Enter the English Mark");
        engMark = prompt("Enter the English Mark :");
        eng=engMark;
    }

    if(eng>=35){
        count++;
    }

    let sciMark = prompt("Enter the science Mark :");
    let sci = 0;
    if (sciMark != "") {
        if(sciMark > 100){
            alert("Science Mark should be less than or equal to 100");
            sciMark = prompt("Enter the Science Mark :");
            sci=sciMark;
        }else{
            sci=sciMark;
        }
    }else{
        alert("Enter the Science Mark");
        sciMark = prompt("Enter the Science Mark :");
        sci=sciMark;
    }

    if(sci>=35){
        count++;
    }

    let socMark = prompt("Enter the Social Science Mark :");
    let soc = 0;
    if (socMark != "") {
        if(socMark > 100){
            alert("Social Science Mark should be less than or equal to 100");
            socMark = prompt("Enter the Social Science Mark :");
            soc=socMark;
        }else{
            soc=socMark;
        }
    }else{
        socMark = prompt("Enter the Social Science Mark :");
        soc=socMark;
    }

    if(soc>=35){
        count++;
    }

    let compMark = prompt("Enter the Computer Science Mark :");
    let comp = 0;
    if (compMark != "") {
        if(compMark > 100){
            alert("Computer Science Mark should be less than or equal to 100");
            compMark = prompt("Enter the Computer Science Mark :");
            comp=compMark;
        }else{
            comp=compMark;
        }
    }else{
        compMark = prompt("Enter the Computer Science Mark :");
        comp=compMark;
    }

    if(comp>=35){
        count++;
    }

    let sum = Number(math)+ Number(eng)+ Number(sci)+ Number(soc)+ Number(comp);
    let percentage = Math.round((sum/500)*100);
    if(count<5){
        document.getElementById('promptRes').innerHTML = 'Status : Failed'+'- Percentage : '+percentage+'%';
    }else{
        document.getElementById('promptRes').innerHTML = 'Status : Passed'+'- Percentage : '+percentage+'%';
    } 
    
    
}


function clearPromptResult()
{
    alert("IN")
    document.getElementById("promptRes").innerHTML="";
}

function calculateBMI()
{
    let height=document.getElementById("height").value;
    let weight=document.getElementById("weight").value;
    let token;
    if(height!="" && weight!=""){
        let inMtr = height/100;
        let squareHeight = (inMtr*inMtr);
        let bmi = ((weight/squareHeight).toFixed(2));
        alert("bmi"+bmi);
        if(bmi < 18.5){
            token = 0;
        }else if( bmi >=18.5 && bmi < 24.9){
            token = 1;
        }else if( bmi >=25 && bmi < 29.9){
            token = 2;
        }else{
            token = 3;
        }

        switch(token){
            case 0:
                document.getElementById("result").value = "BMI = "+bmi+ "kg/m2"+"- Under Weight"
                break;
            case 1:
                document.getElementById("result").value = "BMI = "+bmi+ "kg/m2"+"- Normal"
                break;
            case 2:
                document.getElementById("result").value = "BMI = "+bmi+ "kg/m2"+"- Over Weight"
                break;
            case 3:
                document.getElementById("result").value = "BMI = "+bmi+ "kg/m2"+"- Obese"
                break;
        }

    }else{
        if(height == "" && weight == "")
            alert("Please Enter the Height & Weight to Calculate BMI")
        if(height != "" && weight == "")
            alert("Please Enter the Weight")
        if(height == "" && weight != "")
            alert("Please Enter the height")
    }
}

function clearResult(value){
    if(value == "heightBtn"){
        document.getElementById("height").value = "";
         document.getElementById("result").value = "";
    }

    if(value == "WeightBtn"){
        document.getElementById("weight").value = "";
         document.getElementById("result").value = "";
    }
}


//Simple Calculator Page Validations
let resultDisplay = document.getElementById('result');

function clearValue()
{
    document.getElementById('result').value='0';
}

function deleteValue()
{
    resultDisplay.value = resultDisplay.value.slice(0,-1);
    if(resultDisplay.value === ""){
        resultDisplay.value = '0';
    }
}

function display(pressedValue){
    if(resultDisplay.value.length===1 && resultDisplay.value === '0'){
        resultDisplay.value = "";
    }
    
    resultDisplay.value = resultDisplay.value+pressedValue;
}

function evaluateOperation()
{
    if(resultDisplay.value.search("÷") !== -1)
    {
        resultDisplay.value = resultDisplay.value.replace("÷", "/");
    }
    if(resultDisplay.value.indexOf("(") !== -1 && resultDisplay.value.indexOf(")") == -1){
        resultDisplay.value = resultDisplay.value+")";
    }
    
        resultDisplay.value=eval(resultDisplay.value);
    
    
}

function changeSign()
{
    const minusSymbol = "-";
    if(resultDisplay.value.charAt(0) === minusSymbol){
        resultDisplay.value = resultDisplay.value.substring(1);
    }else
    {
        resultDisplay.value = minusSymbol.concat(resultDisplay.value);
    }
}

function calculatePercentage()
{
    resultDisplay.value = resultDisplay.value/100;
}

//scientific Calculator validations Starts
function sin(){
    if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.sin(resultDisplay.value);
}

function cos(){
    if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.cos(resultDisplay.value);
}

function tan(){
    if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.tan(resultDisplay.value);
}

function sinh(){
    if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.sinh(resultDisplay.value);
}

function cosh(){ 
    if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.cosh(resultDisplay.value);
}

function tanh(){
    if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.tanh(resultDisplay.value);
}

function logTen(){
    if(resultDisplay.value !== "0") 
    {
        resultDisplay.value =  Math.log10(resultDisplay.value);
    }
}

function squareRoot(){
    if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.sqrt(resultDisplay.value);
}

function cubeRoot(){
    if(resultDisplay.value !== "0")
    resultDisplay.value = Math.cbrt(resultDisplay.value);
}

function fourthRoot(){
    if(resultDisplay.value !== "0");
    //resultDisplay.value = Math.(resultDisplay.value,4);
}

function pi(){
    if(resultDisplay.value !== "0") 
    resultDisplay.value = resultDisplay.value * Math.PI;
}

function evalE()
{
    if(resultDisplay.value !== "0")
    resultDisplay.value = resultDisplay.value*Math.E;
}

function xSquare()
{
    if(resultDisplay.value !== "0")
    resultDisplay.value = Math.pow(resultDisplay.value,2);
}

function xCube()
{
    if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.pow(resultDisplay.value,3);
}

function xPowerYGetNumber()
{
    if(resultDisplay.value !== "0") 
    {
        if(resultDisplay.value.indexOf("(") !== -1)
        {
            if(resultDisplay.value.indexOf(")") !== -1)
            {
                    const splitNumbers = resultDisplay.value.split(/[(,)]/);
                    resultDisplay.value = Math.pow(splitNumbers[0],splitNumbers[1])
                
            }else{
                resultDisplay.value = resultDisplay.value+")";
            }
            
        }else{
            resultDisplay.value = resultDisplay.value+"(";
        }
        
    }
    
}

function inverse()
{
  if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.log(resultDisplay.value);
}



function tenPowerY()
{
   if(resultDisplay.value !== "0") 
    resultDisplay.value = Math.pow(10,resultDisplay.value);
}