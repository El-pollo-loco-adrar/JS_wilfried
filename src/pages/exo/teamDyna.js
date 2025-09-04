console.log("test");
const teamData = [
    {
        "nom": "La machine à moula",
        "email": "lamoula@moula.com",
        "age":"comme ta soeur",
        "photo":"/public/images/polpot.jpg"
    },
    {
        "nom": "Sarko",
        "email": "quelle.indignite@france.com",
        "age":"comme ma rolex",
        "photo":"/public/images/sarko.jpeg"
    },
];

const main = document.getElementById('main');

for (let i =0; i<teamData.length; i++){
    //console.log(teamData[i]);
    
    const convertTeamDataKeys = Object.keys(teamData[i])
    const convertTeamDataValues = Object.values(teamData[i]);
    //console.log(convertTeamData);
    const div = document.createElement('div');
    const h1 = document.createElement('h1');
    const mail = document.createElement('p');
    const age = document.createElement('p');
    const img = document.createElement('img');

    console.log(convertTeamDataKeys[3]);

    div.style.padding='20px';
    
    img.style.width ='200px';
    img.style.height='200px';
    img.style.margin='40px auto';

    h1.textContent = `${convertTeamDataValues[0]}`;
    h1.className = "text-3xl font-extrabold text-blue-600 mb-2";

    mail.textContent = `${convertTeamDataKeys[1]} : ${convertTeamDataValues[1]}`;
    mail.className = "font-bold text-red-500";
    age.textContent = `${convertTeamDataKeys[2]} : ${convertTeamDataValues[2]}`;
    age.className = "font-bold text-green-700";
    img.src = `${convertTeamDataValues[3]}`;

    div.className='bg-yellow-300 m-4 border-2 rounded-xl ';
    
    main.appendChild(div);
    div.appendChild(h1);
    div.appendChild(mail);
    div.appendChild(age);
    div.appendChild(img);
}