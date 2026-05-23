let count = 0;

const display = document.getElementById("count");

function increase(){
  if(count < 10){
    count++;
  }
  updateDisplay();
}

function decrease(){
  if(count > 0){
    count--;
  }
  updateDisplay();
}

function reset(){
  count = 0;
  updateDisplay();
}

function updateDisplay(){
  display.textContent = count;

  
  if(count === 0){
    display.style.color = "#ef4444"; 
  } else if(count === 10){
    display.style.color = "#22c55e";
  } else {
    display.style.color = "#3b82f6";
  }
}

updateDisplay();