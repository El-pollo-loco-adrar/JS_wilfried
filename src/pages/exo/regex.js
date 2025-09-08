const mail = document. getElementById('email');
const passWord = document.getElementById('password')
const messageMail = document.getElementById('emailMessage');
const messagePassword = document.getElementById('passwordMessage');

const regexMail = /^[a-z0-9._-]+@[a-z0-9._-]+\.[a-z]{2,6}$/; 
const charDecimal = /\d/;
const charSpecial = /[$&@!]/;

mail.addEventListener('keyup', () =>{
    if (regexMail.test(email.value.trim())) {
        messageMail.className = "text-green-600 text-sm mt-1";
        messageMail.textContent = "Email valide";
    }else{
        messageMail.className = "text-red-600 text-xl mt-1";
        messageMail.textContent = "Le mail n'est pas valide FDP !"
    }
})

passWord.addEventListener('keyup', () =>{
    if(charDecimal.test && charSpecial.test(passWord.value.trim())){
        messagePassword.className = "text-green-600 text-sm mt-1";
        messagePassword.textContent = "Mot de passe valide ✅";
    }else{
        messagePassword.className = "text-red-800 text-xl mt-1";
        messagePassword.textContent = "Mot de passe invalide ta race❌";
    }
})