let iText = 0;
let iButton = 0;
let iInputs = 0;
let functions= [
  [1,2,3,"+"],
  [4,5,6,"-"],
  [7,8,9,"×"],
  [0,",","()","÷"],
  ["Limpar", "⌫", "="]
];

let i, ia, ib ,j = 0, visorNumbers = [], tempNumbers = "", visorCarac = [], visorOp = [];
let numCarac, finalResult = 0, multResult = 0, lastCalc = false, hasOp;
let ordParen = 0, ParenExpr, FirstParen, LastParen, ParenOp = [], ParenNum = [];
let tempParen = "", numParen, FinalParen, MultParen, ParenSubs, ParenEqual; 
let inParen = false, InumParen = [], VerifInumParen = false, IopParen = [];

const butSound = new Audio("assets/BUBBLE POP SOUND EFFECT - FREE (mp3cut.net).mp3");
const failSound = new Audio("assets/Correct and Incorrect sound effect - right or wrong (1) (mp3cut.net).mp3");
const rightSound = new Audio("assets/Correct and Incorrect sound effect - right or wrong (mp3cut.net).mp3");
const outSound = new Audio("assets/Roblox Death Sound (Oof) - Sound Effect (HD) (mp3cut.net).mp3");

const visordiv = document.getElementById("visordiv");
const buttonsdiv = document.getElementById("buttonsdiv");
let visorUpdtText;

function textCreating(textUsed){  
  const textinCreate = document.createElement("p");
  textinCreate.textContent = textUsed;
  textinCreate.id = "txt" + iText;
  return textinCreate;
}

function textCreator(textUsed){
  const finalText= textCreating(textUsed);
  document.body.appendChild(finalText);
}

function VisorTextCreator(textUsed){
  const visorInitialText = textCreating(textUsed);
  visordiv.appendChild(visorInitialText);
}

function VisorUpdater(textUsed){
  if(lastCalc == true){
    hasOp = false;
    for(i=0; i<4;i++){
      if(textUsed == functions[i][3]){
        hasOp = true;
        break;
      }
    }

    if(hasOp == true){
      tempNumbers = finalResult.toString();
      txt0.textContent = tempNumbers;
    }
    else{
      ClrVisor();
    }
  }
  lastCalc = false;
  visorUpdtText = textUsed;
  txt0.textContent += visorUpdtText;
  if(txt0.textContent.length > 15){
    txt0.textContent = txt0.textContent.slice(0, 15) + "█";
    failSoundPlay();
    setTimeout(() => {
      txt0.textContent = txt0.textContent.replace("█", "");
    },200);
  }

  if(visorUpdtText >= 0 && visorUpdtText <= 9 || visorUpdtText == ","){
    if(visorUpdtText == ","){
      visorUpdtText = ".";
    }
    tempNumbers+= visorUpdtText;
    visorCarac.push(visorUpdtText);
  } else{
    visorOp.push(visorUpdtText);
    if(tempNumbers != ""){
      visorNumbers.push(tempNumbers);
      if(inParen == true && VerifInumParen == false){
        InumParen.push(visorNumbers.length-1);
        VerifInumParen = true;
      }
    }
    if(visorUpdtText == "("){
      IopParen.push(visorOp.length-1);
      inParen = true;
      VerifInumParen = false;
    }
    if(visorUpdtText == ")"){
      inParen = false;
    }
    tempNumbers = "";
  }
}

function buttonCreator(buttonUsed){
  const buttoninCreate = document.createElement("button");
  buttoninCreate.textContent = buttonUsed;
  buttoninCreate.id = "but" + iButton;
  if(buttonUsed == "Limpar"){
    buttoninCreate.id = "LargeButton"
  }
  buttoninCreate.dataset.key  = buttonUsed;
  if(buttonUsed == "×"){
    buttoninCreate.dataset.key  = "*";
  } else if(buttonUsed == "÷" ){
    buttoninCreate.dataset.key  = "/";
  } else if(buttonUsed == "⌫"){
    buttoninCreate.dataset.key  = "Backspace";
  } else if(buttonUsed == "="){
    buttoninCreate.dataset.key  = "Enter";
  } else if(buttonUsed == "Limpar"){
    buttoninCreate.dataset.key  = "Delete";
  } else if(buttonUsed == "()"){
    buttoninCreate.dataset.key  = "(";
    buttoninCreate.dataset.key2  = ")";
  }

  buttoninCreate.onclick = function (){
    if(buttonUsed == "Limpar"){
      ClrVisor();
    } else if(buttonUsed == "="){
      Result();
    } else if(buttonUsed == "⌫"){
      ClrCarac();
    } else if(buttonUsed == "()"){
      if(ordParen == 0){
        VisorUpdater("(");
        ordParen = 1;
      } else if(ordParen == 1){
        VisorUpdater(")");
        ordParen = 0;
      }

    }
    else{
      VisorUpdater(buttonUsed);
    }

    this.blur();
    butSoundPlay();
  };
  buttonsdiv.appendChild(buttoninCreate);
  iButton++;
}

document.addEventListener("keydown", function(event){
  
    let keypress =  document.querySelector(`[data-key="${event.key}"],[data-key2="${event.key}"]`);

    if(keypress){
      keypress.classList.add("pressed");
    }

    for(ia = 0; ia< 5; ia++){
      for(ib = 0; ib< 4; ib++){
        if(event.key == functions[ia][ib] && event.key != "="){
          VisorUpdater(functions[ia][ib]);
        }
      }
    }
    if(event.key == "*"){
      VisorUpdater("×");
    }
    if(event.key == "/"){
      VisorUpdater("÷");
    }
    if(event.key == "Enter"){
      Result();
    }
    if(event.key == "("){
      VisorUpdater("(");
    }
    if(event.key == ")"){
      VisorUpdater(")");
    }
    if((event.ctrlKey && event.key == "Backspace") || (event.key == "Delete")){
      ClrVisor();
    }else if(event.key == "Backspace"){
      ClrCarac();
    } else if(event.key == "Escape"){
      window.electron.minimApp();
    }

    butSoundPlay();
  });


for(ia=0 ;ia<5; ia++){
  for(ib = 0; ib<4; ib++){
    if(ia == 4 && ib >= 3){
      break;
    }
    buttonCreator(functions[ia][ib]);
  }
}

document.addEventListener("keyup", function(event){
  let keypress =  document.querySelector(`[data-key="${event.key}"],[data-key2="${event.key}"]`);

  if(keypress){
    keypress.classList.remove("pressed");
  }
})

document.addEventListener("paste", function(event){
  const SharedText = event.clipboardData.getData("text");

  for(i=0;i< SharedText.length; i++){
    if(SharedText[i] == "*"){
      VisorUpdater("×");
    } else if(SharedText[i] == "/"){
      VisorUpdater("÷");
    } else if(SharedText[i] == "."){
      VisorUpdater(",");
    } else if(SharedText[i] == "("){
      VisorUpdater("(");
    } else if(SharedText[i] == ")"){
      VisorUpdater(")");
    } else{
      for(ia=0; ia<5; ia++){
        for(ib=0; ib<4; ib++){
          if(SharedText[i] == functions[ia][ib]){
            VisorUpdater(SharedText[i]);
          }
        }
      }
    }
  }
});

VisorTextCreator();

function ClrCarac(){
  txt0.textContent = txt0.textContent.slice(0, -1);
  visorNumbers = [];
  visorCarac = [];
  visorOp = [];
  tempNumbers = "";
  for(i=0; i<txt0.textContent.length; i++){
    VisorUpdater(txt0.textContent[i]);
    txt0.textContent = txt0.textContent.slice(0,-1);
  }
}

function ClrVisor(){
  txt0.textContent = "";
  visorNumbers = [];
  visorCarac = [];
  visorOp = [];
  tempNumbers = "";
  ordParen = 0;
  console.clear();
}

function ParenResult(){
  ParenNum = [];
  ParenOp = [];
  tempParen = "";

  for(i=0; i<ParenExpr.length; i++){
    if(ParenExpr[i] >=0 && ParenExpr[i] <= 9 || ParenExpr[i] == ","){
      ParenSubs = ParenExpr[i];
      if(ParenExpr[i] == ","){
        ParenSubs = ".";
      }
      tempParen += ParenSubs;
    } else{
      ParenNum.push(tempParen);
      ParenOp.push(ParenExpr[i]);
      tempParen = "";
    }
  }
  if(tempParen != ""){
    ParenNum.push(tempParen);
  }

  const qtdOperadoresOriginais = ParenOp.length;

  numParen = ParenNum.length + ParenOp.length;
  ParenEqual = InumParen.pop();

  for(i=0; i<numParen; i++){
    if(ParenOp[i] == "×" || ParenOp[i] == "÷"){
      MultParen = Number(ParenNum[i]);
      if(ParenOp[i] == "×"){
        if(ParenNum[i+1] != undefined){
          MultParen*= Number(ParenNum[i+1]);
        }
      }
      if(ParenOp[i] == "÷"){
        if(ParenNum[i+1] != undefined){
          MultParen/= Number(ParenNum[i+1]);
        }
      }
      ParenNum.splice(i,2,MultParen);
      visorNumbers.splice(i+ParenEqual,2,MultParen);
      ParenOp.splice(i,1);
      i--;
    } 
  }



  numParen = ParenNum.length + ParenOp.length;

  FinalParen = Number(ParenNum[0]);

  for(i=0; i<numParen; i++){
    if(ParenOp[i] == "+" || ParenOp[i] == "-"){
      if(ParenOp[i] == "+"){
        if(ParenNum[i+1] != undefined){
          FinalParen += Number(ParenNum[i+1]);
        }
      }
      if(ParenOp[i] == "-"){
        if(ParenNum[i+1] != undefined){
          FinalParen -= Number(ParenNum[i+1]);
        }
      }
    }
  }
  
  visorNumbers.splice(ParenEqual, ParenNum.length, FinalParen);
  visorOp.splice(IopParen.pop(), qtdOperadoresOriginais+2);

  txt0.textContent = 
    txt0.textContent.slice(0,FirstParen) +
    FinalParen +
    txt0.textContent.slice(LastParen+1);
  
  ParenExpr = txt0.textContent;
  FirstParen = ParenExpr.lastIndexOf("(");
  LastParen = ParenExpr.indexOf(")", FirstParen);
  ParenExpr = ParenExpr.slice(FirstParen+1, LastParen);
}

function Result(){

  if(lastCalc == true){
    return;
  }

  finalResult = 0;

  if(tempNumbers != ""){
    visorNumbers.push(tempNumbers);
  }
  
  numCarac = visorNumbers.length + visorOp.length;


  while(visorOp.includes("(")){
      ParenExpr = txt0.textContent;
      FirstParen = ParenExpr.lastIndexOf("(");
      LastParen = ParenExpr.indexOf(")", FirstParen);
      ParenExpr = ParenExpr.slice(FirstParen+1, LastParen);
      ParenResult();
  }
  
  numCarac = visorNumbers.length + visorOp.length;

  for(i=0;i<numCarac;i++){
    if(visorOp[i] == "×" || visorOp[i] == "÷"){
      multResult = Number(visorNumbers[i]);
      if(visorOp[i] == "×"){
        if(visorNumbers[i+1] != undefined){
          multResult *= Number(visorNumbers[i+1]);
        }
      }
      if(visorOp[i] == "÷"){
        if(visorNumbers[i+1] != undefined){
          multResult /= Number(visorNumbers[i+1]);
        }
      }
      visorNumbers.splice(i, 2, multResult);
      visorOp.splice(i,1);
      i--;
    }
  }

  numCarac = visorNumbers.length + visorOp.length;

  finalResult += Number(visorNumbers[0]); 
  
  for(i=0;i<numCarac;i++){
      if(visorOp[i] == "+"){
        if(visorNumbers[i+1] != undefined){
          finalResult += Number(visorNumbers[i+1]);
        }
      }
      if(visorOp[i] == "-"){
        if(visorNumbers[i+1] != undefined){
          finalResult -= Number(visorNumbers[i+1]);
        }
      }
  }
  ClrVisor();
  if(isNaN(finalResult)){
   txt0.textContent = "Resultado Invalido"; 
   failSoundPlay();
  } else if (!isFinite(finalResult)){
    txt0.textContent = "Infinito";
    failSoundPlay();
  }
    else{
    txt0.textContent = finalResult;
    rightSoundPlay();
  }
  lastCalc = true;
}

function exit(){
  outSoundPlay();
  setTimeout(() => {
    window.electronAPI.closeApp();
  }, 300);
  this.blur();
}

function minim(){
  outSoundPlay();
  window.electron.minimApp();
  this.blur();
}

function butSoundPlay(){
  butSound.currentTime = 0;
  butSound.play();
}

function failSoundPlay(){
  failSound.currentTime = 0;
  failSound.play();
}

function rightSoundPlay(){
  rightSound.currentTime = 0;
  rightSound.play();
}

function outSoundPlay(){
  outSound.currentTime = 0;
  outSound.play();
}