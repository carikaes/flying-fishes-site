const facts = [
 {id:0,category:'THE NATURAL WORLD',icon:'✳',title:'Octopuses have three hearts.',text:'Two pump blood to the gills. The third keeps it flowing to the rest of the body. A lot of heart for one incredible creature.',url:'https://ocean.si.edu/ocean-life/invertebrates/octopus'},
 {id:1,category:'OUT OF THIS WORLD',icon:'☾',title:'A day on Venus outlasts its year.',text:'Venus takes about 243 Earth days to turn once on its axis, but only 225 to travel around the Sun. Talk about a long day.',url:'https://science.nasa.gov/venus/facts/'},
 {id:2,category:'BEAUTIFULLY UNEXPECTED',icon:'✺',title:'Bananas are berries. Strawberries aren’t.',text:'Botanically speaking, bananas meet the definition of a berry. Strawberries are aggregate accessory fruits. Fruit salad just got complicated.',url:'https://www.britannica.com/science/berry'},
 {id:3,category:'THE NATURAL WORLD',icon:'❋',title:'Sharks are older than trees.',text:'Sharks appeared more than 400 million years ago, before the first forests transformed the planet.',url:'https://www.nhm.ac.uk/discover/shark-evolution-a-450-million-year-timeline.html'},
 {id:4,category:'OUT OF THIS WORLD',icon:'✧',title:'Sunlight takes a little over eight minutes to reach you.',text:'Across roughly 150 million kilometres, light travels from the Sun to Earth in about 8 minutes and 20 seconds.',url:'https://science.nasa.gov/sun/facts/'},
 {id:5,category:'THE NATURAL WORLD',icon:'❈',title:'Wombats make cube-shaped poo.',text:'Different elastic properties in their intestines help form the distinctive cubes. Nature has a surprisingly geometric side.',url:'https://www.science.org/content/article/how-do-wombats-poop-cubes-scientists-get-bottom-mystery'},
 {id:6,category:'WORDS & WONDERS',icon:'✶',title:'The dot over an i has a name.',text:'That tiny dot above a lowercase i or j is called a tittle. A very small thing with a very good name.',url:'https://www.merriam-webster.com/dictionary/tittle'},
 {id:7,category:'THE NATURAL WORLD',icon:'✿',title:'Butterflies taste with their feet.',text:'Taste receptors on their legs help them recognise the right plants for laying eggs. Every landing is a little taste test.',url:'https://www.floridamuseum.ufl.edu/exhibits/butterfly-rainforest/'},
 {id:8,category:'OUT OF THIS WORLD',icon:'◉',title:'The Moon is slowly drifting away.',text:'Our lunar companion moves about 3.8 centimetres farther from Earth each year, measured with lasers bounced off lunar reflectors.',url:'https://science.nasa.gov/moon/facts/'}
];
const $=s=>document.querySelector(s);
function greetingForHour(hour) {
  if (hour >= 5 && hour < 12) return { label: 'YOUR MORNING RITUAL', greeting: 'Good morning.', ritual: 'Trivia &', accent: 'coffee?', line: 'Pour a cup. Put your knowledge to the test.' };
  if (hour >= 12 && hour < 17) return { label: 'A LITTLE AFTERNOON RESET', greeting: 'Good afternoon.', ritual: 'Time for', accent: 'trivia?', line: 'Take a little break. Give your curiosity a moment.' };
  if (hour >= 17 && hour < 22) return { label: 'YOUR EVENING WIND-DOWN', greeting: 'Good evening.', ritual: 'One more', accent: 'round?', line: 'Settle in. A proper pub-quiz challenge awaits.' };
  return { label: 'FOR THE NIGHT OWLS', greeting: 'Still up?', ritual: 'A little late-night', accent: 'trivia.', line: 'A quiet moment. Twenty questions to keep you company.' };
}
function updateGreeting() {
  const moment = greetingForHour(new Date().getHours());
  $('#ritual-label').textContent = moment.label;
  $('#daily-greeting').innerHTML = `${moment.greeting}<br>${moment.ritual} <em>${moment.accent}</em>`;
  $('#ritual-line').textContent = moment.line;
}
updateGreeting();
setInterval(updateGreeting, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateGreeting(); });
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function dateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
const today=dateKey();const day=Math.floor(Date.UTC(...today.split('-').map((n,i)=>i===1?Number(n)-1:Number(n)))/86400000);
let saved=read('ff-saved',[]).filter(id=>facts.some(f=>f.id===id));let history=read('ff-history',{});let batch=0;let index=0,score=0,answered=false;
const daily=buildDailyTrivia(day);
$('#date').textContent=new Date().toLocaleDateString('en-AU',{day:'numeric',month:'long'}).toUpperCase();
function updateStreak(){let count=0;let d=new Date();if(!history[dateKey(d)])d.setDate(d.getDate()-1);while(history[dateKey(d)]){count++;d.setDate(d.getDate()-1)}$('#streak').textContent=count}
function card(f){return `<article class="fact"><div class="fact-top"><span class="category">${f.category}</span><button class="bookmark ${saved.includes(f.id)?'saved':''}" data-save="${f.id}" aria-label="${saved.includes(f.id)?'Remove from':'Add to'} collection" aria-pressed="${saved.includes(f.id)}">${saved.includes(f.id)?'▣':'♧'}</button></div><div class="fact-icon" aria-hidden="true">${f.icon}</div><h3>${f.title}</h3><p>${f.text}</p><a href="${f.url}" target="_blank" rel="noopener noreferrer">Explore the source</a></article>`}
function render(){ $('#facts').innerHTML=Array.from({length:3},(_,i)=>facts[(batch*3+i)%facts.length]).map(card).join('');$('#collection').innerHTML=facts.filter(f=>saved.includes(f.id)).map(card).join('');$('#saved-count').textContent=saved.length;$('#empty').hidden=saved.length>0;updateStreak();if(history[today]?.mode==='reveal')$('#start').innerHTML=`Today’s result: ${history[today].score}/${history[today].total??5} <span>✦</span>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;const id=Number(b.dataset.save);saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];write('ff-saved',saved);render()});
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-view]').forEach(n=>n.classList.toggle('active',n===b));['today','collection','learn'].forEach(view=>$('#'+view+'-view').hidden=b.dataset.view!==view)}));
$('#shuffle').onclick=()=>{batch=(batch+1)%3;render()};
function result() {
  const record=history[today],s=record?.score??score,total=record?.total??daily.length,ratio=s/total;
  $('#quiz-content').innerHTML=`<div class="result-icon">✧</div><p class="question-meta">YOUR DAILY ROUND · SELF-SCORED</p><div class="result-score">${s}<span class="score-total"> / ${total}</span></div><h2>${ratio===1?'A perfect round.':ratio>=.75?'A very good round.':ratio>=.5?'A few new things to know.':'Curiosity is the best part.'}</h2><p class="explanation">You marked ${s} of ${total} answers as correct. Come back tomorrow for a fresh mix of familiar favourites and a few surprises.</p><button class="primary" id="finish">Keep exploring <span>✦</span></button>`;
  $('#finish').onclick=()=>$('#quiz').close();
}
function advanceQuestion() {
  index++;
  if(index<daily.length) showQuestion();
  else { history[today]={score,total:daily.length,mode:'reveal'};write('ff-history',history);render();result(); }
}
function showQuestion() {
  answered=false;const q=daily[index];
  $('#quiz-content').innerHTML=`<div class="progress" aria-label="Question ${index+1} of ${daily.length}">${daily.map((_,i)=>`<span class="${i<=index?'done':''}"></span>`).join('')}</div><div class="quiz-round-label"><span>${q[4]}</span><span>${q[6]==='Challenge'?'A little challenge':'Pub classic'}</span></div><p class="question-meta">QUESTION ${index+1} OF ${daily.length}</p><h2 id="recall-question">${q[0]}</h2><p class="recall-prompt">Take a moment. Say it out loud, or keep it in mind.</p><button class="primary reveal-button" id="reveal-answer" aria-expanded="false" aria-controls="feedback">Reveal answer <span>✧</span></button><div id="feedback" aria-live="polite"></div>`;
  $('#reveal-answer').onclick=()=>{
    if(answered)return;answered=true;
    $('#reveal-answer').setAttribute('aria-expanded','true');$('#reveal-answer').hidden=true;
    $('#feedback').innerHTML=`<div class="answer-reveal"><p class="small-label">THE ANSWER</p><h3>${q[1][q[2]]}</h3><p class="explanation">${q[3]}</p>${q[5]?`<a class="answer-source" href="${q[5]}" target="_blank" rel="noopener noreferrer">Read the source</a>`:''}</div><p class="self-score-label">Did you get it? Keep your own score.</p><div class="self-score-actions"><button class="primary" id="got-it">I got it <span>✓</span></button><button class="secondary-button" id="missed-it">Not this time</button></div>`;
    let rated=false;
    function rate(correct){if(rated)return;rated=true;if(correct)score++;advanceQuestion();}
    $('#got-it').onclick=()=>rate(true);$('#missed-it').onclick=()=>rate(false);
  };
}
$('#start').onclick=()=>{if(history[today]?.mode==='reveal')result();else{index=0;score=0;showQuestion()}$('#quiz').showModal()};$('#close').onclick=()=>$('#quiz').close();$('#quiz').addEventListener('click',e=>{if(e.target===$('#quiz')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});render();
