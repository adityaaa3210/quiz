const data = {

general: {
name: 'General Knowledge',
q: [
['Which is the largest planet in our solar system?', ['Earth','Jupiter','Mars','Venus'], 1, 'Jupiter is the largest planet.'],
['What is the capital of Japan?', ['Seoul','Beijing','Tokyo','Bangkok'], 2, 'Tokyo is the capital of Japan.'],
['How many continents are there?', ['5','6','7','8'], 2, 'There are seven continents.'],
['Which ocean is the largest?', ['Atlantic','Indian','Arctic','Pacific'], 3, 'The Pacific Ocean is the largest.'],
['What is the currency of the UK?', ['Euro','Pound sterling','Dollar','Yen'], 1, 'The UK uses pound sterling.']
]
},

tech: {
name: 'Technology',
q: [
['What does HTML stand for?', ['HyperText Markup Language','High Transfer Machine Link','Home Tool Markup Language','Hyperlink Text Mode Language'], 0, 'HTML means HyperText Markup Language.'],
['Which is a programming language?', ['HTTP','CSS','Python','JPEG'], 2, 'Python is a programming language.'],
['What does CPU stand for?', ['Central Processing Unit','Computer Power Utility','Core Program Unit','Central Print Unit'], 0, 'CPU means Central Processing Unit.'],
['Which technology styles a webpage?', ['HTML','CSS','SQL','DNS'], 1, 'CSS styles web pages.'],
['What does URL identify?', ['A web address','A battery','A file format only','A keyboard shortcut'], 0, 'URL means Uniform Resource Locator.']
]
},

science: {
name: 'Science',
q: [
['Which gas do plants absorb during photosynthesis?', ['Oxygen','Carbon dioxide','Nitrogen','Hydrogen'], 1, 'Plants absorb carbon dioxide.'],
['What is the chemical formula of water?', ['CO₂','O₂','H₂O','NaCl'], 2, 'Water is H₂O.'],
['Which force keeps us on the ground?', ['Magnetism','Friction','Gravity','Electricity'], 2, 'Gravity attracts objects toward Earth.'],
['What is the center of an atom called?', ['Nucleus','Electron','Orbit','Cell'], 0, 'The nucleus is at the center of an atom.'],
['Which organ pumps blood?', ['Lungs','Brain','Liver','Heart'], 3, 'The heart pumps blood around the body.']
]
}

};

let current = 'general';
let n = 0;
let points = 0;
let done = false;


function start(c) {

current = c;
n = 0;
points = 0;

document.getElementById('home').style.display = 'none';
document.getElementById('resultarea').style.display = 'none';
document.getElementById('quiz').style.display = 'block';

document.getElementById('catname').textContent = data[c].name;

draw();
scrollTo(0, 0);

}


function draw() {

done = false;

let q = data[current].q[n];

document.getElementById('qcount').textContent =
`Question ${n + 1} of 5`;

document.getElementById('pct').textContent =
Math.round((n + 1) / 5 * 100) + '%';

document.getElementById('fill').style.width =
n / 5 * 100 + '%';

document.getElementById('question').textContent = q[0];

document.getElementById('answers').innerHTML = '';

document.getElementById('feedback').className = 'feedback';

document.getElementById('feedback').textContent = '';

let nextbtn = document.getElementById('next');

nextbtn.disabled = true;

nextbtn.textContent =
n === 4 ? 'See results →' : 'Next question →';


q[1].forEach((a, i) => {

let b = document.createElement('button');

b.className = 'answer';

b.innerHTML =
`<span class="letter">${'ABCD'[i]}</span><span>${a}</span>`;

b.onclick = () => choose(i);

document.getElementById('answers').appendChild(b);

});

}


function choose(i) {

if (done) return;

done = true;

let q = data[current].q[n];

let bs = [...document.querySelectorAll('.answer')];

bs.forEach((b, j) => {

b.disabled = true;

if (j === q[2]) {
b.classList.add('correct');
}

if (j === i && i !== q[2]) {
b.classList.add('wrong');
}

});

let good = i === q[2];

if (good) points++;

let f = document.getElementById('feedback');

f.className = 'feedback ' + (good ? 'good' : 'bad');

f.textContent =
(good ? 'Correct! ' : 'Not quite. ') + q[3];

document.getElementById('next').disabled = false;

}


function next() {

if (!done) return;

if (n < 4) {

n++;
draw();

} else {

result();

}

}


function result() {

document.getElementById('quiz').style.display = 'none';

document.getElementById('resultarea').style.display = 'block';

let p = Math.round(points / 5 * 100);

document.getElementById('score').textContent = points + '/5';

document.getElementById('scorepct').textContent = p + '% correct';

document.getElementById('trophy').textContent =
p === 100 ? '🏆' : p >= 60 ? '🎉' : '💪';

document.getElementById('resulttitle').textContent =
p === 100 ? 'Perfect score!' :
p >= 60 ? 'Great work!' : 'Keep practising!';

document.getElementById('resulttext').textContent =
`You completed ${data[current].name}. You got ${points} out of 5 questions correct.`;

scrollTo(0, 0);

}


function home() {

document.getElementById('home').style.display = 'block';

document.getElementById('quiz').style.display = 'none';

document.getElementById('resultarea').style.display = 'none';

scrollTo(0, 0);

}
