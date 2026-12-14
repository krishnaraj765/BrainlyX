let currentGame = '';
let questionIndex = 0;
let correctAnswer = '';
let answered = false;

const games = {
  alphabet: [
    {emoji:'🍎',q:'Which letter does Apple start with?',a:['A','B','C','D'],correct:'A'},
    {emoji:'🐱',q:'Which letter does Cat start with?',a:['D','C','F','G'],correct:'C'},
    {emoji:'🐶',q:'Which letter does Dog start with?',a:['A','D','B','E'],correct:'D'}
  ],
  numbers: [
    {emoji:'🍎🍎',q:'How many apples do you see?',a:['1','2','3','4'],correct:'2'},
    {emoji:'⭐ ⭐ ⭐',q:'How many stars are there?',a:['2','3','4','5'],correct:'3'},
    {emoji:'🐟🐟🐟🐟',q:'How many fish are there?',a:['1','3','4','5'],correct:'4'}
  ],
  colours: [
    {emoji:'🔴',q:'What colour is this?',a:['Blue','Red','Green','Yellow'],correct:'Red'},
    {emoji:'🟡',q:'What colour is this?',a:['Pink','Blue','Yellow','Purple'],correct:'Yellow'},
    {emoji:'🟢',q:'What colour is this?',a:['Green','Red','Orange','Black'],correct:'Green'}
  ],
  shapes: [
    {emoji:'🔴',q:'Which shape is this?',a:['Square','Circle','Triangle','Star'],correct:'Circle'},
    {emoji:'🔺',q:'Which shape is this?',a:['Circle','Square','Triangle','Oval'],correct:'Triangle'},
    {emoji:'🟦',q:'Which shape is this?',a:['Circle','Star','Square','Triangle'],correct:'Square'}
  ],
  animals: [
    {emoji:'🐵',q:'Which animal is this?',a:['Lion','Monkey','Dog','Cat'],correct:'Monkey'},
    {emoji:'🦁',q:'Which animal is this?',a:['Tiger','Elephant','Lion','Bear'],correct:'Lion'}
  ],
  stars: [
    {emoji:'⭐ ⭐',q:'Count the stars!',a:['1','2','3','4'],correct:'2'},
    {emoji:'⭐ ⭐ ⭐ ⭐ ⭐',q:'How many stars?',a:['3','4','5','6'],correct:'5'}
  ]
};

function startGame(type){
  currentGame=type;
  questionIndex=0;
  document.getElementById('modal').classList.add('show');
  showQuestion();
}

function showQuestion(){
  let data=games[currentGame][questionIndex];
  answered=false;
  document.getElementById('game-title').textContent='Little Challenge! 🌟';
  document.getElementById('game-emoji').textContent=data.emoji;
  document.getElementById('question').textContent=data.q;
  document.getElementById('feedback').textContent='';
  document.getElementById('next').classList.add('hidden');

  let answers=document.getElementById('answers');
  answers.innerHTML='';

  data.a.forEach(option=>{
    let button=document.createElement('button');
    button.className='answer';
    button.textContent=option;
    button.onclick=()=>checkAnswer(option);
    answers.appendChild(button);
  });
}

function checkAnswer(value){
  if(answered)return;
  answered=true;

  let data=games[currentGame][questionIndex];
  let feedback=document.getElementById('feedback');

  if(value===data.correct){
    feedback.textContent='🎉 Hooray! You got it right!';
    feedback.style.color='#269d62';
    say('Wonderful! You got it right!');
  }else{
    feedback.textContent='😊 Good try! The answer is '+data.correct+'.';
    feedback.style.color='#e17a53';
    say('Good try! The correct answer is '+data.correct);
  }

  document.querySelectorAll('.answer').forEach(btn=>{
    btn.disabled=true;
    if(btn.textContent===data.correct){
      btn.style.background='#c9f4d6';
      btn.style.color='#237d4c';
    }
  });

  document.getElementById('next').classList.remove('hidden');
  document.getElementById('next').textContent=
    questionIndex===games[currentGame].length-1?'Finish Game 🏆':'Next Question →';
}

function nextQuestion(){
  questionIndex++;

  if(questionIndex>=games[currentGame].length){
    document.getElementById('game-title').textContent='You Did It! 🏆';
    document.getElementById('game-emoji').textContent='🎉🌈';
    document.getElementById('question').textContent='You are a little superstar!';
    document.getElementById('answers').innerHTML='';
    document.getElementById('feedback').textContent='Keep learning and shining!';
    document.getElementById('next').classList.add('hidden');
    return;
  }
  showQuestion();
}

function closeGame(){
  document.getElementById('modal').classList.remove('show');
}

function say(text){
  if('speechSynthesis' in window){
    speechSynthesis.cancel();
    let message=new SpeechSynthesisUtterance(text);
    message.rate=0.85;
    speechSynthesis.speak(message);
  }else{
    alert(text);
  }
}

function filterCards(category,button){
  document.querySelectorAll('.card').forEach(card=>{
    card.style.display=
      category==='all'||card.dataset.category===category?'':'none';
  });

  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
  if(button)button.classList.add('active');
  else document.querySelectorAll('.filter')[0].classList.add('active');

  document.getElementById('search').value='';
  document.getElementById('activities').scrollIntoView({behavior:'smooth'});
}

function searchCards(){
  let value=document.getElementById('search').value.toLowerCase();

  document.querySelectorAll('.card').forEach(card=>{
    card.style.display=card.innerText.toLowerCase().includes(value)?'':'none';
  });

  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
}

function toggleMenu(){
  document.getElementById('navlinks').classList.toggle('open');
}

document.querySelectorAll('.navlinks a').forEach(link=>{
  link.addEventListener('click',()=>{
    document.getElementById('navlinks').classList.remove('open');
  });
});

document.getElementById('modal').addEventListener('click',e=>{
  if(e.target.id==='modal')closeGame();
});