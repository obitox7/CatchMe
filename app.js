let circle=document.getElementById("catchme");
  circle.addEventListener('mouseenter',()=>{
      let w=document.getElementById("main").offsetWidth;
  let h=document.getElementById("main").offsetHeight;
  
let msg = [
  "Catch me! 😜",
  "Try to catch me! 🏃‍♂️💨",
  "Too slow! 🐌",
  "You can't catch me! 😈",
  "Nice try... not. 😂",
  "Think you're fast? 🧐",
  "Bet you can't 😏",
  "Missed again! 😬",
  "Almost had me! 😆",
  "L + Ratio 💀",
  "Still loading? 🕐",
  "404: Skills not found 🧠❌",
  "Grandma's faster 👵⚡",
  "You're built like lag 🐢",
  "Skill issue 💅",
  "This ain't it, chief 🤡",
  "Wanna try again? 🤔",
  "You sure you're human? 👽",
  "Touch grass first 🌱",
  "Better luck never 🚫",
  "Cry about it 😭",
  "Imagine missing 💭🎯",
  "That was sad... 😵",
  "Try using both hands 👐",
  "You're warming up, right? 🔥",
  "Is your screen broken? 📱❌"
];
  let cw=circle.offsetWidth;
  let ch=circle.offsetHeight;
    let maxx=Math.max(0,w-cw+50);
    let maxy=Math.max(0,h-ch);
 let a = Math.floor(Math.random()*maxx);
 let b =  Math.floor(Math.random()*maxy);
 let r=Math.floor(Math.random()*msg.length);
 circle.innerText=msg[r];
 
 gsap.to(circle,{
   x:a,
   y:b,
   duration:0.2,
 })
  console.log(w,h,a,b,r,msg[r]);

  
});

