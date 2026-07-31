 /* ==========================
   LOVE LETTER
========================== */

const loveLetter = `Happy Girlfriend's Day, my sweet love ❤️

I want to let you know that I am very grateful to have you in my life, and I pray that we stay together till the end of time and beyond...

I want us to be in each other's company every day, wake up and kiss and be in love together...

Share happy moments, sad moments, anger, laughter, and every beautiful memory together...

I love you my sweetest, most precious, my love, my baby.

Forever Yours,

Your pyara sa baby ❤️`;


/* ==========================
   FLOATING HEARTS
========================== */

const hearts = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = Math.random() > 0.5 ? "💖" : "💕";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (18 + Math.random()*18) + "px";

    heart.style.animationDuration = (5 + Math.random()*5) + "s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,500);


/* ==========================
   CHERRY BLOSSOMS
========================== */

const petals = document.getElementById("petals");

function createPetal(){

    const petal = document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.fontSize=(18+Math.random()*10)+"px";

    petal.style.animationDuration=(7+Math.random()*5)+"s";

    petals.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },12000);

}

setInterval(createPetal,700);


/* ==========================
   SPARKLES
========================== */

const sparkles = document.getElementById("sparkles");

function createSparkle(){

    const star = document.createElement("div");

    star.className="sparkle";

    star.innerHTML="✨";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.fontSize=(10+Math.random()*14)+"px";

    sparkles.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2500);

}

setInterval(createSparkle,400);


/* ==========================
   START BUTTON
========================== */

const startButton = document.getElementById("startButton");

startButton.addEventListener("click",()=>{

    document.getElementById("welcome").style.display="none";

    document.getElementById("letterPage").style.display="flex";

    const envelope=document.querySelector(".envelope");

    setTimeout(()=>{

        envelope.classList.add("open");

    },500);

    setTimeout(typeLetter,1700);

});


/* ==========================
   TYPEWRITER
========================== */

function typeLetter(){

    const target=document.getElementById("letterText");

    let i=0;

    const speed=30;

    target.innerHTML="";

    const typing=setInterval(()=>{

        target.innerHTML += loveLetter.charAt(i);

        i++;

        if(i>=loveLetter.length){

            clearInterval(typing);

            document.getElementById("continueButton").style.display="inline-block";

        }

    },speed);

}


/* ==========================
   CONTINUE
========================== */
/* ==========================
      OPEN SCRAPBOOK
========================== */

document.getElementById("continueButton").addEventListener("click",()=>{

    document.getElementById("letterPage").style.display="none";

    document.getElementById("galleryPage").style.display="flex";

});


/* ==========================
      LIGHTBOX
========================== */

const photos = document.querySelectorAll(".photo img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

photos.forEach(photo=>{

    photo.addEventListener("click",()=>{

        lightbox.classList.remove("hidden");

        lightboxImage.src = photo.src;

    });

});

lightbox.addEventListener("click",()=>{

    lightbox.classList.add("hidden");

});


/* ==========================
      CONTINUE TO NEXT PAGE
========================== */

document.getElementById("reasonsButton").addEventListener("click",()=>{

    document.getElementById("galleryPage").style.display="none";

    document.getElementById("reasonsPage").style.display="flex";

});
/* ==========================
      REASONS
========================== */

const reasons=[

"❤️ Because your smile makes my whole day better.",

"🌸 Because your hugs feel like home.",

"💕 Because you always make me feel loved.",

"🥹 Because every memory with you becomes my favourite.",

"💖 Because you're not just my girlfriend, you're my best friend.",

"✨ Because even ordinary days become special when I'm with you.",

"🌹 Because you're my beautiful Begum.",

"❤️ Because I want every tomorrow to have you in it.",

"♾️ Because I'd choose you again and again.",

"💞 Because you're simply... YOU."

];

let currentReason=0;

const gift=document.getElementById("giftBox");

const reason=document.getElementById("reasonText");

const next=document.getElementById("nextReason");

gift.addEventListener("click",()=>{

gift.style.display="none";

next.style.display="inline-block";

reason.innerHTML=reasons[currentReason];

});

next.addEventListener("click",()=>{

currentReason++;

if(currentReason<reasons.length){

reason.innerHTML=reasons[currentReason];

}else{

reason.innerHTML="❤️ There are millions more reasons... but my favourite one is simply because you're you. ❤️";

next.innerHTML="Continue ➜";

next.onclick=()=>{

alert("Love Meter coming in Part 3B ❤️");

};

}

});
/* ==========================
      LOVE METER
========================== */

document.getElementById("nextReason").onclick = () => {

document.getElementById("reasonsPage").style.display="none";

document.getElementById("loveMeterPage").style.display="flex";

};

let percent=0;

const fill=document.getElementById("meterFill");

const text=document.getElementById("meterText");

document.getElementById("fillLove").onclick=()=>{

if(percent>=100) return;

percent+=10;

fill.style.width=percent+"%";

text.innerHTML=percent+"%";

if(percent===100){

explodeHearts();

setTimeout(showEnding,3000);

}

};

function explodeHearts(){

for(let i=0;i<120;i++){

const heart=document.createElement("div");

heart.className="heartExplosion";

heart.innerHTML=Math.random()>0.5?"💖":"💕";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="0";

heart.style.setProperty("--x",Math.random());

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},3000);

}

}

function showEnding(){

document.getElementById("loveMeterPage").style.display="none";

document.getElementById("endingPage").style.display="flex";

typeEnding();

}

const endingMessage=`Dear Begum...

If someone ever asks me what my favourite place is...

I'll simply smile...

and answer...

Anywhere...

as long as it's with you.

❤️

Forever Yours,

Your pyara sa baby ❤️`;

function typeEnding(){

let i=0;

const area=document.getElementById("endingText");

area.innerHTML="";

const timer=setInterval(()=>{

area.innerHTML+=endingMessage.charAt(i);

i++;

if(i>=endingMessage.length){

clearInterval(timer);

}

},40);

}
/* ==========================
      NIGHT SKY
========================== */

const finalButton = document.getElementById("finalButton");

finalButton.addEventListener("click",()=>{

const sky=document.getElementById("nightSky");

sky.classList.remove("hidden");

sky.classList.add("active");

createStars();

setTimeout(()=>{

document.getElementById("shootingStar").classList.add("shoot");

},1500);

setTimeout(()=>{

document.getElementById("teddy").classList.add("show");

},3500);

});

function createStars(){

const stars=document.getElementById("stars");

for(let i=0;i<120;i++){

const star=document.createElement("div");

star.className="star";

star.innerHTML="✨";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*3+"s";

stars.appendChild(star);

}

}

document.getElementById("teddy").addEventListener("click",()=>{

alert("❤️ Begum...\n\nIf I had one wish...\n\nI'd choose you.\nAgain.\nEvery single time.\n\nForever Yours,\nYour pyara sa baby ❤️");

});