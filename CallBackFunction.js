//Call Back Function
function function1(call){
    console.log("GOOD MORNING");
    call();
}
function function2(call){
    console.log("EVERYONE");
    call();
}
function function3(call){
    console.log("I AM PAVANI");
    call();
}
function function4(){
    console.log("I AM FROM PITHAPURAM");
}
function1(()=>(function2(()=>function3(function4))));