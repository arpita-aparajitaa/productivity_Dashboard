function openFeatures() {
  var allElems = document.querySelectorAll(".elem");
  var fullElemPage = document.querySelectorAll(".fullElem");
  var fullElemPageBackBtn = document.querySelectorAll(".fullElem .back");

  allElems.forEach(function (elem) {
    elem.addEventListener("click", function () {
      fullElemPage[elem.id].style.display = "block";
    });
  });

  fullElemPageBackBtn.forEach(function (back) {
    back.addEventListener("click", function () {
      fullElemPage[back.id].style.display = "none";
    });
  });
}
openFeatures();

function todoList() {


  var currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task is empty");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");

    let sum = "";
    currentTask.forEach(function (elem, idx) {
      sum =
        sum +
        `<div class="task">
                  <h5>${elem.task}<span class=${elem.imp}>imp</span></h5>
                  <button id=${idx}>Mark as Completed</button>
               </div>`;
    });
    allTask.innerHTML = sum;

    localStorage.setItem("currentTask", JSON.stringify(currentTask));

    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }
  renderTask();

  let form = document.querySelector(".addTask form");
  let taskinput = document.querySelector(".addTask form input");
  let taskDetailsinput = document.querySelector(".addTask form textarea");
  let taskCheckbox = document.querySelector(".addTask form #check");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    currentTask.push({
      task: taskinput.value,
      details: taskDetailsinput.value,
      imp: taskCheckbox.checked,
    });
    renderTask();
    taskinput.value = "";
    taskDetailsinput = "";
    taskCheckbox.checked = "false";
  });
}

todoList();

function dailyPlanner() {
  var hours = Array.from({ length: 18 }, function (elem, idx) {
    return `${6 + idx}:00 - ${7 + idx}:00`;
  });
  var dayPlanner = document.querySelector(".day-planner");
  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};

  wholeDaySum = "";
  hours.forEach(function (elem, idx) {
    var savedData = dayPlanData[idx] || "";
    wholeDaySum =
      wholeDaySum +
      `<div class="day-planner-time">
            <p>${elem}</p>
            <input id=${idx} type="text" placeholder="..."value=${savedData}>
         </div>   `;
  });

  dayPlanner.innerHTML = wholeDaySum;

  var dayPlannerInput = document.querySelectorAll(".day-planner input");
  dayPlannerInput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      dayPlanData[elem.id] = elem.value;

      localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
    });
  });
}

dailyPlanner();

function motivationalQuote() {
  var motivationQuote = document.querySelector(".motivation-2 h1");
  var motivationAuthor = document.querySelector(".motivation-3 h2");

  async function fetchquote() {
    let response = await fetch("https://dummyjson.com/quotes/random");

    let data = await response.json();

    motivationQuote.innerHTML = data.quote;
    motivationAuthor.innerHTML = `${"~"} ${data.author}`;
  }
  fetchquote();
}
motivationalQuote();

function pomodoroTimer(){
  
let timer = document.querySelector('.pomo-timer h1')
var startBtn=document.querySelector('.pomo-timer .Start-timer')
var pauseBtn=document.querySelector('.pomo-timer .Pause-timer')
var resetBtn=document.querySelector('.pomo-timer .Reset-timer')
var session=document.querySelector('.pomodoro-container .session')

var isWorkSession = true

let timerInterval=null

let totalSeconds = 24*60;


function upDateTimer(){
  let minutes = Math.floor(totalSeconds/60)
  let seconds = totalSeconds%60

  timer.innerHTML=`${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')}`

}

function startTimer(){
  clearInterval(timerInterval)

  if(isWorkSession){
    timerInterval=setInterval(()=>{
  if(totalSeconds>0){
    totalSeconds--
    upDateTimer()
  }else{
    isWorkSession=false
    clearInterval(timerInterval)
    timer.innerHTML='05:00'
    session.innerHTML='Take A Break'
    session.style.backgroundColor='#000046'
     totalSeconds=5*60
  }
},5)
  }else{
    timerInterval=setInterval(()=>{
  if(totalSeconds>0){
    totalSeconds--
    upDateTimer()
  }else{
    isWorkSession=true
    clearInterval(timerInterval)
    timer.innerHTML='24:00'
     session.innerHTML='Work Session'
     session.style.backgroundColor='#043915'
       totalSeconds=25*60
  }
},5)
  }
}


function pauseTimer(){
  clearInterval(timerInterval)
}

function resetTimer(){
  totalSeconds = 24*60
  clearInterval(timerInterval)
  upDateTimer()
}

startBtn.addEventListener('click',startTimer)
pauseBtn.addEventListener('click',pauseTimer)
resetBtn.addEventListener('click',resetTimer)

}

pomodoroTimer()

function weatherFunctionality(){
  var apiKey='7d705d0f705943a7b4f165626261101'
var city='Bhubaneswar'

var header1Time=document.querySelector('.header1 h1')
var header1Date=document.querySelector('.header1 h2')
var header2Temp=document.querySelector('.header2 h2')
var header2Condition=document.querySelector('.header2 h4')
var precipitation=document.querySelector('.header2 .precipitation')
var humidity=document.querySelector('.header2 .humidity')
var wind=document.querySelector('.header2 .wind')
var h2=document.querySelector('.nav-in h2')

const characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
const text=h2.innerText

let iteration=0


h2.addEventListener("mouseenter", () => {

    setInterval(() => {
        const str=text.split('').map((char,index)=>{
            if(index<iteration){
                return char
            }
        return characters.split("")[Math.floor(Math.random()*52)]
        }).join("")
        h2.innerText=str
        iteration+=0.5
    }, 50);      
})

async function weatherAPICall(){
  var response=await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city} `)
 
  var data=await response.json()
  console.log(data.current);
  
  header2Temp.innerHTML = `${data.current.temp_c}°C`
  header2Condition.innerHTML=`${data.current.condition.text}`
  wind.innerHTML=`Wind: ${data.current.wind_kph} KM/h`
  humidity.innerHTML=`Humidity:${data.current.humidity} %`
  // precipitation.innerHTML=`Heat Index:${data.current.heatindex_c} %`
  precipitation.innerHTML=`Heat Index:${data.current.heatindex_c} %`
}
weatherAPICall()
function timeDate(){
  const totaldaysOfWeek=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
  const totalMonths = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
  
  var date=null;
  date=new Date()

  var dayOfWeek=totaldaysOfWeek[date.getDay()]
  var hours=date.getHours()
  var minutes=date.getMinutes()
  var seconds=date.getSeconds()
  var tarikh=date.getDate()
  var month=totalMonths[date.getMonth()]
  var year=date.getFullYear()

  header1Date.innerHTML=`${tarikh} ${month},${year}`

  if(hours>12){
    header1Time.innerHTML=`${dayOfWeek},${hours-12}:${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')} PM`
  }else{
    header1Time.innerHTML=`${dayOfWeek},${hours}:${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')} AM`
  }
  
  
}


setInterval(() => {
  timeDate()
}, 1000);
}

weatherFunctionality()


function dailyGoal() {
    var currentTask = JSON.parse(localStorage.getItem("currentTasks")) || [];

    function renderTask() {
        let allTask = document.querySelector(".allTasks");
        let sum = "";

        currentTask.forEach(function (elem, idx) {
            sum += `
        <div class="task">
          <h3>${elem.task} ${elem.imp ? '<span class="imp">imp</span>' : ''}</h3>
          <button id="${idx}">Mark as Completed</button>
        </div>`;
        });

        allTask.innerHTML = sum;
        localStorage.setItem("currentTasks", JSON.stringify(currentTask));

        document.querySelectorAll(".task button").forEach(function (btn) {
            btn.addEventListener("click", function () {
                currentTask.splice(btn.id, 1);
                renderTask();
            });
        });
    }

    renderTask();

    let form = document.querySelector(".addTasks form");
    let taskInputVal = document.querySelector(".addTasks form input");
    let taskDetailsInputVal = document.querySelector(".addTasks form textarea");
    let taskCheckBoxVal = document.querySelector(".addTasks form #check");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        currentTask.push({
            task: taskInputVal.value,
            details: taskDetailsInputVal.value,
            imp: taskCheckBoxVal.checked,
        });

        renderTask();
        taskInputVal.value = "";
        taskDetailsInputVal.value = "";
        taskCheckBoxVal.checked = false;
    });
}
dailyGoal();