  // Question 1 
  let empName : string = "Sakthigv";
  const id : number =101;
  let department : string = "Tester";
  let salary : number = 15000;
  let exp : number = 6;

  console.log("EMPLYER NAME : ",empName);
  console.log("EMPLYER Id : ",id);
  console.log("DEPARTMENT : ",department);
  console.log("SALARY : ",salary);

  //Question 2 :
  let isEligible : boolean = true;
  if(isEligible){
    console.log("ELIGIBLE TO GET BONUS");
  }else{
    console.log("NOT ELIGIBLE");
  }

//Questiom 3
if(exp>=5){
console.log("SENOIR");
}else{
    console.log("JUNIOR")
}

//Question 4
let workLocation : string = "Chennai";

if(workLocation === "Chennai"){
console.log("Hybrid");
}else{
    console.log("WORK FROM HOME");
}

//Question 5 
let monthInyear : number = 12;
let annualSalary = salary * monthInyear;
console.log("ANNUAL SALARY :",annualSalary);

//Question 6 
let employeNames : string[] = ["Sakthi,John,Suresh,Ganesh"];
for(let emploName of employeNames){
    console.log(emploName);
}

//Question 9
let attenacePercentage : number = 77;

if(attenacePercentage >=90){
    console.log("GOOD")
}else if(attenacePercentage >=75){
    console.log("AVERAGE");
}else if()attenacePercentage >= 50{
    console.log("LOW");
} 

// ===============================================

//Task 1 ;
console.log("\nif-else Condition");
let score : number = 75;
if(score >=50){
console.log("PASS");
}else{
    console.log("FAIL");
}


//TAsk 2
console.log("\nUsing if-else Condition for checking temperature");
let temperature : number = 35;
if(temperature >= 30){
  console.log("HOT");
}else{
    console.log("NORMAL");
}

//TASK 3
console.log("\nUsing Switch Case to find browser");
let browser : string = "Chrome";
switch(browser){
case "Chrome" :
console.log("Google");
break;
case "Edge":
    console.log("Microsoft");
    break;
case "Safari":
    console.log("Apple");
    break;
 default :
    console.log("INVALID BROWSER");       
}

//TASk 4
console.log("\nPrint number from 1 to 20");
for(let i=1;i<=20;i++){
console.log(i);
}

//Task 5
console.log("\n without loop Sum of Numbers from 1 to 10");
let num = 0;
let one = num + 1;
console.log("SUM of 1 :",one);
let two = one + 2;
console.log("SUM of 2 :",two);
let three = two + 3;
console.log("SUM of 3 :",three);
let four = three + 4;
console.log("SUM of 4 :",four);
let five = four + 5;
console.log("SUM of 5 :",five);
let six = five + 6;
console.log("SUM of 6 :",six);
let seven = six + 7;
console.log("SUM of 7 :",seven);
let eight = seven + 8;
console.log("SUM of 8 :",eight);
let nine = eight + 9;
console.log("SUM of 9 ",nine);
let ten = nine + 10 ;
console.log("SUM of 10 :",ten);


//Tasl 6;
console.log("\nSum of number from 1 to 10");
let no : number = 0;
for(let i=1;i<=10;i++){
   no = no + i;
   console.log(no);  
}

//Task 7 
console.log("\nMultiplication Table of %");

for(let i=1;i<=10;i++){
    console.log(i,"* % =",i*5);
}

//task 8 
console.log("\nfinding even numbers from 1 to 20 using while loop");  
let n = 1;
while(n<=20){ 
    if(n%2 == 0){
        console.log(n);
    }
    n++;
}


//task 9
console.log("\nPrint 5 to 1 using doWhile loop");
let j : number = 5;
do{
    console.log(j);
    j--;
}while(j>=1)

//Task 10 :
console.log("\nPrint numbers from 1 to 20 using dowhile loop");
let p : number = 1;
do{
    if( p % 2 == 0){
        console.log(p);
    }
    p++;
}while(p<=20)