const email = document.getElementById("email");
const submitBtn = document.getElementById("submit-btn");
const emailErrorMessage = document.getElementById("error-text");
const emailErrorIcon = document.getElementById("error-icon");

const root = document.documentElement;
const red300 = getComputedStyle(root).getPropertyValue('--Red300').trim();
const red500 = getComputedStyle(root).getPropertyValue('--Red500').trim();
const pink400 = getComputedStyle(root).getPropertyValue('--Pink400').trim();


submitBtn.addEventListener('click', (event)=>{
    event.preventDefault();
    submitBtn.style.background = `linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url(images/icon-arrow.svg) center no-repeat, linear-gradient(135deg, hsl(0, 80%, 86%), ${red300})`;

    validateEmail(email.value);
});


function validateEmail(emailValue){
    let expRegEmail = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;
    if(!expRegEmail.test(emailValue)){
        emailErrorMessage.textContent = "Please provide avalid email";
        emailErrorIcon.src = 'images/icon-error.svg'
        email.style.border = `2px solid ${red500}`;
        email.value = '';
        email.style.outline = 'none';
    }
    else{
        emailErrorMessage.textContent = "";
        emailErrorIcon.src = '';
        email.style.border = `1px solid ${pink400}`
        email.value = '';
    }
}

