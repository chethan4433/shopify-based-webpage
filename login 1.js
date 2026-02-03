let myform=document.querySelector('form')
console.log(myform);

myform.onsubmit=(e)=>{
    e.preventDefault();
    console.log("form submitted");
    
    let username=document.querySelectorAll('input')[0].value
    let password=document.querySelectorAll('input')[1].value

    console.log(username,password);
    
    let storedData=JSON.parse(localStorage.getItem('Userdata'))
    console.log(storedData);
    
    if(username === storedData.username && password === storedData.passward){
        alert("login successfull")
        window.location.href='./homepage 1.html'
    }
    else{
        alert("Invalid user details")
    }
}