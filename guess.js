


//genertae random number between 1-20
let secretNum=getRandNum(1,21)
let min=1;
let max=20;
const resetBtn = document.getElementById("resetBtn");
let attempts =0;

let gameOver = false;
const button = document.getElementById("myBtn");
// write the result on the page
const resultElement = document.getElementById("result");
//a event listener for the button click so that the guess can be compared to random number
//get the guess from the input field
    let guessInput = document.getElementById("guess");

function submitGuess() {

     //check if the game is over
   if(gameOver){
    resultElement.innerHTML = "Game is over. Please refresh the page to play again.";
    // alert("Game is over. Please refresh the page to play again.");
    return
    
   }
   let guessValue = guessInput.value;
    //check if the guess is empty
   if(guessValue===""){ 
    resultElement.innerHTML = "Please enter a number between " + min + " and " + max + ".";
    return;
} //check if the guess is a number by converting the input to a number
   let guess = Number(guessValue);
    // logic to check the guess
    //check if the guess is a number
    if (Number.isNaN(guess)) {
        resultElement.innerHTML = "Please enter a valid number between " + min + " and " + max + ".";
        return;
    }
   
   //check if the guess is within the range
   if(guess < min || guess > max ){ 
    resultElement.innerHTML = "Please enter a number between " + min + " and " + max + ".";
    return;
}
   //increase the attempts count
   attempts++;


   


  
   // if games is not over then check the guess with random number
        if (guess === secretNum){
       // resultElement.innerHTML = "Congratulations! You guessed the correct number. You took " + attempts + " attempts to guess the number.";    
    //alert("Congratulations! You guessed the correct number.");
    //alert("You took " + attempts + " attempts to guess the number.");
  //   win = true;
  
    //if(win){
        resultElement.innerHTML = "Congratulations! You guessed the correct number. You took " + attempts + " attempts to guess the number.";
   // }
    gameOver = true;
    resetBtn.style.display = "block";
    return
    
}   else if(guess < secretNum){
    resultElement.innerHTML = "Your guess is too low. Try again. You have taken " + attempts + " attempts so far.";
    // alert("You have taken " + attempts + " attempts so far.");
}   else  {
    resultElement.innerHTML = "Your guess is too high. Try again." + "You have taken" + attempts + " attempts so far.";
    // alert("You have take " + attempts + " attempts so far.");
}
//check if attempts have reached highers limit of 3 and if so game over
 if(attempts >=3) {
        //resultElement.innerHTML = "You have used all your attempts. gameover" + " The correct number was " + secretNum;
      //  loss = true;
       // gameOver = true;
     //if(loss){
        resultElement.innerHTML = "You have used all your attempts. Game over. The correct number was " + secretNum;
   // }
    gameOver = true;
    resetBtn.style.display = "block";
 }
    
}
button.addEventListener("click", submitGuess);
guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        submitGuess();
    }
});

//function to generate random number between min and max
function getRandNum(Min,Max){
    return Math.floor(Math.random()*(Max-Min))+Min;
}

//reset button event listener to reload the page
resetBtn.addEventListener("click", function() {
    window.location.href = "guess.html";
    
});



