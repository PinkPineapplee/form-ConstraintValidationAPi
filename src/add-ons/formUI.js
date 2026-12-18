import {getAllCountryNames} from "./countryValidation.js";




//Create function to make ui for form
function createFormUI(){

    console.log("i am form.js");

    const formDiv = document.createElement("div");
    const form = document.createElement("form");
    form.className = "form-Val";
    form.setAttribute("novalidate","true");
    form.setAttribute("method","POST");

   //Email components
    const container = document.createElement("fieldset");
    const emailLabel = document.createElement("label");
    emailLabel.textContent = "Email: " ;

    const emailInput = document.createElement("input");
    emailInput.type = "text";
    emailInput.name = "email";
    emailInput.placeholder = "example@gmail.com"

//country components
 const container1 = document.createElement("fieldset");
    const countryLabel = document.createElement("label");
    countryLabel.textContent = "Country: " ;

    const countrySelect = document.createElement("select");
   
    const countryInput = document.createElement("input");
     countryInput.name = "country";
    countryInput.type = "text";
    countryInput.placeholder = "japan";

    let countryOptions = document.createElement("option");
          

      let options = [getAllCountryNames()];   
      
      countryOptions.names = options;


//postal code components
 const container2 = document.createElement("fieldset");
    const postalCodeLabel = document.createElement("label");
    postalCodeLabel.textContent = "Postal Code: " ;

    const postalCodeInput = document.createElement("input");
    postalCodeInput.type = "text";
    postalCodeInput.name = "postalCode";
    postalCodeInput.placeholder = "CH-5000";

//password components
 const container3 = document.createElement("fieldset");
    const passwordLabel = document.createElement("label");
    passwordLabel.textContent = "Password: " ;

    const passwordInput = document.createElement("input");
    passwordInput.type = "text";
    passwordInput.name = "password";
    passwordInput.placeholder = "30rdaEDS#$21"

//password comfirm components
 const container4 = document.createElement("fieldset");
    const passwordCLabel = document.createElement("label");
    passwordCLabel.textContent = "password Confirmation: " ;
     
    const passwordCInput = document.createElement("input");
    passwordCInput.type = "text";
    passwordCInput.name = "passwordC";
    passwordCInput.placeholder = "30rdaEDS#$21"
    

 const submitBtn = document.createElement("button");
 submitBtn.type = "submit";
 submitBtn.className= "submit-btn";
 submitBtn.textContent= "Finish";

  container.append(emailLabel,emailInput);
  container1.append(countryLabel,countryInput,countrySelect,countryOptions);
  container2.append(postalCodeLabel,postalCodeInput);
  container3.append(passwordLabel,passwordInput);
  container4.append(passwordCLabel,passwordCInput);
  form.append(container,container1,container2,container3,container4, submitBtn)

    formDiv.append(form);
}



export {
    createFormUI
}