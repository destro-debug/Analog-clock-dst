let manualTime = null;

const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");
const smallTime = document.getElementById("smallTime");
const ampmDisplay = document.getElementById("ampm");
const dateDisplay = document.getElementById("date");
const tzSelect = document.getElementById("timezoneSelect");

const manualDialog = document.getElementById("manualDialog");
const manualBtn = document.getElementById("manualBtn");
const manualOk = document.getElementById("manualOk");
const manualCancel = document.getElementById("manualCancel");

const manualDate = document.getElementById("manualDate");
const manualHour = document.getElementById("manualHour");
const manualMinute = document.getElementById("manualMinute");
const manualAMPM = document.getElementById("manualAMPM");

for(let i=-12;i<=12;i++){
    let opt=document.createElement("option");
    opt.value=i;
    opt.textContent="UTC"+(i>=0?"+":"")+i;
    tzSelect.appendChild(opt);
}

const clock = document.getElementById("clock");
const numbersContainer = document.getElementById("numbersContainer");

function createNumbers(){
    numbersContainer.innerHTML="";
    for(let i=1;i<=12;i++){
        let num=document.createElement("div");
        num.className="number";
        let angle=(i*30-90)*Math.PI/180;
        let radius=clock.offsetWidth/2*0.8;
        num.style.left=(clock.offsetWidth/2+radius*Math.cos(angle))+"px";
        num.style.top=(clock.offsetHeight/2+radius*Math.sin(angle))+"px";
        num.textContent=i;
        numbersContainer.appendChild(num);
    }
}
createNumbers();
window.addEventListener("resize",createNumbers);

manualBtn.onclick=()=>{
    manualDialog.style.display="flex";
};
manualCancel.onclick=()=>{
    manualDialog.style.display="none";
};
manualOk.onclick=()=>{
    let dt=new Date(manualDate.value);
    let h=parseInt(manualHour.value);
    let m=parseInt(manualMinute.value);
    if(manualAMPM.value==="PM" && h<12) h+=12;
    if(manualAMPM.value==="AM" && h===12) h=0;
    dt.setHours(h,m,0);
    manualTime=dt;
    manualDialog.style.display="none";
};

function updateClock(){
    let now = manualTime ? new Date(manualTime) : new Date();
    let offset=parseInt(tzSelect.value||0);
    now.setHours(now.getHours()+offset);

    let hours=now.getHours();
    let minutes=now.getMinutes();
    let seconds=now.getSeconds();

    let displayHour=hours%12||12;
    let ampm=hours>=12?"PM":"AM";

    hourHand.style.transform=`translateX(-50%) rotate(${displayHour*30+minutes*0.5}deg)`;
    minuteHand.style.transform=`translateX(-50%) rotate(${minutes*6}deg)`;
    secondHand.style.transform=`translateX(-50%) rotate(${seconds*6}deg)`;

    smallTime.textContent =
        displayHour.toString().padStart(2,"0")+":"+
        minutes.toString().padStart(2,"0")+" "+ampm;

    ampmDisplay.textContent=ampm;
    dateDisplay.textContent=now.toDateString();

    if(manualTime){
        manualTime.setSeconds(manualTime.getSeconds()+1);
    }

    setTimeout(updateClock,1000);
}
updateClock();