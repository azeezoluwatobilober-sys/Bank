// const dropSave = document.getElementById("ahhh");
// let svgg = document.getElementById("svggg");

// dropSave.addEventListener("click", function rotatee(){
//     svgg.style.transform = "rotate(180deg)";
//     svgg.style.transition = "1s";
// });

// LOGIN INFO
let formInput = document.getElementById("formInputt");
let emailLogin = "bensontrimble@gmail.com";
let passLogin = "benson123";


formInput.addEventListener("submit", function (event){
    event.preventDefault()
    let email1 = document.getElementById("exampleInputEmail1").value;
    let pass1 = document.getElementById("exampleInputPassword1").value;
    let statuss = document.getElementById("demoo");
    if (email1 === emailLogin && pass1 === passLogin){
        window.location.href = "../DASHBOARD/dashboard.html";
        // alert("Your Code is working now!")
    }else{
        statuss.innerHTML = "Your username or password is incorrect, please try again!!!";
    }
});