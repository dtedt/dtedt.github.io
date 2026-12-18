// export let assets = [
//     {
//         joe: 1,
//         name: 'Kris',
//         occupation: asset,
//         employer: you,
//         temp_A: Jolly,
//         temp_B: Fat,
//         temp_C: Bearded,
//     },
//     {
//         joe: 2,
//         name: 'Rudolf',
//         occupation: asset,
//         employer: you,
//         temp_A: Jolly,
//         temp_B: Fat,
//         temp_C: Bearded,
//     },
//     {
//         joe: 3,
//         name: 'Frosty',
//         occupation: asset,
//         employer: you,
//         temp_A: Jolly,
//         temp_B: Fat,
//         temp_C: Bearded,
//     },
//     {
//         joe: 4,
//         name: 'Hermey',
//         occupation: asset,
//         employer: you,
//         temp_A: Jolly,
//         temp_B: Fat,
//         temp_C: Bearded,
//     },
// ]
// export let table = 

Occupations = [
    {
        job: 'Cop',
        employer: 'Local Police'
    },
    {
        job: 'Receptionist',
        employer: 'University'
    },
    {
        job: 'Hacker',
        employer: 'FBI'
    },
    {
        job: 'Dockworker',
        employer: 'Port'
    },
]

Temperaments = [
    {
        temp: 'Cocky',
        score: 0,
        group: 1,
        visible: false,
    },
    {
        temp: 'Cautious',
        score: 1,
        group: 1,
        visible: true,
    },
    {
        temp: 'Smooth',
        score: 2,
        group: 1,
        visible: true,
    },
    {
        temp: 'Clever',
        score: 0,
        group: 2,
        visible: true,
    },
    {
        temp: 'Ignorant',
        score: 1,
        group: 2,
        visible: true,
    },
    {
        temp: 'Shrewd',
        score: 2,
        group: 2,
        visible: false,
    },
    {
        temp: 'Tough',
        score: 0,
        group: 3,
        visible: true,
    },
    {
        temp: 'Frail',
        score: 1,
        group: 3,
        visible: true,
    },
    {
        temp: 'Tenacious',
        score: 2,
        group: 3,
        visible: true,
    },
    {
        temp: 'Charming',
        score: 0,
        group: 4,
        visible: false,
    },
    {
        temp: 'Repellent',
        score: 1,
        group: 4,
        visible: true,
    },
    {
        temp: 'Attractive',
        score: 2,
        group: 4,
        visible: false,
    },
]

const vis_temps = Temperaments.filter(temp => item.active === true);

const names = [ 'Tom Garrity', 'Gene Parmasean', 'River Cartwright', 'Tony Nakamoto', 'Gina Gershon', 'Dolly Parton']


//
//
// function generateTableHead(table, data) {
//     let thead = table.createTHead();
//     let row = thead.insertRow();
//     for (let key of data) {
//         let th = document.createElement("th");
//         let text = document.createTextNode(key);
//         th.appendChild(text);
//         row.appendChild(th);
//     }
// }
//
// let table = document.querySelector("table")
// let data = Object.keys(assets[1]);
//
// generateTableHead(table, data);