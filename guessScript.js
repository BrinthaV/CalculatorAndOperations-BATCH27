
function enableRange()
{
   let input1=document.getElementById("box1");
   let input2=document.getElementById("box2");
   input1.value="";
   input2.value="";
   if(input1.disabled)
   {
        // If disabled, do this 
       input1.disabled = false;
   }
   
   if(input2.disabled)
   {
        // If disabled, do this 
       input2.disabled = false;
   }
}

let randomWithinRange = 0;
const chance = 3;
function setRandomNumber()
{
    let min = Number(document.getElementById("box1").value);
    let max = Number(document.getElementById("box2").value);
    let rangeInfo = document.getElementById("rangeInfo");
    if(min < max){        
        let guessBox=document.getElementById("guessBox");
        let diff = (max - min)+1;
        guessBox.value="";
        if(diff < chance){
            window.alert("Please Change your Range From and Range To values. You have 3 choice but the range difference holds "+diff)
        }else{
            if(guessBox.disabled)
            {
                const floatRandom = Math.random();
                const difference = max - min;
                // random between 0 and the difference
                const random = Math.round(difference * floatRandom);
                randomWithinRange = random + min;
                // If disabled, do this 
                guessBox.disabled = false;
                guessBox.style.backgroundColor="rgb(242, 126, 242)";
                guessBox.style.borderBlockColor="red";
                rangeInfo.style.color="purple";
                rangeInfo.innerHTML= "Target Range From "+min+" to "+max+" and Your Random Number Selected";
                
            }
        }
    }else
    {
        window.alert("Enter the Minimum value in Range From and Maximum Value in Range To")
    }
    
}

function askToEnterGuess(){
    let min = Number(document.getElementById("box1").value);
    let max = Number(document.getElementById("box2").value);
    let guessBox=document.getElementById("guessBox");
    if(min == "" || max == "")
    {
        window.alert("Please set the target");
    }else{
        if(min > max){
            window.alert("Enter the Minimum value in Range From and Maximum Value in Range To");
        }else{
            const floatRandom = Math.random();
            const difference = max - min;
            // random between 0 and the difference
            const random = Math.round(difference * floatRandom);
            const randomWithinRange = random + min;
        }
    }
}

var count = 0;
var done = "false";
function validate()
{
    let min = Number(document.getElementById("box1").value);
    let max = Number(document.getElementById("box2").value);
    let guessBox=document.getElementById("guessBox").value;
    let result=document.getElementById('table-body')
    let message = document.getElementById("messageInfo");
    let dontButton = document.getElementById("doneBtn");
    let guessNo = document.getElementById("guessNo");
    guessNo.style.backgroundColor = "purple";
    guessNo.style.fontSize = "2rem";
    if(guessBox != "" && min != "" && max !=""){
    if(count === chance && done === "true")
    {
        document.getElementById("restart").style.display = true;
        window.alert("You made it... Thank you! Press Restart button to continue.")
        
           
        
    }else{
       
    //for(let i=1; i<=chance; i++){
        if(guessBox>=min && guessBox<=max){
             document.getElementById('GuessInfo').style.display = "block";
            if(randomWithinRange == guessBox)
            {
                count++;
                if(count <= chance){
                    let newRow=result.insertRow();
                    newRow.insertCell(0).textContent=guessBox;
                    newRow.insertCell(1).textContent=count;
                    newRow.insertCell(2).textContent="You are Great. Your Guess is Correct!!!";
                    message.style.fontSize = "3rem";
                    message.style.color = "Green";
                    message.innerHTML = "Congrats!!!";
                    guessNo.innerHTML = "The Answer is : "+randomWithinRange +". Press Restart button to continue";
                    dontButton.innerText = "Restart";
                    dontButton.style.color = "black";
                    
                    count = chance;
                    done = "true";
                    dontButton.addEventListener('click', function () {
                        location.reload();
                    });
                }
                
            }else
            {
                count++;
                if(count <= chance){
                    if(guessBox < randomWithinRange){
                        
                        let newRow=result.insertRow();
                        newRow.insertCell(0).textContent=guessBox;
                        newRow.insertCell(1).textContent=count;
                        newRow.insertCell(2).textContent="Your Guess is High!!!";
                        if(count == chance){
                            message.style.color = "red";
                            message.innerHTML = "Sorry! you Lost!";
                            guessNo.innerHTML = "The Answer is : "+randomWithinRange+". Press Restart button to continue";
                            dontButton.innerText = "Restart";
                            dontButton.style.color = "black";
                            dontButton.addEventListener('click', function () {
                                location.reload();
                            });
                        }
                        
                    }else if(guessBox > randomWithinRange){
                        let newRow=result.insertRow();
                        newRow.insertCell(0).textContent=guessBox;
                        newRow.insertCell(1).textContent=count;
                        newRow.insertCell(2).textContent="Your Guess is Low!!!";
                        if(count == chance){
                            message.style.color = "red";
                            message.innerHTML = "Sorry! you Lost!";
                            guessNo.innerHTML = "The Answer is : "+randomWithinRange+". Press Restart button to continue";
                            dontButton.innerText = "Restart";
                            dontButton.style.color = "black";
                            dontButton.addEventListener('click', function () {
                                location.reload();
                            });
                        }
                    }
                }else{
                    window.alert("You can do it!.. Better luck Next Time! We are restarting the game")
                    
                }
            }
        
        
        }else{
            window.alert("Enter Correct Guess Withion the Range Limit")
        }
       
    }
}
}

function crackers()
{
    let W = window.innerWidth;
let H = window.innerHeight;
const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
const maxConfettis = 150;
const particles = [];

const possibleColors = [
  "DodgerBlue",
  "OliveDrab",
  "Gold",
  "Pink",
  "SlateBlue",
  "LightBlue",
  "Gold",
  "Violet",
  "PaleGreen",
  "SteelBlue",
  "SandyBrown",
  "Chocolate",
  "Crimson"
];

function randomFromTo(from, to) {
  return Math.floor(Math.random() * (to - from + 1) + from);
}

function confettiParticle() {
  this.x = Math.random() * W; // x
  this.y = Math.random() * H - H; // y
  this.r = randomFromTo(11, 33); // radius
  this.d = Math.random() * maxConfettis + 11;
  this.color =
    possibleColors[Math.floor(Math.random() * possibleColors.length)];
  this.tilt = Math.floor(Math.random() * 33) - 11;
  this.tiltAngleIncremental = Math.random() * 0.07 + 0.05;
  this.tiltAngle = 0;

  this.draw = function() {
    context.beginPath();
    context.lineWidth = this.r / 2;
    context.strokeStyle = this.color;
    context.moveTo(this.x + this.tilt + this.r / 3, this.y);
    context.lineTo(this.x + this.tilt, this.y + this.tilt + this.r / 5);
    return context.stroke();
  };
}

function Draw() {
  const results = [];

  // Magical recursive functional love
  requestAnimationFrame(Draw);

  context.clearRect(0, 0, W, window.innerHeight);

  for (var i = 0; i < maxConfettis; i++) {
    results.push(particles[i].draw());
  }

  let particle = {};
  let remainingFlakes = 0;
  for (var i = 0; i < maxConfettis; i++) {
    particle = particles[i];

    particle.tiltAngle += particle.tiltAngleIncremental;
    particle.y += (Math.cos(particle.d) + 3 + particle.r / 2) / 2;
    particle.tilt = Math.sin(particle.tiltAngle - i / 3) * 15;

    if (particle.y <= H) remainingFlakes++;

    // If a confetti has fluttered out of view,
    // bring it back to above the viewport and let if re-fall.
    if (particle.x > W + 30 || particle.x < -30 || particle.y > H) {
      particle.x = Math.random() * W;
      particle.y = -30;
      particle.tilt = Math.floor(Math.random() * 10) - 20;
    }
  }

  return results;
}

window.addEventListener(
  "resize",
  function() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  },
  false
);

// Push new confetti objects to `particles[]`
for (var i = 0; i < maxConfettis; i++) {
  particles.push(new confettiParticle());
}

// Initialize
canvas.width = W;
canvas.height = H;
Draw();
}

