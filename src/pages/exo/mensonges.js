const counter = document.getElementById('counter');
const incrementBtn = document.getElementById('increment-btn');
const img = document.getElementById('bonus-img');
const insultDiv = document.createElement('div');

img.after(insultDiv);
insultDiv.classList.add('text-xl')
insultDiv.style.display = 'none';

const insults = [
    "Sale menteur",
    "Looser",
    "On dirait Bayrou",
    "Pas ouf",
    "Encore 1?",
]

let count = parseInt(localStorage.getItem('mensongeCounter')) || 0;
counter.innerText = count;

if (count % 10 === 0 && count !==0) {
    img.classList.remove('hidden');
    insultDiv.textContent = insults[Math.floor(Math.random() *insults.length)];
    insultDiv.style.display = 'block';
}

incrementBtn.addEventListener('click', () =>{
    count ++;
    counter.innerText = count;

    localStorage.setItem('mensongeCounter', count);

    //Gestion de l'image
    if (count % 10 === 0){
        img.classList.remove('hidden');
        insultDiv.textContent = insults[Math.floor(Math.random() *insults.length)];
        insultDiv.style.display = 'block';
    }else {
        img.classList.add('hidden');
        insultDiv.style.display = 'none';
    }
});
