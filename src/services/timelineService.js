import { timelineSteps } from "./timelineData";

// export function renderTimeline(timeline){
//     const container = document.getElementById('timeline');

//     for (let i = 0; i<timelineSteps.length; i++) {
//         const step = timelineSteps[i];

//         //Création des éléments
//         const li = document.createElement('li');

//         const start = document.createElement('div');
//         start.className = `timeline-${step.side} mb-10`;

        
//         const year = document.createElement('time');
//         year.className = "font-mono italic";
//         year.textContent = step.year;

//         const title = document.createElement('div');
//         title.className = 'text-lg font-bold';
//         title.textContent = step.title;

//         const text = document.createElement('p');
//         text.textContent = step.text

//         const hr = document.createElement('hr');

//         start.appendChild(year);
//         start.appendChild(title);
//         start.appendChild(text);

//         li.appendChild(start);
//         li.appendChild(hr);

//         container.appendChild(li);
//     }
// }

export function renderTimeline() {
    timelineSteps.forEach((step) => {

        console.log(step.year);
        const main = document.getElementById('main');
        const container = document.createElement('div');

        let fix = '';
        if (step.side ==='start'){
            fix='end';
        }else{
            fix='start';
        }

        container.innerHTML = 
        `
            <ul class="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
        <li>
            <div class="timeline-middle">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="h-5 w-5"
            >
                <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clip-rule="evenodd"
                />
            </svg>
            </div>
            <div class="timeline-${step.side} mb-10 md:text-${fix}">
            <time class="font-mono italic">${step.year}</time>
            <div class="text-lg font-black">${step.title}</div>
            ${step.text}
            </div>
            <hr />
        </li> 
    </ul>
        `;

        main.append(container);
    })
}