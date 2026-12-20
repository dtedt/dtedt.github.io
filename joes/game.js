
// const game = document.querySelector("#game");
const textElement = document.getElementById('text')
const tableElement = document.getElementById('table');
const optionButtonsElement = document.getElementById('option-buttons');
let current = 1
// document.addEventListener("DOMContentLoaded", render);
let state = {}
let assets = [
  {
    name: 'Kris',
    occupation: 'asset',
    employer: 'you',
    temp_A: 'Jolly',
    temp_B: 'Fat',
    temp_C: 'Bearded',
  },
  {
    name: 'Rudolf',
    occupation: 'asset',
    employer: 'you',
    temp_A: 'Glowing',
    temp_B: 'Beloved',
    temp_C: 'Leader',
  },
  {
    name: 'Frosty',
    occupation: 'asset',
    employer: 'you',
    temp_A: 'Icy',
    temp_B: 'Round',
    temp_C: 'Cheerful',
  },
  {
    name: 'Hermey',
    occupation: 'asset',
    employer: 'you',
    temp_A: 'Depressed',
    temp_B: 'Big-eared',
    temp_C: 'Dentist',
  },
]
const Occupations = [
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
let remaining_occ = Occupations

const Temperaments = [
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


const vis_temps = Temperaments.filter(temp => temp.visible === true);
let remaining_vistemps = vis_temps

const names = [ 'Tom Garrity', 'Gene Parmasean', 'River Cartwright', 'Tony Nakamoto', 'Gina Gershon', 'Dolly Parton']
let remaining_names = names

function generateAssets() {
  // randomly select one key from Occupations
  // randomly select one visible key from Temperaments
  // randomly select two more keys from temperaments,
  // ensuring no repeats in group.
  // add up score points. lower score means higher trustworthiness.
  assets.forEach(element => {
    console.log("working")
    element.name = remaining_names[Math.floor(Math.random() * remaining_names.length)]
    remaining_names = remaining_names.filter(item => item !== element.name)
    let career = remaining_occ[Math.floor(Math.random() * Occupations.length)]
    element.occupation = career.job
    element.employer = career.employer
    remaining_occ = remaining_occ.filter(career)
    element.temp_A = remaining_vistemps[Math.floor(Math.random() * remaining_vistemps.length)]
    remaining_vistemps = remaining_vistemps.filter(item => item !== element.temp_A)
  })
}
console.log("started")
function startGame() {
  state = {}
  showTextNode(current)
  
}

function showTextNode(textNodeIndex) {
  const textNode = textNodes.find(textNode => textNode.id === textNodeIndex)
  textElement.innerText = textNode.text
  if (textNode.table) {
    // tableElement.innerText = textNode.table
    let table = document.querySelector("table")
    let data = Object.keys(assets[0]);
    generateAssets()
    generateTable(table, assets);
    generateTableHead(table, data)
  } else {
    tableElement.innerText = ""
  }
  
  while (optionButtonsElement.firstChild) {
    optionButtonsElement.removeChild(optionButtonsElement.firstChild)
  }
  textNode.options.forEach(option => {
    if (showOption(option)) {
      const button = document.createElement('button')
      button.innerText = option.text
      button.classList.add('btn')
      button.addEventListener('click', () => selectOption(option))
      optionButtonsElement.appendChild(button)
    }
  })
}

function showOption(option) {
  return option.requiredState == null || option.requiredState(state)
}

function selectOption(option) {
  const nextTextNodeId = option.nextText
  state = Object.assign(state,option.setState)
  showTextNode(nextTextNodeId)
}
function generateTable(table, data) {
    for (let element of data) {
        let row = table.insertRow();
        for (let key in element) {
          let cell = row.insertCell();
          let text = document.createTextNode(element[key]);
          cell.appendChild(text);
        }
    }
}
function generateTableHead(table, data) {
  let thead = table.createTHead();
  let row = thead.insertRow();
  for (let key of data) {
    let th = document.createElement("th");
    let text = document.createTextNode(key);
    th.appendChild(text);
    row.appendChild(th);
  }
}


//
// generateTableHead(table, data);

const textNodes = [
  {
    id: 1,
    table: true,
    text: 'Joe, noun, Informal. a personification of a typical, often unprepossessing representative of an occupation, personality trait, state of being, etc., that is expressed, sometimes metonymically, as a mock surname. Example: Joe Lunchbucket working hard at some factory and paying his taxes year after year; political con artists relying on the gullibility of Joe Schmo.',
    options: [
      {
        text: 'Read on',
        table: true,
        nextText: 2
      }
    ]
  },
  {
    id: 2,
    table: false,
    text: 'Joe, noun, British slang. An intelligence agent or asset conscripted by a spymaster. Example: My joes may be a bunch of fuck-ups, but theyre my fuck-ups.',
    options: [
      {
        text: 'Play The Game',
        nextText: 3
      }
    ]
  },
  {
    id: 3,
    table: false,
    text: 'You are a veteran agent of the British security services. You have one week to prevent a terrorist attack in London.',
    options: [
      {
        text: 'OK.',
        nextText: 4
      }
    ]
  },
  {
    id: 3,
    table: false,
    text: 'You are a veteran agent of the British security services. You have one week to prevent a terrorist attack in London.',
    options: [
      {
        text: 'OK.',
        nextText: 4
      }
    ]
  },
  {
    id: 4,
    table: false,
    text: 'Last night you lost contact with all six of your subordinates. They are missing in action and assumed dead.',
    options: [
      {
        text: 'Fuck.',
        nextText: 5
      }
    ]
  },
  {
    id: 5,
    table: false,
    text: 'Turn ordinary people into assets. Collect whatever intelligence you can. Ascertain the terrorists plot, discover how they intend to carry it out and mobilize your new team to stop them.',
    options: [
      {
        text: 'Lets do it.',
        nextText: 6000
      }
    ]
  },
  {
    id: 6000,
    table: false,
    text: 'You have dossiers on four vetted intelligence assets.',
    options: [
      {
        text: 'Take a look.',
        nextText: 6001
      },
      {
        text: 'What is an intelligence asset?',
        nextText: 9001
      }
    ]
  },
  {
    id: 6001,
    table: true,
    text: 'The following individuals have been vetted and are available to gather intelligence for you:',
    options: [
      {
        text: 'Tell me more about [asset 1].',
        nextText: 6100
      },
      {
        text: 'Tell me more about [asset 2].',
        nextText: 6200
      },
      {
        text: 'Tell me more about [asset 3].',
        nextText: 6300
      },
      {
        text: 'Tell me more about [asset 4].',
        nextText: 6400
      }
    ]
  },
  {
    id: 9001,
    table: false,
    text: 'You have two kinds of subordinates: agents and assets. Intelligence agents are professionally trained spies. Intelligence assets are ordinary people who may be capable of gathering important intelligence by virtue of their occupation. Select intelligence assets wisely by considering the kind of intelligence they are capable of providing as well as their trustworthiness. If you select an asset who cannot tell you anything useful, you have wasted time and money. If you select an asset who ends up betraying you, getting caught or otherwise fucking up, that could mean Game Over. Choose your assets wisely.',
    options: [
      {
        text: 'OK, I want to look at that dossier.',
        nextText: 6001
      },
      {
        text: 'How will I know who I can trust?',
        nextText: 9002
      }
    ]
  },
  {
    id: 9002,
    table: false,
    text: 'Assets have key attributes: Occupation and Employer. Think critically about what a person in that position might be able to learn about a terrorist plot in the city. Assets also have Temperaments. These are further attributes and quirks that will determine the outcome of their actions. Think of them as skills to be used in a skill check.',
    options: [
      {
        text: 'OK, I want to look at that dossier.',
        nextText: 6001
      },
      {
        text: 'You didnt answer my question...',
        nextText: 9003
      }
    ]
  },
  {
    id: 9003,
    table: false,
    text: 'Trust no one. Use everyone.',
    options: [
      {
        text: 'OK, geez, let me look at that dossier.',
        nextText: 6001
      },
    ]
  },
]


startGame()