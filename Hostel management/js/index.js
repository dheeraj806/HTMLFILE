//all global variables decliration
let allUserInfo = [];
let regForm = document.querySelector(".reg-form");
let loginForm = document.querySelector(".login-form");
let allInput=regForm.querySelectorAll("input");
let allLoginInput = loginForm.querySelectorAll("input");
let regBtn = regForm.querySelector("button");
let loginBtn = loginForm.querySelector("button");
console.log(allLoginInput);

// getting data from localstorage
if(localStorage.getItem("allUserInfo")!= null)
{
  allUserInfo = JSON.parse(localStorage.getItem("allUserInfo"));  
}
console.log(allUserInfo);

// registration coding
regForm.onsubmit =(e) =>{
    e.preventDefault()
    let checkEmail = allUserInfo.find((data)=> { return data.email == allInput[4].value})
     if(checkEmail == undefined)
{
    let data = {};
    for(let el of allInput)
    {
        let key = el.name;
        data[key]= el.value;
    }
   regBtn.innerText = "Proccessing..." 
   setTimeout(() =>{
     regBtn.innerText = "Resgister"
    allUserInfo.push(data);
localStorage.setItem("allUserInfo",JSON.stringify(allUserInfo));
swal ("Good Job !",'Registration  Success !','success');
   },2000 )
    
    
}
else{
    swal ("Failed !",'already exit !','fail');
}
}

// login coding

loginForm.onsubmit = (e) => {
    e.preventDefault();

    let email = allLoginInput[0].value.trim();
    let password = allLoginInput[1].value.trim();

    if (email === "") {
        swal("Warning", "Email is empty!", "warning");
        return;
    }

    if (password === "") {
        swal("Warning", "Password is empty!", "warning");
        return;
    }

    // check email in database
    let checkEmail = allUserInfo.find((data) => {
        return data.Email === email;
    });

    if (checkEmail !== undefined) {

        if (checkEmail.Password === password) {

            loginBtn.innerText = "Please wait...";

            setTimeout(() => {
                loginBtn.innerText = "Login";
                 delete checkEmail.Password ;
               
               sessionStorage.setItem("__au__",JSON.stringify(checkEmail));
               window.location ="profile/profile.html";
            }, 2000);

        } else {
            swal("Warning", "Wrong password!", "warning");
        }

    } else {
        swal("Warning", "Wrong email!", "warning");
    }
};




























































   










