const titre = document.getElementById('mon_titre');

let isChanged = false;

titre.addEventListener('click', () => {
    if (isChanged){
        titre.innerText = "D.O.M Events";
    } else{
        titre.innerText = "--😍--";
    }
    isChanged = !isChanged;
});
// titre.addEventListener('click', () =>{
//     titre.innerText = "--😍--";
// });
// let selectTitle = false;

// if (selectTitle){
//     titre.innerText = "--😍--"
// }else{
//     titre.innerText = 'D.O.M Events'
// };

//Event clavier
const inputTextElement = document.getElementById('input-text');
inputTextElement.addEventListener('keyup', (e) => {
    //console.log(e);
    console.log('Event du clavier keyup', e.key);
});

//Event au clavier qui envoie ce qui est écrit dans une div
const textArea = document.getElementById('text-area');
const button = document.getElementById('submit-btn');
const render = document.getElementById('renderKey');

render.style.color = 'red';

textArea.addEventListener('keyup', (eventDuClavier) =>{
    console.log(eventDuClavier.key);
    render.textContent += eventDuClavier.key;
})

textArea.addEventListener('input', () =>{
    if(textArea.value.length >= 5){
        button.disabled = true;
    }else {
        button.disabled = false;
    }
});

//Local storage
const monTxt = document.getElementById('text-area-storage');
const renderStorage = document.getElementById('renderKey-storage');

// function randomColor(){
//     return '#' + Math.floor(Math.random()*16777215).toString(16);
// }
// function renderColoredText (text){
//     return text
//         .split('')
//         .map(letter =>`<span style="color:${randomColor()}">${letter}</span>`)
//         .join('');
// }

monTxt.value = localStorage.getItem('monSuperTexte') || '';

if(monTxt.value){
    renderStorage.innerText = localStorage.getItem('monSuperTexte');
}

monTxt.addEventListener('keyup', () =>{
    localStorage.setItem('monSuperTexte', monTxt.value);
    renderStorage.innerText = monTxt.value;
    //renderStorage.style.color = randomColor();
});




