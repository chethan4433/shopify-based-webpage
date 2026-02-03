let myform=document.querySelector('form')
console.log(myform);

myform.onsubmit=(e)=>{
    e.preventDefault();
    console.log("form submitted");
    
    let inputBox=document.querySelectorAll('input')
    console.log(inputBox);

    let formdata={}
    inputBox.forEach((input)=>{

        //! to  
        if (input.type === 'radio'){
            if (input.checked){
                formdata[input.name]=input.value;
            }
        } 
        else{
                formdata[input.name]=input.value;
            }
    })
    console.log(formdata);

    //! storing userdata in local storage in JSON format
    localStorage.setItem('Userdata',JSON.stringify(formdata))
    // sessionStorage.setItem('Userdata',JSON.stringify(formdata))
    alert("User Register Sucessfully")
    
    //! rendering to login page after suceesfully registered 
    window.location.href='./login 1.html'
}
