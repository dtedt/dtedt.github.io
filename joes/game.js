const game = document.querySelector("#game");
const textElement = document.getElementById('text')
const optionButtonsElement = document.getElementById('option-buttons');
let current = 1
// document.addEventListener("DOMContentLoaded", render);
let state = {}


function startGame() {
  state = {}
  showTextNode(current)
}

function showTextNode(textNodeIndex) {
  const textNode = textNodes.find(textNode => textNode.id === textNodeIndex)
  textElement.innerText = textNode.text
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
  return true
}

const textNodes = [
  {
    id: 1,
    text: 'Joe, noun, Informal. a personification of a typical, often unprepossessing representative of an occupation, personality trait, state of being, etc., that is expressed, sometimes metonymically, as a mock surname. Example: Joe Lunchbucket working hard at some factory and paying his taxes year after year; political con artists relying on the gullibility of Joe Schmo.',
    options: [
      {
        text: 'OK'
      }
    ]
  },
  {
    id: 2,
    text: 'Joe, noun, British slang. An intelligence agent or asset conscripted by a spymaster. Example: My joes may be a bunch of fuck-ups, but theyre my fuck-ups.',
    options: [
      {
        text: 'Play The Game'
      }
    ]
  }
  ]


startGame()