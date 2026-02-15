        const form=document.getElementById("form");
        const username=document.getElementById("username");
        const email=document.getElementById("email");
        const password=document.getElementById("password");
        const cpassword=document.getElementById("confirm-password")
        const submit=document.getElementById("btn");

        form.addEventListener("submit",(e)=>{
            e.preventDefault();  //on submiting the form text will not refresh

            validateInput();
        })
        
        const validateInput = ()=>{
            const usernameValue=username.value.trim();
            const emailvalue=email.value.trim();
            const passwordvalue=password.value.trim(); 
            const cpasswordvalue=cpassword.value.trim();

            if(usernameValue === ""){
                setError(username,"username is required");
            }
            else{
                setSuccess(username);
            }

            if(emailvalue === ""){
                setError(email,"email is required");
            }
            else if(!isvalidemail(emailvalue)){
                setError(email,"provide a valid email address");
            }
            else{
                setSuccess(email);
            }

            if(passwordvalue === ""){
                setError(password,"password id required");
            }
            else if(passwordvalue.length<8){
                setError(password,"password must be at least 8 characters");
            }
            else{
                setSuccess(password);
            }

            if(cpasswordvalue === ""){
                setError(cpassword,"please confirm the password");
            }
            else if(cpasswordvalue !== passwordvalue){
                setError(cpassword,"password doesn't match");
            }
            else {
                setSuccess(cpassword)
            }

        }

        const setError=(element,message)=>{
            const inputcontrol=element.parentElement;
            const errordisplay=inputcontrol.querySelector('.error');
            errordisplay.innerText=message;

            inputcontrol.classList.add("error");
            inputcontrol.classList.remove("success");

        }
        const setSuccess=(element)=>{
            const inputcontrol=element.parentElement;
            const errordisplay=inputcontrol.querySelector('.error');
            errordisplay.innerText="";

            inputcontrol.classList.remove("error");
            inputcontrol.classList.add("success");

        }
        function isvalidemail(e){
            var reg= /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return reg.test(e);
        }