import React, { useState, useRef } from 'react';
import './App.css';

const games = {
  alphabet: [
    { emoji: '🍎', q: 'Which letter does Apple start with?', a: ['A', 'B', 'C', 'D'], correct: 'A' },
    { emoji: '🐱', q: 'Which letter does Cat start with?', a: ['D', 'C', 'F', 'G'], correct: 'C' },
    { emoji: '🐶', q: 'Which letter does Dog start with?', a: ['A', 'D', 'B', 'E'], correct: 'D' }
  ],
  numbers: [
    { emoji: '🍎🍎', q: 'How many apples do you see?', a: ['1', '2', '3', '4'], correct: '2' },
    { emoji: '⭐ ⭐ ⭐', q: 'How many stars are there?', a: ['2', '3', '4', '5'], correct: '3' },
    { emoji: '🐟🐟🐟🐟', q: 'How many fish are there?', a: ['1', '3', '4', '5'], correct: '4' }
  ],
  colours: [
    { emoji: '🔴', q: 'What colour is this?', a: ['Blue', 'Red', 'Green', 'Yellow'], correct: 'Red' },
    { emoji: '🟡', q: 'What colour is this?', a: ['Pink', 'Blue', 'Yellow', 'Purple'], correct: 'Yellow' },
    { emoji: '🟢', q: 'What colour is this?', a: ['Green', 'Red', 'Orange', 'Black'], correct: 'Green' }
  ],
  shapes: [
    { emoji: '🔴', q: 'Which shape is this?', a: ['Square', 'Circle', 'Triangle', 'Star'], correct: 'Circle' },
    { emoji: '🔺', q: 'Which shape is this?', a: ['Circle', 'Square', 'Triangle', 'Oval'], correct: 'Triangle' },
    { emoji: '🟦', q: 'Which shape is this?', a: ['Circle', 'Star', 'Square', 'Triangle'], correct: 'Square' }
  ],
  animals: [
    { emoji: '🐵', q: 'Which animal is this?', a: ['Lion', 'Monkey', 'Dog', 'Cat'], correct: 'Monkey' },
    { emoji: '🦁', q: 'Which animal is this?', a: ['Tiger', 'Elephant', 'Lion', 'Bear'], correct: 'Lion' }
  ],
  stars: [
    { emoji: '⭐ ⭐', q: 'Count the stars!', a: ['1', '2', '3', '4'], correct: '2' },
    { emoji: '⭐ ⭐ ⭐ ⭐ ⭐', q: 'How many stars?', a: ['3', '4', '5', '6'], correct: '5' }
  ]
};

const cardsData = [
  {
    category: 'alphabet',
    artClass: 'art1',
    emoji: '🍎',
    title: 'ABC Adventure',
    description: 'Discover letters and learn their sounds.',
    game: 'alphabet'
  },
  {
    category: 'numbers',
    artClass: 'art2',
    emoji: '🐠',
    title: 'Number Fun',
    description: 'Count objects and explore numbers.',
    game: 'numbers'
  },
  {
    category: 'colours',
    artClass: 'art3',
    emoji: '🖍️',
    title: 'Colour Magic',
    description: 'Discover the wonderful world of colours.',
    game: 'colours'
  },
  {
    category: 'shapes',
    artClass: 'art4',
    emoji: '🔷',
    title: 'Shape Safari',
    description: 'Meet circles, squares and triangles.',
    game: 'shapes'
  },
  {
    category: 'alphabet',
    artClass: 'art5',
    emoji: '🐵',
    title: 'Animal Friends',
    description: 'Meet cute animals and their names.',
    game: 'animals'
  },
  {
    category: 'numbers',
    artClass: 'art6',
    emoji: '🌟',
    title: 'Counting Stars',
    description: 'Practice counting with little stars.',
    game: 'stars'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [currentGame, setCurrentGame] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackColor, setFeedbackColor] = useState('');
  const [gameFinished, setGameFinished] = useState(false);

  const activitiesRef = useRef(null);

  function say(text) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const message = new SpeechSynthesisUtterance(text);
      message.rate = 0.85;
      window.speechSynthesis.speak(message);
    } else {
      alert(text);
    }
  }

  function startGame(type) {
    setCurrentGame(type);
    setQuestionIndex(0);
    setAnswered(false);
    setFeedbackText('');
    setFeedbackColor('');
    setGameFinished(false);
    setModalOpen(true);
  }

  function checkAnswer(value) {
    if (answered) return;
    setAnswered(true);

    const data = games[currentGame][questionIndex];

    if (value === data.correct) {
      setFeedbackText('🎉 Hooray! You got it right!');
      setFeedbackColor('#269d62');
      say('Wonderful! You got it right!');
    } else {
      setFeedbackText('😊 Good try! The answer is ' + data.correct + '.');
      setFeedbackColor('#e17a53');
      say('Good try! The correct answer is ' + data.correct);
    }
  }

  function nextQuestion() {
    const nextIdx = questionIndex + 1;

    if (nextIdx >= games[currentGame].length) {
      setGameFinished(true);
      setFeedbackText('Keep learning and shining!');
      setFeedbackColor('');
      return;
    }

    setQuestionIndex(nextIdx);
    setAnswered(false);
    setFeedbackText('');
    setFeedbackColor('');
  }

  function closeGame() {
    setModalOpen(false);
  }

  function filterCards(category) {
    setSelectedCategory(category);
    setActiveFilter(category);
    setSearchQuery('');
    if (activitiesRef.current) {
      activitiesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleSearch(e) {
    setSearchQuery(e.target.value);
    setActiveFilter('');
  }

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  const visibleCards = cardsData.filter((card) => {
    if (activeFilter === '') {
      const cardText = `${card.title} ${card.description} Play Now →`.toLowerCase();
      return cardText.includes(searchQuery.toLowerCase());
    }
    return selectedCategory === 'all' || card.category === selectedCategory;
  });

  const currentQuestionData =
    currentGame && games[currentGame] ? games[currentGame][questionIndex] : null;

  return (
    <>
      <nav>
        <div className="logo">🧸 Brainly<span>X</span></div>
        <div className={`navlinks${menuOpen ? ' open' : ''}`} id="navlinks">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#categories" onClick={closeMenu}>Categories</a>
          <a href="#activities" onClick={closeMenu}>Play &amp; Learn</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#activities" className="btn" onClick={closeMenu}>Start Learning ✨</a>
        </div>
        <button className="menu-btn" onClick={toggleMenu}>☰</button>
      </nav>

      <header className="hero" id="home">
        <div className="floating f1">⭐</div>
        <div className="floating f2">🌈</div>

        <div className="hero-content">
          <span className="tag">🌟 Welcome, Little Explorer!</span>
          <h1>Big Dreams Begin With <span>Little Steps!</span></h1>
          <p>
            Welcome to BrainlyX! A magical place where little minds
            discover, play, create and learn something new every day.
          </p>
          <div className="hero-buttons">
            <a href="#activities" className="btn btn-yellow">🎮 Let&apos;s Play!</a>
            <button
              className="btn btn-white"
              onClick={() => say('Welcome to BrainlyX! Let us learn and have fun together!')}
            >
              🔊 Say Hello
            </button>
          </div>
        </div>

        <div className="hero-image">🦁</div>
      </header>

      <section id="categories">
        <div className="section-head">
          <h2>🎨 What Shall We Learn Today?</h2>
          <p>Pick your favourite learning adventure!</p>
        </div>

        <div className="categories">
          <div className="category cat1" onClick={() => filterCards('alphabet')}>
            <div className="emoji">🔤</div>
            <h3>Alphabets</h3>
          </div>
          <div className="category cat2" onClick={() => filterCards('numbers')}>
            <div className="emoji">🔢</div>
            <h3>Numbers</h3>
          </div>
          <div className="category cat3" onClick={() => filterCards('colours')}>
            <div className="emoji">🎨</div>
            <h3>Colours</h3>
          </div>
          <div className="category cat4" onClick={() => filterCards('shapes')}>
            <div className="emoji">🔺</div>
            <h3>Shapes</h3>
          </div>
        </div>
      </section>

      <section className="activities" id="activities" ref={activitiesRef}>
        <div className="section-head">
          <h2>🧩 Let&apos;s Play &amp; Learn!</h2>
          <p>Learning is more fun when we play together.</p>
        </div>

        <input
          id="search"
          className="searchbox"
          placeholder="🔍 Search your favourite activity..."
          value={searchQuery}
          onChange={handleSearch}
        />

        <div className="filter-row">
          <button
            className={`filter${activeFilter === 'all' ? ' active' : ''}`}
            onClick={() => filterCards('all')}
          >
            All
          </button>
          <button
            className={`filter${activeFilter === 'alphabet' ? ' active' : ''}`}
            onClick={() => filterCards('alphabet')}
          >
            🔤 ABC
          </button>
          <button
            className={`filter${activeFilter === 'numbers' ? ' active' : ''}`}
            onClick={() => filterCards('numbers')}
          >
            🔢 Numbers
          </button>
          <button
            className={`filter${activeFilter === 'colours' ? ' active' : ''}`}
            onClick={() => filterCards('colours')}
          >
            🎨 Colours
          </button>
          <button
            className={`filter${activeFilter === 'shapes' ? ' active' : ''}`}
            onClick={() => filterCards('shapes')}
          >
            🔺 Shapes
          </button>
        </div>

        <div className="cards">
          {visibleCards.map((card) => (
            <div className="card" data-category={card.category} key={card.title}>
              <div className={`card-art ${card.artClass}`}>{card.emoji}</div>
              <div className="card-body">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <button className="card-button" onClick={() => startGame(card.game)}>
                  Play Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about">
        <div className="section-head">
          <h2>💖 Learning Made Magical</h2>
          <p>A happy learning environment for every little explorer.</p>
        </div>

        <div className="stats">
          <div className="stat">
            <h2>🎮</h2>
            <h3>Learn Through Play</h3>
            <p>Fun activities and mini-games.</p>
          </div>
          <div className="stat">
            <h2>🌈</h2>
            <h3>Explore Creatively</h3>
            <p>Discover new ideas every day.</p>
          </div>
          <div className="stat">
            <h2>🏆</h2>
            <h3>Grow With Confidence</h3>
            <p>Celebrate every little achievement.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="fun-banner">
          <h2>🌟 Ready for an Adventure?</h2>
          <p>Come on! Let&apos;s make today a fun learning day!</p>
          <a href="#activities" className="btn">Start My Adventure 🚀</a>
        </div>
      </section>

      <footer>
        <h2>🧸 BrainlyX</h2>
        <p>Little Learners, Big Dreams!</p>
        <p>© 2026 BrainlyX. Made with 💖 for little minds.</p>
      </footer>

      {/* Interactive game modal */}
      <div
        className={`modal${modalOpen ? ' show' : ''}`}
        id="modal"
        onClick={(e) => {
          if (e.target.id === 'modal') closeGame();
        }}
      >
        <div className="game">
          <button className="close" onClick={closeGame}>×</button>
          <div style={{ fontSize: '35px' }}>🌈✨</div>
          <h2 id="game-title">
            {gameFinished
              ? 'You Did It! 🏆'
              : currentQuestionData
                ? 'Little Challenge! 🌟'
                : "Let's Play!"}
          </h2>
          <div className="game-emoji" id="game-emoji">
            {gameFinished
              ? '🎉🌈'
              : currentQuestionData
                ? currentQuestionData.emoji
                : '🎮'}
          </div>
          <h3 id="question">
            {gameFinished
              ? 'You are a little superstar!'
              : currentQuestionData
                ? currentQuestionData.q
                : 'Choose your answer!'}
          </h3>
          <div className="answers" id="answers">
            {!gameFinished &&
              currentQuestionData &&
              currentQuestionData.a.map((option) => {
                const isCorrectHighlight =
                  answered && option === currentQuestionData.correct;
                return (
                  <button
                    key={option}
                    className="answer"
                    disabled={answered}
                    style={
                      isCorrectHighlight
                        ? { background: '#c9f4d6', color: '#237d4c' }
                        : undefined
                    }
                    onClick={() => checkAnswer(option)}
                  >
                    {option}
                  </button>
                );
              })}
          </div>
          <div
            className="feedback"
            id="feedback"
            style={feedbackColor ? { color: feedbackColor } : undefined}
          >
            {feedbackText}
          </div>
          <button
            className={`btn next${!answered || gameFinished ? ' hidden' : ''}`}
            id="next"
            onClick={nextQuestion}
          >
            {currentGame && questionIndex === games[currentGame].length - 1
              ? 'Finish Game 🏆'
              : 'Next Question →'}
          </button>
        </div>
      </div>
    </>
  );
}

export default App;