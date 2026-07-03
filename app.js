let userScore=0;
let compScore=0;
//accces all element ¡
 const choices=document.querySelectorAll(".choice");
 const msg=document.querySelector("#msg");
 const userScorePara=document.querySelector("#user-score")
 const compScorePara=document.querySelector("#comp-score");
 // Generate comp choice
 const genCompChoice = () =>{
   const options =["rock","paper","scissors"];
   const randomIdx=Math.floor(Math.random () * 3);
   return options[randomIdx];
 };
 // creat a function for show the user win
 const showWin=(userWin,userChoice,compChoice)=>{
   if(userWin){
     console.log("you win")
     userScore++;
     userScorePara.innerText=userScore;
  msg.innerText=`Wow You Win Your ${userChoice} beats ${compChoice}`;
  msg.style.background="green";
  msg.style.fontWeight="900px";
  msg.style.color ="black";
  msg.style.fontSize="2.2rem"
    
   }
   else {
     console.log("You loose")
     compScore++;
     compScorePara.innerText=compScore;
     msg.innerText=`You loose ${compChoice} beats Your ${userChoice}`;
  msg.style.background="#78b2cb";
  msg.style.fontWeight="900px";
  msg.style.color ="black";
   }
 }
 //draw game condition
 const drawGame=()=>{
   console.log("Game  draw");
   ;
   msg.innerText="Game draw"
  msg.style.background="#C9D9E9";
  msg.style.fontWeight="900px";
  msg.style.color ="black";
 }
 //play game
 const playGame=(userChoice)=>{
   console.log("user choice =",userChoice);
   const compChoice = genCompChoice();
   console.log("comp choice =" ,compChoice);
   //Draw game
   if(compChoice==userChoice){
     drawGame();
   }else{
     let userWin=true;
     if(userChoice ==="rock"){
   //comp choice ya to  paper ya scissors
   
  userWin=compChoice==="paper" ? false : true;
     
   }else if(userChoice=="paper"){
     //rock scissors 
 userWin=compChoice=="scissors" ? false: true;
   }
   else{
   userWin = compChoice ==="rock"
   ? false : true;
     
   }
   showWin(userWin,userChoice,compChoice )
   }
 };
 //onclick
 choices.forEach((choice)=>{
   choice.addEventListener("click",()=>{
     const userChoice=choice.getAttribute("id");
    playGame(userChoice);
   });
 });
 
 
 let msgContainer=document.querySelector("#msgContainer")
 