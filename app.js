// .... CHAPTER # 31 STARTED ....
// QUESTION # 01

let currentDate = new Date();
document.write(`${currentDate} <br>`)

//  CHAPTER # 31 
// QUESTION # 02

let months = ["January", "February", "March", "April", "May", "June", 
"July", "August", "September", "October", "November", "December"];

let now = new Date()
let nowMonth = now.getMonth();

document.write(`<h4> Current month is : ${months[nowMonth]}</h4>`);


//  CHAPTER # 31 
// QUESTION # 03

let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

let nowDate = new Date();
let nowDay = nowDate.getDay();
let currentDay = days[nowDay];

let today = currentDay.slice(0,3);
document.write(`<h4>Today is ${today}</h4>`)

//  CHAPTER # 31 
// QUESTION # 04

const dayss = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];


let newDate = new Date()
let day = newDate.getDay()
let currentDin = dayss[day];

if(currentDin === "Saturday" || currentDin === "Sunday"){
  document.write("It's a fun day 🤗")  
}
else{
document.write("Working days 😪")
}

//  CHAPTER # 31 
// QUESTION # 05

let date = new Date();
let nowDatee = date.getDate();

if(nowDatee < 16){
document.write(`<h4>First fifteen days of the month.</h4>`)
}
else{
 document.write(`<h4> Last days of the month.</h4>`) 
};



//  .... CHAPTER # 32 STARTRED ....
// QUESTION # 06

 date = new Date();
 let pastDate = new Date("1 jan 1970");
 let milli = date - pastDate;

document.write(`<h4> Current Date : ${date}</h4>`) 
// MILLISECONDS
document.write(`<h4> Elapsed milliseconds since Jan 1, 1970 : ${milli} </h4>`)

//  MINUTES
let mins = milli / (1000 * 60);
document.write(`<h4>Elapsed minutes since Jan 1, 1970 : ${mins} </h4>`);

//  CHAPTER # 32 
// QUESTION # 07

date = new Date();
let hours = date.getHours();

if(hours < 12){
  document.write("<h3>It's AM </h3>")
}

else{
  document.write(`<h3> It's PM </h3>`)
}

//  CHAPTER # 32 
// QUESTION # 08
 
let laterDate = new Date("31 dec 2020");
document.write(`<h4> Later Date :  ${laterDate}</h4>`)

//  .... CHAPTER # 33 STARTRED ....
// QUESTION # 09

date = new Date();
 let ramadan = new Date("17 feb 2026");

 let diff = ramadan - date;

let LeftDays = Math.floor (diff / (1000 * 60 * 60 * 24 ));

document.write(`<h4> ${LeftDays} days have been passed since 1st Ramadan , 2026 </h4>`)


// CHAPTER # 33 
// QUESTION # 10

let refDate = new Date("12 05 2015");
let beginDate = new Date("01 jan 2015");

let differ = refDate - beginDate;
let sec = differ / 1000;

document.write(`<h4> ON reference date ${refDate} ${sec} had passed since beginning.</h4>`)

// CHAPTER # 33 
// QUESTION # 11

date = new Date();
let hoursAgo = new Date(date);
hoursAgo . setHours(date . getHours() - 1);

document.write(`<h4>Current Date : ${date} 1 hour ago it was ${hoursAgo}</h4>`)


//  .... CHAPTER # 34 STARTRED ....
// QUESTION # 12

date = new Date();
let hundredYears = new Date(date);
hundredYears.setFullYear(date.getFullYear() - 100);

document.write(`<h4> Current Date : ${date} 100 years back , it was ${hundredYears}</h4>`)



// CHAPTER # 34
// QUESTION # 13

let age = prompt("What's your age ? ");
date = new Date();
let year = date.getFullYear();

let birthYear = year - age;
document.write(`<h4> Your age is ${age} <br>
  Your birth year is ${birthYear}</h4>`)


  
// CHAPTER # 34
// QUESTION # 14

let month = ["January", "February", "March", "April", "May", "June", 
"July", "August", "September", "October", "November", "December"];

document.write(`<h1> K-Electric Bill</h1>`);
let customerName = "ABC customer";
date = new Date();
let currentMonth = date.getMonth();

let unitNum = 410;
let chargeUnit = 16;

let netAmount = unitNum * chargeUnit;
let latePayment = 350;
let grossAmount = netAmount + latePayment;

document.write(`<h5> Customer Name : ${customerName}</h5>`);
document.write(`<h5> Month : ${month[currentMonth]}</h5>`)
document.write(`<h5> Number of units :  ${unitNum}</h5>`)
document.write(`<h5> Charges per unit :  ${chargeUnit}</h5>`);
document.write(`<h5> Net amount payable (within due date) :  ${netAmount}</h5>`);
document.write(`<h5> Late payment sucharge :  ${latePayment}</h5>`);
document.write(`<h5> Gross amount payable (after due date) :  ${grossAmount}</h5>`);

                           // ...... THE END ......

