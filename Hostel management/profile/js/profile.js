// all global variable decleration
let userInfo;
let user;
let allBData =  [];
let navBrand = document.querySelector(".navbar-brand");
let logoutBtn = document.querySelector(".logout-btn");
let bookingForm = document.querySelector(".booking-form");
let allBInput = bookingForm.querySelectorAll("input");
let bTextarea = bookingForm.querySelector("textarea");
let bCloseBtn = document.querySelector(".b-modal-close-btn");
let bListTBody = document.querySelector(".booking-list");
let bRegBtn = document.querySelector(".open-modal-btn");
let editIndex = null;
// check user is login or not 
if(sessionStorage.getItem("__au__")==null)
{
  window.location ="../index.html";
}
userInfo = JSON.parse(sessionStorage.getItem("__au__"));
navBrand.innerHTML = userInfo["Hostel name"];
user = userInfo.Email.split("@")[0];

  
 // getting data from storage
 const fetchData = (Key) => {
  if(localStorage.getItem(Key) != null)
  {
     const data = JSON.parse(localStorage.getItem(Key));
     return data;
  }
  else{
   return [];
  }

 }
 // format date function
// const formatDate = (data) =>{
// const date = new Date(data);
// let yy = date.getFullYear();
// let mm = date.getMonth()+1;
// let dd = date.getDate();
//
// let time = date.toLocaleTimeString();
// dd = dd < 10 ? "0"+dd : dd
// mm = mm < 10 ? "0"+mm : mm
//console.log(`${dd}-${mm}-${yy} ${time}`);
// }
function formatDate(dateString){
    let date = new Date(dateString);
    let day = String(date.getDate()).padStart(2,'0');
    let month = String(date.getMonth()+1).padStart(2,'0');
    let year = date.getFullYear();
    let time = date.toLocaleTimeString();

    return `${day}-${month}-${year},${time}`;
}

 allBData = fetchData(user+"_allBData")|| [];


  //logout coding
  logoutBtn.onclick = () =>{

   logoutBtn.innerHTML = "Please wait...";
    setTimeout(() => {
       logoutBtn.innerHTML = "Logout";
       sessionStorage.removeItem("__au__");
       window.location = "../index.html"
    },3000)

  }
  
 bookingForm.onsubmit = (e) =>{
e.preventDefault();

let data = {
notice: bTextarea.value,
createdAt : new Date ()
}

for(let el of allBInput){
let Key = el.name;
let value = el.value;
data[Key] = value
}

if(editIndex !== null){

allBData[editIndex] = data;
editIndex = null;

swal("Updated!","Booking Updated Successfully",'success');

}else{

allBData.push(data);

swal("Good Job!","Booking Success",'success');

}

localStorage.setItem(user+"_allBData",JSON.stringify(allBData))

bookingForm.reset();
bCloseBtn.click();
ShowBookingData();

}                                                  // start booking coding
                                                   //  bookingForm.onsubmit = (e) =>{
                                                   //    e.preventDefault();
                                                   //   let data = {
                                                   //     notice:bTextarea.value,
                                                   //     createdAt : new Date ()
                                                   //  }
                                                   //   for(let el of allBInput){
                                                   //      let Key = el.name;
                                                   //      let value = el.value;
                                                   //      data[Key] = value
                                                   //   }
                                                   //   if(editIndex !== null){
                                                   //   allBData[editIndex] = data;   // update booking
                                                   //   editIndex = null;
                                                   //else{
                                                   //   allBData.push(data);          // new booking
                                                   //
                                                   //   localStorage.setItem(user+"_allBData",JSON.stringify(allBData))
                                                   //    swal("Good Job !","Booking Success",'success');
                                                   //   bookingForm.reset();
                                                   //   bCloseBtn.click();
                                                   //   ShowBookingData();
                                                   //  }
  
  //  show booking data
   const ShowBookingData = () =>{
      bListTBody.innerHTML ='';
      allBData.forEach((item,index)=>{
        bListTBody.innerHTML+= `<tr>
                <td class="text-nowrap">${index+1}</td>
                <td class="text-nowrap">${item.location}</td>
                <td class="text-nowrap">${item.roomNo}</td>
                <td class="text-nowrap">${item.fullname}</td>
                <td class="text-nowrap">${formatDate(item.checkInDate)}</td>
                <td class="text-nowrap">${formatDate(item.checkOutDate)}</td>
                <td class="text-nowrap">${item.totalpeople}</td>
                <td class="text-nowrap">${item.mobile}</td>
                <td class="text-nowrap">${item.price}</td>
                <td class="text-nowrap">${item.notice}</td>
                <td class="text-nowrap">${formatDate(item.createdAt)}</td>
                <td class="text-nowrap">
                    <button class="btn edit-btn p-1 px-2 btn-primary"> <i class="fa fa-edit"></i></button>
                    <button class="btn check-btn p-1 px-2 text-white btn-info"> <i class="fa fa-check"></i></button>
                    <button class="btn del-btn p-1 px-2 btn-danger"> <i class="fa fa-trash"></i></button>
                </td>
             </tr>`  
      } );  
      deleteBDataFunc();
      updateBDataFunc();
}
    ShowBookingData();

  // booking delete coding
  function deleteBDataFunc (){
let allBdelBtn = bListTBody.querySelectorAll(".del-btn")
localStorage.setItem(user+'_allBData',JSON.stringify(allBData))
allBdelBtn.forEach((btn,index)=>{
  btn.onclick = () =>{
    swal({
  title: "Are you sure?",
  text: "Once deleted, you will not be able to recover this imaginary file!",
  icon: "warning",
  buttons: true,
  dangerMode: true,
})
.then((willDelete) => {
  if (willDelete) {
    allBData.splice(index,1);
localStorage.setItem(user+'_allBData',JSON.stringify(allBData))
ShowBookingData();
    swal("Poof! Your imaginary file has been deleted!", {
      icon: "success",
    });
  } else {
    swal("Your imaginary file is safe!");
  }
});
    
}
})
} 

 // update coding
 // function updateBDataFunc (){
 //  let allBEditBtn = bListTBody.querySelectorAll(".edit-btn");
 //  allBEditBtn.forEach((btn,index)=>{
 //    btn.onclick = () =>{
 //   bRegBtn.click();
 //   let allBBtn = bookingForm.querySelectorAll("button");
 //   console.log(allBBtn);
 //    }
 //  })
 // }
 //
  
  function updateBDataFunc (){
    let allBEditBtn = bListTBody.querySelectorAll(".edit-btn");

    allBEditBtn.forEach((btn,index)=>{
        btn.onclick = () => {

            editIndex = index;

            let data = allBData[index];

            for(let el of allBInput){
                el.value = data[el.name];
            }
           // fill textarea
          bTextarea.value = data.notice;

            bRegBtn.click(); // open form
             let allBBtn = bookingForm.querySelectorAll("button");
             allBBtn[0].classList.add("d-none");
             allBBtn[1].classList.remove("d-none");
             
          
        }
        bookingForm.reset('');
    })
}

  
  

  

  

  
  
  

  
  
  

    
    
    
    
    
    































