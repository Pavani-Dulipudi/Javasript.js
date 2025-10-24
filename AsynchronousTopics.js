//setTimeOut


// console.log("Before Time out");
// setTimeout(function(){
//     console.log("After TimeOut");
// },3000)


let count=0;
let interval=setInterval(function(){
    console.log(count);
    count+=1;
    if(count==4)
    {
        clearInterval(interval);
    }
},1000);