// LOGIN INFO
let formInput = document.getElementById("formInputt");
let emailLogin = "bensontrimble12@gmail.com";
let passLogin = "benson1234";


formInput.addEventListener("submit", function (event){
    event.preventDefault()
    let email1 = document.getElementById("exampleInputEmail1").value;
    let pass1 = document.getElementById("exampleInputPassword1").value;
    let statuss = document.getElementById("demoo");
    if (email1 === emailLogin && pass1 === passLogin){
        window.location.href = "./DASHBOARD/dashboard.html";
        // alert("Your Code is working now!")
    }else{
        statuss.innerHTML = "Your username or password is incorrect, please try again!!!";
    }
});
