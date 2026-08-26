/** Credit for images and sounds
 *    Bucket spill image - "https://creazilla.com/nodes/63062-water-spilled-clipart"
 *    Color wheel image - "https://commons.wikimedia.org/wiki/File:BYR_color_wheel.svg"
 *    All sounds are from AppLab.  
 *    This code is entirely written by me with no external resources or help.  
 */


// Variable assignments.  
// List of red, green, and blue values that the player is trying to match.  
var baseColor=[0,0,0];

// List of one red, green, or blue value that will be displayed from the previous list.  
var displayBaseColor=["","",""];

// List of red, green, and blue values inputted by the player.  
var userColor=[0,0,0];

// Number of wins.  
var wins=0;

// Number of wins in a row.  
var streak=0;

// Keeps track of the difficulty setting of the game.  
var difficulty="";



// Sets the three display values to "???" to show that they're unknown.  
displayBaseColor=["???","???","???"];

// Sets the starting difficulty to "Easy".  
difficulty="Easy";

// Runs the randomizeColor() function to start the game and give the player a random color to match.  
randomizeColor();



// Runs when "checkColorButton" is clicked.  
onEvent("checkColorButton","click",function(){
  
  // Runs the difficultyCheck() function to find the room for error based on the difficulty.  
  //  This will also trigger the colors to be compared.  
  difficultyCheck();
  
  // Runs the updateScreen() function to update the statistics box.  
  updateScreen();
  
  // Hides the clicked element to show the "nextColorButton", allowing the player to move on to a new color.
  hideElement("checkColorButton");
  showElement("nextColorButton");
  
  // Locks the sliders with a semi transparent text box to stop the player from altering them.  
  showElement("lockRedSlider");
  showElement("lockGreenSlider");
  showElement("lockBlueSlider");
});


// Runs when "nextColorButton" is clicked.  
onEvent("nextColorButton","click",function(){
  
  // Runs the resetScreen() function to reset the screen back to normal and to generate a new color to match.  
  resetScreen();
  
  // Hides the clicked element to show the "checkColorButton", allowing the player to submit and check their chosen values.
  hideElement("nextColorButton");
  showElement("checkColorButton");
});


// Runs when "redSliderInput" is changed.  
onEvent("redSliderInput","change",function(){
  
  // Runs the updateScreen() function to show the color change from the changed value.  
  updateScreen();
  
  // Checks if the difficulty is set to "Hard".  
  if(difficulty=="Hard"){
    
    // If it is, then it will lock the red slider with a semi transparent text box.  
    showElement("lockRedSlider");
  }
});


// Runs when "greenSliderInput" is changed.  
onEvent("greenSliderInput","change",function(){
  
  // Runs the updateScreen() function to show the color change from the changed value.  
  updateScreen();
  
  // Checks if the difficulty is set to "Hard".  
  if(difficulty=="Hard"){
    
    // If it is, then it will lock the green slider with a semi transparent text box. 
    showElement("lockGreenSlider");
  }
});


// Runs when "blueSliderInput" is changed.  
onEvent("blueSliderInput","change",function(){
  
  // Runs the updateScreen() function to show the color change from the changed value.  
  updateScreen();
  
  // Checks if the difficulty is set to "Hard".  
  if(difficulty=="Hard"){
    
    // If it is, then it will lock the blue slider with a semi transparent text box. 
    showElement("lockBlueSlider");
  }
});


// Runs when the "easyButton" is clicked.  
onEvent("easyButton","click",function(){
  
  // Changes the difficulty to "Easy".  
  difficulty="Easy";
  
  // Resets the wins, streaks, and runs the resetScreen() function to generate a new color for the player.  
  wins=0;
  streak=0;
  resetScreen();
});


// Runs when the "mediumButton" is clicked.  
onEvent("mediumButton","click",function(){
  
  // Changes the difficulty to "Medium".
  difficulty="Medium";
  
  // Resets the wins, streaks, and runs the resetScreen() function to generate a new color for the player.  
  wins=0;
  streak=0;
  resetScreen();
});


// Runs when the "hardButton" is clicked.  
onEvent("hardButton","click",function(){
  
  // Changes the difficulty to "Hard".
  difficulty="Hard";
  
  // Resets the wins, streaks, and runs the resetScreen() function to generate a new color for the player.  
  wins=0;
  streak=0;
  resetScreen();
});


// Runs when the "settingsButton" is clicked.  
onEvent("settingsButton","click",function(){
  
  // Changes the screen to the settings screen.  
  setScreen("settingsScreen");
});


// Runs when the "helpButton" is clicked.  
onEvent("helpButton","click",function(){
  
  // Changes the screen to the instructions screen.  
  setScreen("instructionsScreen");
});


// Runs when the "backSettingsButton" is clicked.  
onEvent("backSettingsButton","click",function(){
  
  // Changes the screen to the game screen.  
  setScreen("gameScreen");
});


// Runs when the "backInstructionsButton" is clicked.  
onEvent("backInstructionsButton","click",function(){
  
  // Changes the screen to the game screen.  
  setScreen("gameScreen");
});



/** Function purpose - Generates a new, random RGB value for the player to guess.  
 *    This allows each value to be completely random from 0 to 255.  
 */
function randomizeColor(){
  
  // Utilizes a loop to set each value of the baseColor RGB list to a random number from 0 to 255.  
  for(var i=0;i<baseColor.length;i++){
    baseColor[i]=randomNumber(0,255);
  }
  
    // Checks if the difficulty is set to "Easy".  
    if(difficulty=="Easy"){
      
      // If it is on easy difficulty, then the display color while guessing will display one random red, green, or blue value.  
      //   This effectively gives a hint.  
      // To do this, a local variable will be made and will find a random index, then it will set the correct value as the index generated.  
      var tempRandom=randomNumber(0,baseColor.length-1);
      displayBaseColor[tempRandom]=baseColor[tempRandom];
  }
  
    // Displays the generated RGB color in the base box and on the outline of the user box.  
    setProperty("baseColorOutput","background-color",rgb(baseColor[0],baseColor[1],baseColor[2]));
    setProperty("userColorOutput","border-color",rgb(baseColor[0],baseColor[1],baseColor[2]));
    
    // Sets the display for the one value given on Easy mode, or resets each display value to "???" if on any other difficulty.  
    setText("baseRGBOutput","("+displayBaseColor+")");
    
    // Runs the updateScreen() function as every time the color is randomized, the user display needs to be updated.  
    updateScreen();
}


/** Function purpose - Checks if the user inputted values are within error range to the base values.  
 *    This allows the program to check if the user's answer was right or wrong.  
 *  Parameter purpose - It will use the given error number to determine how far off the user's values can be.  
 */
function checkColor(error){
  
  // The colors are being compared, so the values of the base color are displayed to the user.  
  setText("baseRGBOutput","("+baseColor+")");
  
  // Utilizes a for loop to check each red, green, and blue values of each list against each other.  
  for(var i=0;i<baseColor.length;i++){
    if(!(userColor[i]>=baseColor[i]-error&&userColor[i]<=baseColor[i]+error)){
      
      // If any value was not within range, 
      // the streak breaks, a negative sound plays, the next button turns red, and this function will end.  
      streak=0;
      setProperty("nextColorButton","background-color",rgb("120","51","72"));
      playSound("sound://category_alerts/comedy_game_over_1.mp3",false);
      return;
    }
  }
  
  // If all values were within the error range, 
  // the user gains one win, the streak goes up by one, a positive sound plays, and the next button turns green.  
  wins++;
  streak++;
  setProperty("nextColorButton","background-color",rgb("50","93","44"));
  playSound("sound://category_alerts/vibrant_game_correct_answer_hit.mp3",false);
}


/** Function purpose - Finds and returns an error value based on the current difficulty setting.  
 *    This allows the different difficulties to have different error ranges.  
 */
function difficultyCheck(){
  
  // Creates a local variable to hold the error range.  
  var colorError=0;
  
  // Utilizes a switch function to check different cases of the difficulty.  
  switch(difficulty){
    
  // If it's easy, the error range is set to 100.  
  case "Easy":
    colorError=100;
    
  // If it's medium, the error range is set to 50.  
  break;case "Medium":
    colorError=50;
    
  // If it's hard, the error range is set to 25.  
  break;case "Hard":
    colorError=25;
  break;
  }
  
  /** Runs the checkColor() function to compare the values the player has chosen against the randomly generated values.  
   *    The found color error becomes the argument for the checkColor() function.  
   */
  checkColor(colorError);
}


/** Function purpose - Resets the entire screen and each list.  
 *    This allows everything to happen from a base screen once more.  
 */
function resetScreen(){
  
  // Removes the lock on all slider inputs by hiding the semi transparent text boxes.  
  hideElement("lockRedSlider");
  hideElement("lockGreenSlider");
  hideElement("lockBlueSlider");
  
  // Resets each slider input back to zero.  
  setNumber("redSliderInput",0);
  setNumber("greenSliderInput",0);
  setNumber("blueSliderInput",0);
  
  // Uses a for loop to set each value of the display base list to be unknown, or "???".  
  for(var i=0;i<displayBaseColor.length;i++){
    displayBaseColor[i]="???";
  }
  
  // Uses a for loop to reset each value of the user value list back to 0.  
  for(i=0;i<userColor.length;i++){
    userColor[i]=0;
  }
  
  // Runs the randomizeColor() function to restart the game, and give the player a new color to guess.  
  randomizeColor();
  
  // Shows the check button in favor of the next button to allow the player to check their next round of values.  
  hideElement("nextColorButton");
  showElement("checkColorButton");
}


/** Function purpose - Updates the screen to reflect any changes to the user values or wins.  
 *    This allows the player to see their changes.  
 */
function updateScreen(){
  
  // Finds each input value from each slider and places it into the user's color list.  
  userColor[0]=getNumber("redSliderInput");
  userColor[1]=getNumber("greenSliderInput");
  userColor[2]=getNumber("blueSliderInput");
  
  // Displays the created RGB color in the user box and on the outline of the base box.   
  setProperty("userColorOutput","background-color",rgb(userColor[0],userColor[1],userColor[2]));
  setProperty("baseColorOutput","border-color",rgb(userColor[0],userColor[1],userColor[2]));
  
  // Displays the user's color values to them.  
  setText("userRGBOutput","("+userColor+")");
  
  // Shows the current wins and streaks of the player in the statistics box.  
  setText("statisticsOutput","-- Stats --\nWins\n"+wins+"\nStreak\n"+streak);
}
