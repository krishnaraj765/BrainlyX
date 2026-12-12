import React, { useState, useRef } from 'react';
import './style.css';
import AuthPage from './AuthPage';

const GAMES_DATA = {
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

const ACTIVITY_CARDS = [
  {
    id: 'abc',
    category: 'alphabet',
    artClass: 'art1',
    emoji: '🍎',
    title: 'ABC Adventure',
    description: 'Discover letters and learn their sounds.',
    gameType: 'alphabet'
  },
  {
    id: 'numbers',
    category: 'numbers',
    artClass: 'art2',
    emoji: '🐠',
    title: 'Number Fun',
    description: 'Count objects and explore numbers.',
    gameType: 'numbers'
  },
  {
    id: 'colours',
    category: 'colours',
    artClass: 'art3',
    emoji: '🖍️',
    title: 'Colour Magic',
    description: 'Discover the wonderful world of colours.',
    gameType: 'colours'
  },
  {
    id: 'shapes',
    category: 'shapes',
    artClass: 'art4',
    emoji: '🔷',
    title: 'Shape Safari',
    description: 'Meet circles, squares and triangles.',
    gameType: 'shapes'
  },
  {
    id: 'animals',
    category: 'alphabet',
    artClass: 'art5',
    emoji: '🐵',
    title: 'Animal Friends',
    description: 'Meet cute animals and their names.',
    gameType: 'animals'
  },
  {
    id: 'stars',
    category: 'numbers',
    artClass: 'art6',
    emoji: '🌟',
    title: 'Counting Stars',
    description: 'Practice counting with little stars.',
    gameType: 'stars'
  }
];

export default function App() {
  // Authentication State (Blocks app until logged in)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('brainlyx_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Navigation & Filtering State
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal & Game State
  const [modalOpen, setModalOpen] = useState(false);
  const [currentGame, setCurrentGame] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [feedback, setFeedback] = useState({ text: '', color: '' });
  const [isFinished, setIsFinished] = useState(false);

  const activitiesRef = useRef(null);

  const handleAuthSuccess = (userData) => {
    localStorage.setItem('brainlyx_current_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('brainlyx_current_user');
    localStorage.removeItem('brainlyx_token');
    setUser(null);
    setMenuOpen(false);
  };

  // Block access until logged in
  if (!user) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  // Speech Synthesis Helper
  const say = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const message = new SpeechSynthesisUtterance(text);
      message.rate = 0.85;
      window.speechSynthesis.speak(message);
    } else {
      alert(text);
    }
  };

  // Filter & Search Handlers
  const handleFilterCards = (category) => {
    setActiveCategory(category);
    setSearchQuery('');
    activitiesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setActiveCategory('');
  };

  const filteredCards = ACTIVITY_CARDS.filter((card) => {
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const searchableText = `${card.emoji} ${card.title} ${card.description} Play Now →`.toLowerCase();
      return searchableText.includes(q);
    }
    return activeCategory === 'all' || card.category === activeCategory;
  });

  // Game Handlers
  const startGame = (type) => {
    setCurrentGame(type);
    setQuestionIndex(0);
    setAnswered(false);
    setIsFinished(false);
    setFeedback({ text: '', color: '' });
    setModalOpen(true);
  };

  const checkAnswer = (value) => {
    if (answered) return;
    setAnswered(true);

    const currentQuestion = GAMES_DATA[currentGame][questionIndex];
    if (value === currentQuestion.correct) {
      setFeedback({ text: '🎉 Hooray! You got it right!', color: '#269d62' });
      say(`Wonderful ${user.childName}! You got it right!`);
    } else {
      setFeedback({
        text: `😊 Good try! The answer is ${currentQuestion.correct}.`,
        color: '#e17a53'
      });
      say(`Good try! The correct answer is ${currentQuestion.correct}`);
    }
  };

  const nextQuestion = () => {
    const nextIdx = questionIndex + 1;
    if (nextIdx >= GAMES_DATA[currentGame].length) {
      setIsFinished(true);
      setFeedback({ text: 'Keep learning and shining!', color: '' });
      return;
    }
    setQuestionIndex(nextIdx);
    setAnswered(false);
    setFeedback({ text: '', color: '' });
  };

  const closeGame = () => {
    setModalOpen(false);
  };

  const currentQuestionData =
    currentGame && !isFinished ? GAMES_DATA[currentGame][questionIndex] : null;

  return (
    <>
      <nav>
        <div className="logo">
          🧸 Brainly<span>X</span>
        </div>
        <div className={`navlinks ${menuOpen ? 'open' : ''}`} id="navlinks">
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#activities" onClick={() => setMenuOpen(false)}>Play &amp; Learn</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <span className="user-badge">🧒 Hi, {user.childName}!</span>
          <button className="btn logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
        <button className="menu-btn" onClick={() => setMenuOpen((prev) => !prev)}>
          ☰
        </button>
      </nav>

      <header className="hero" id="home">
        <div className="floating f1">⭐</div>
        <div className="floating f2">🌈</div>

        <div className="hero-content">
          <span className="tag">🌟 Welcome, {user.childName}!</span>
          <h1>
            Big Dreams Begin With <span>Little Steps!</span>
          </h1>
          <p>
            Welcome to BrainlyX! A magical place where little minds
            discover, play, create and learn something new every day.
          </p>
          <div className="hero-buttons">
            <a href="#activities" className="btn btn-yellow">
              🎮 Let&apos;s Play!
            </a>
            <button
              className="btn btn-white"
              onClick={() =>
                say(`Welcome to BrainlyX ${user.childName}! Let us learn and have fun together!`)
              }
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
          <div className="category cat1" onClick={() => handleFilterCards('alphabet')}>
            <div className="emoji">🔤</div>
            <h3>Alphabets</h3>
          </div>
          <div className="category cat2" onClick={() => handleFilterCards('numbers')}>
            <div className="emoji">🔢</div>
            <h3>Numbers</h3>
          </div>
          <div className="category cat3" onClick={() => handleFilterCards('colours')}>
            <div className="emoji">🎨</div>
            <h3>Colours</h3>
          </div>
          <div className="category cat4" onClick={() => handleFilterCards('shapes')}>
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
          onChange={handleSearchChange}
        />

        <div className="filter-row">
          <button
            className={`filter ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterCards('all')}
          >
            All
          </button>
          <button
            className={`filter ${activeCategory === 'alphabet' ? 'active' : ''}`}
            onClick={() => handleFilterCards('alphabet')}
          >
            🔤 ABC
          </button>
          <button
            className={`filter ${activeCategory === 'numbers' ? 'active' : ''}`}
            onClick={() => handleFilterCards('numbers')}
          >
            🔢 Numbers
          </button>
          <button
            className={`filter ${activeCategory === 'colours' ? 'active' : ''}`}
            onClick={() => handleFilterCards('colours')}
          >
            🎨 Colours
          </button>
          <button
            className={`filter ${activeCategory === 'shapes' ? 'active' : ''}`}
            onClick={() => handleFilterCards('shapes')}
          >
            🔺 Shapes
          </button>
        </div>

        <div className="cards">
          {filteredCards.map((card) => (
            <div className="card" data-category={card.category} key={card.id}>
              <div className={`card-art ${card.artClass}`}>{card.emoji}</div>
              <div className="card-body">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <button className="card-button" onClick={() => startGame(card.gameType)}>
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
          <a href="#activities" className="btn">
            Start My Adventure 🚀
          </a>
        </div>
      </section>

      <footer>
        <h2>🧸 BrainlyX</h2>
        <p>Little Learners, Big Dreams!</p>
        <p>© 2026 BrainlyX. Made with 💖 for little minds.</p>
      </footer>

      {/* Interactive game modal */}
      <div
        className={`modal ${modalOpen ? 'show' : ''}`}
        id="modal"
        onClick={(e) => {
          if (e.target.id === 'modal') closeGame();
        }}
      >
        <div className="game">
          <button className="close" onClick={closeGame}>
            ×
          </button>
          <div style={{ fontSize: '35px' }}>🌈✨</div>
          <h2 id="game-title">
            {isFinished ? 'You Did It! 🏆' : 'Little Challenge! 🌟'}
          </h2>
          <div className="game-emoji" id="game-emoji">
            {isFinished ? '🎉🌈' : currentQuestionData?.emoji || '🎮'}
          </div>
          <h3 id="question">
            {isFinished
              ? 'You are a little superstar!'
              : currentQuestionData?.q || 'Choose your answer!'}
          </h3>

          <div className="answers" id="answers">
            {!isFinished &&
              currentQuestionData?.a.map((option) => {
                const isCorrectOption = answered && option === currentQuestionData.correct;
                return (
                  <button
                    key={option}
                    className="answer"
                    disabled={answered}
                    style={
                      isCorrectOption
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
            style={feedback.color ? { color: feedback.color } : undefined}
          >
            {feedback.text}
          </div>

          <button
            className={`btn next ${!answered || isFinished ? 'hidden' : ''}`}
            id="next"
            onClick={nextQuestion}
          >
            {currentGame && questionIndex === GAMES_DATA[currentGame]?.length - 1
              ? 'Finish Game 🏆'
              : 'Next Question →'}
          </button>
        </div>
      </div>
    </>
  );
}