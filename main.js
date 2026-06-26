const customName = document.getElementById('customname');
const randomize = document.querySelector('.randomize');
const story = document.querySelector('.story');
const storyBox = document.getElementById('storyBox');

// Base story template with placeholders
const storyText = "It was :insertTemp: outside, so :insertX: went for a walk. When they got to :insertY:, they stared in utter disbelief for a few moments, then :insertZ:. Bob saw the whole thing, but was not surprised — :insertX: weighs :insertWeight:, and it was a pretty typical Tuesday afternoon.";

// Array pools for random generation
const insertX = [
    'A hyperintelligent radioactive potato',
    'Grandma on a motorized skateboard',
    'An anxious ChatGPT instance',
    'A localized thunderstorm named Gary'
];

const insertY = [
    'the local soup kitchen kitchen-counter',
    'an existential crisis hot tub',
    'the secret underground bouncy castle',
    'the deep, pixelated voids of Minecraft'
];

const insertZ = [
    'spontaneously combusted into glitter',
    'started aggressive tap-dancing to jazz music',
    'turned into a stack of overdue library books',
    'argued with a pigeon about macroeconomic policies'
];

// Helper function to pull random item from an array
function randomValueFromArray(array) {
    const random = Math.floor(Math.random() * array.length);
    return array[random];
}

// Event Listener
randomize.addEventListener('click', result);

function result() {
    let newStory = storyText;

    // Pick random items
    const xItem = randomValueFromArray(insertX);
    const yItem = randomValueFromArray(insertY);
    const zItem = randomValueFromArray(insertZ);

    // Replace structured placeholders
    newStory = newStory.replaceAll(':insertX:', xItem);
    newStory = newStory.replaceAll(':insertY:', yItem);
    newStory = newStory.replaceAll(':insertZ:', zItem);

    // Dynamic Name Customization
    if (customName.value !== '') {
        const name = customName.value;
        newStory = newStory.replaceAll('Bob', name);
    }

    // Regional Metrics conversion (US vs UK)
    if (document.getElementById('uk').checked) {
        // Convert 94 F to Celsius -> roughly 34 C
        const temperature = Math.round((94 - 32) * 5 / 9) + '°C';
        // Convert 300 pounds to stone -> roughly 21 stone
        const weight = Math.round(300 / 14) + ' stone';
        
        newStory = newStory.replaceAll(':insertTemp:', temperature);
        newStory = newStory.replaceAll(':insertWeight:', weight);
    } else {
        // Default US values
        newStory = newStory.replaceAll(':insertTemp:', '94°F');
        newStory = newStory.replaceAll(':insertWeight:', '300 pounds');
    }

    // Reveal and set text
    story.textContent = newStory;
    storyBox.classList.remove('hidden');
}