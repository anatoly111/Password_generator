// Random Password Generator

function GeneratePass(include_lower,include_special_char,PassLength,include_num){
    let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let special = "!@£$%&*?";
    let letters = "abcdefghijklmnopqrstuvwxyz";
    let nums = "1234567890";

    let allowed = "";
    let password = "";

     allowed += include_lower ?  letters : "";
     allowed += upper;
     allowed += include_special_char ? special: "";
     allowed += include_num ? nums: "";

     for(let i = 0; i < PassLength; i++){
        const randomIndex = Math.floor(Math.random()* allowed.length);
        password += allowed[randomIndex];
     }



return password
}

let PassLength = 14;

const myNumBttn = document.getElementById("number")
const mySpecialBttn = document.getElementById("special")
const mylowerBttn = document.getElementById("lower")
let result = document.getElementById("result")
let bttn = document.getElementById("mysubmit")

bttn.onclick = function(){
     
    let include_lower = mylowerBttn.checked;
    let include_special_char = mySpecialBttn.checked;
    let include_num = myNumBttn.checked;


    let pass = GeneratePass(include_lower,include_special_char,PassLength,include_num);



    result.textContent = `${pass}`;
}








