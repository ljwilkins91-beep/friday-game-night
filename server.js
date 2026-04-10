const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: { origin: '*' }
});

const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// ============================================================================
// GAME DATA BANKS
// ============================================================================

const TRIVIA_QUESTIONS = [
  { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
  { question: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Earth", "Mars"], correct: 1 },
  { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "Liechtenstein", "San Marino"], correct: 1 },
  { question: "Who painted the Mona Lisa?", options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"], correct: 1 },
  { question: "What is the chemical symbol for Gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2 },
  { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
  { question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
  { question: "What year did the Titanic sink?", options: ["1912", "1915", "1920", "1905"], correct: 0 },
  { question: "Who wrote Romeo and Juliet?", options: ["Christopher Marlowe", "William Shakespeare", "Ben Jonson", "John Webster"], correct: 1 },
  { question: "What is the tallest mountain in the world?", options: ["K2", "Mount Everest", "Kangchenjunga", "Makalu"], correct: 1 },
  { question: "Which country has the most population?", options: ["India", "United States", "China", "Indonesia"], correct: 0 },
  { question: "What is the fastest land animal?", options: ["Lion", "Gazelle", "Cheetah", "Horse"], correct: 2 },
  { question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], correct: 1 },
  { question: "What is the boiling point of water in Celsius?", options: ["90", "100", "110", "120"], correct: 1 },
  { question: "Who is the author of Harry Potter?", options: ["J.K. Rowling", "Stephen King", "George R.R. Martin", "J.R.R. Tolkien"], correct: 0 },
  { question: "Which element has the atomic number 1?", options: ["Helium", "Hydrogen", "Lithium", "Beryllium"], correct: 1 },
  { question: "What is the capital of Japan?", options: ["Osaka", "Kyoto", "Tokyo", "Yokohama"], correct: 2 },
  { question: "How many strings does a violin have?", options: ["3", "4", "5", "6"], correct: 1 },
  { question: "What is the largest desert in the world?", options: ["Sahara", "Gobi", "Arabian", "Antarctic"], correct: 3 },
  { question: "Who invented the light bulb?", options: ["Nikola Tesla", "Thomas Edison", "Alexander Graham Bell", "Benjamin Franklin"], correct: 1 },
  { question: "What is the capital of Brazil?", options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], correct: 2 },
  { question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], correct: 1 },
  { question: "Who was the first President of the USA?", options: ["Thomas Jefferson", "George Washington", "John Adams", "James Madison"], correct: 1 },
  { question: "What is the speed of light?", options: ["300,000 m/s", "150,000 m/s", "400,000 m/s", "200,000 m/s"], correct: 0 },
  { question: "Which country is home to the Great Wall?", options: ["Japan", "Korea", "China", "Vietnam"], correct: 2 },
  { question: "What is the currency of the United Kingdom?", options: ["Euro", "Pound", "Dollar", "Franc"], correct: 1 },
  { question: "How many minutes are in a week?", options: ["7200", "10080", "14400", "60480"], correct: 1 },
  { question: "Who sang 'Imagine'?", options: ["Paul McCartney", "John Lennon", "George Harrison", "Ringo Starr"], correct: 1 },
  { question: "What is the deepest ocean trench?", options: ["Tonga Trench", "Kuril-Kamchatka Trench", "Mariana Trench", "Kermadec Trench"], correct: 2 },
  { question: "How many bones are in the human body?", options: ["186", "206", "226", "246"], correct: 1 },
  { question: "What is the most spoken language in the world?", options: ["Spanish", "English", "Mandarin Chinese", "Hindi"], correct: 2 },
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Mercury", "Jupiter"], correct: 1 },
  { question: "Who directed Titanic?", options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Martin Scorsese"], correct: 1 },
  { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correct: 2 },
  { question: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], correct: 1 },
  { question: "What year was the internet invented?", options: ["1989", "1991", "1995", "2000"], correct: 0 },
  { question: "Who wrote 1984?", options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Isaac Asimov"], correct: 1 },
  { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], correct: 2 },
  { question: "Which country hosted the 2020 Olympics?", options: ["South Korea", "China", "Japan", "Brazil"], correct: 2 },
  { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Montreal", "Ottawa"], correct: 3 },
  { question: "How many letters are in the alphabet?", options: ["24", "25", "26", "27"], correct: 2 },
  { question: "Who invented the telephone?", options: ["Nikola Tesla", "Alexander Graham Bell", "Thomas Edison", "Samuel Morse"], correct: 1 },
  { question: "What is the largest planet in our solar system?", options: ["Saturn", "Neptune", "Jupiter", "Uranus"], correct: 2 },
  { question: "Who directed Inception?", options: ["Steven Spielberg", "Christopher Nolan", "Denis Villeneuve", "Ridley Scott"], correct: 1 },
  { question: "What is the capital of Germany?", options: ["Munich", "Berlin", "Hamburg", "Frankfurt"], correct: 1 },
  { question: "How many strings does a guitar have?", options: ["5", "6", "7", "8"], correct: 1 },
  { question: "What is the largest mammal in the world?", options: ["Elephant", "Giraffe", "Blue Whale", "Hippopotamus"], correct: 2 },
  { question: "Who wrote The Great Gatsby?", options: ["Ernest Hemingway", "F. Scott Fitzgerald", "William Faulkner", "John Steinbeck"], correct: 1 },
  { question: "What is the hottest planet in our solar system?", options: ["Mercury", "Venus", "Mars", "Jupiter"], correct: 1 },
  { question: "Which country is home to the Eiffel Tower?", options: ["Italy", "Spain", "France", "Germany"], correct: 2 }
];

const IMPOSTER_WORDS = [
  ["beach", "sand"],
  ["pizza", "pasta"],
  ["guitar", "piano"],
  ["airplane", "helicopter"],
  ["dog", "cat"],
  ["soccer", "basketball"],
  ["rain", "snow"],
  ["coffee", "tea"],
  ["mountain", "hill"],
  ["ocean", "lake"],
  ["sun", "moon"],
  ["hospital", "clinic"],
  ["wedding", "funeral"],
  ["library", "bookstore"],
  ["taxi", "bus"],
  ["sword", "knife"],
  ["castle", "mansion"],
  ["volcano", "geyser"],
  ["dentist", "doctor"],
  ["breakfast", "brunch"],
  ["painting", "sculpture"],
  ["circus", "carnival"],
  ["desert", "tundra"],
  ["submarine", "boat"],
  ["forest", "jungle"],
  ["museum", "gallery"],
  ["chess", "checkers"],
  ["camping", "hiking"],
  ["sushi", "ramen"],
  ["vampire", "werewolf"],
  ["train", "car"],
  ["river", "creek"],
  ["torch", "lantern"],
  ["phone", "tablet"],
  ["bread", "cake"]
];

const CHARADES_TITLES = [
  { title: "Jurassic Park", category: "movie" },
  { title: "Stranger Things", category: "tv" },
  { title: "Bohemian Rhapsody", category: "song" },
  { title: "Statue of Liberty", category: "landmark" },
  { title: "The Lion King", category: "movie" },
  { title: "Breaking Bad", category: "tv" },
  { title: "Titanic", category: "movie" },
  { title: "Game of Thrones", category: "tv" },
  { title: "Imagine", category: "song" },
  { title: "Eiffel Tower", category: "landmark" },
  { title: "The Office", category: "tv" },
  { title: "Stairway to Heaven", category: "song" },
  { title: "Avatar", category: "movie" },
  { title: "Big Ben", category: "landmark" },
  { title: "Blinding Lights", category: "song" },
  { title: "The Matrix", category: "movie" },
  { title: "Friends", category: "tv" },
  { title: "Bohemian Rhapsody", category: "song" },
  { title: "The Avengers", category: "movie" },
  { title: "Colosseum", category: "landmark" },
  { title: "Shut Down", category: "song" },
  { title: "Inception", category: "movie" },
  { title: "The Crown", category: "tv" },
  { title: "Levitating", category: "song" },
  { title: "Top Gun", category: "movie" },
  { title: "Statue of Liberty", category: "landmark" },
  { title: "Good as Hell", category: "song" },
  { title: "Interstellar", category: "movie" },
  { title: "The Witcher", category: "tv" },
  { title: "Shape of You", category: "song" },
  { title: "Great Wall of China", category: "landmark" },
  { title: "Nights", category: "song" },
  { title: "Oppenheimer", category: "movie" },
  { title: "Squid Game", category: "tv" },
  { title: "Blinding Lights", category: "song" },
  { title: "Christ the Redeemer", category: "landmark" },
  { title: "Uptown Funk", category: "song" },
  { title: "Dune", category: "movie" },
  { title: "The Mandalorian", category: "tv" },
  { title: "Midnight City", category: "song" }
];

const FAKE_ARTIST_PROMPTS = [
  "cat", "house", "car", "tree", "robot", "pizza", "rocket", "fish", "guitar", "crown",
  "butterfly", "snowman", "dinosaur", "castle", "rainbow", "helicopter", "cupcake", "dragon",
  "umbrella", "lighthouse", "octopus", "volcano", "bicycle", "penguin", "hot dog", "cactus",
  "pirate ship", "elephant", "hamburger", "alien", "clock", "flower"
];

const PIXEL_ART_THEMES = [
  "sunset", "space", "underwater", "city skyline", "forest", "dragon", "robot",
  "haunted house", "tropical island", "race car", "superhero", "alien planet",
  "campfire", "snowstorm", "birthday cake", "pirate", "volcano eruption", "garden",
  "spaceship", "medieval knight", "moonlight", "aurora", "castle", "zen garden"
];

const PLAYER_COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#8b5cf6", "#ec4899"];

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const rooms = new Map(); // roomCode -> room object
const playerRooms = new Map(); // socketId -> roomCode

function generateRoomCode() {
  return Math.random().toString(36).substring(2, 6).toUpperCase();
}

function createRoom(hostId, hostName) {
  let roomCode;
  do {
    roomCode = generateRoomCode();
  } while (rooms.has(roomCode));

  const room = {
    code: roomCode,
    players: [{ id: hostId, name: hostName, score: 0 }],
    host: hostId,
    currentGame: null,
    gameState: null,
    timers: [],
    created: Date.now()
  };

  rooms.set(roomCode, room);
  return room;
}

function getRoom(roomCode) {
  return rooms.get(roomCode);
}

function deleteRoom(roomCode) {
  const room = getRoom(roomCode);
  if (room) {
    room.timers.forEach(timer => clearTimeout(timer));
    rooms.delete(roomCode);
  }
}

function addPlayerToRoom(roomCode, playerId, playerName) {
  const room = getRoom(roomCode);
  if (!room || room.players.length >= 6) return false;

  const color = PLAYER_COLORS[room.players.length];
  room.players.push({ id: playerId, name: playerName, score: 0, color });
  playerRooms.set(playerId, roomCode);
  return true;
}

function removePlayerFromRoom(roomCode, playerId) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.players = room.players.filter(p => p.id !== playerId);
  playerRooms.delete(playerId);

  // Transfer host if needed
  if (room.host === playerId && room.players.length > 0) {
    room.host = room.players[0].id;
  }

  // Delete room if empty
  if (room.players.length === 0) {
    deleteRoom(roomCode);
  }
}

function addTimer(roomCode, timer) {
  const room = getRoom(roomCode);
  if (room) {
    room.timers.push(timer);
  }
}

function clearRoomTimers(roomCode) {
  const room = getRoom(roomCode);
  if (room) {
    room.timers.forEach(timer => clearTimeout(timer));
    room.timers = [];
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function emitToRoom(roomCode, event, data) {
  io.to(roomCode).emit(event, data);
}

function emitToPlayer(playerId, event, data) {
  io.to(playerId).emit(event, data);
}

// ============================================================================
// GAME: TRIVIA BLITZ
// ============================================================================

function startTrivia(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const shuffledQuestions = shuffle(TRIVIA_QUESTIONS).slice(0, 5);
  room.currentGame = "trivia";
  room.gameState = {
    questions: shuffledQuestions,
    currentRound: 0,
    scores: room.players.map(p => ({ id: p.id, name: p.name, points: 0 })),
    answered: new Set(),
    answers: new Map()
  };

  io.to(roomCode).emit("gameStarted", { gameType: "trivia" });
  sendTriviaQuestion(roomCode);
}

function sendTriviaQuestion(roomCode) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.currentRound >= 5) {
    endTrivia(roomCode);
    return;
  }

  room.gameState.answered.clear();
  room.gameState.answers.clear();

  const q = room.gameState.questions[room.gameState.currentRound];
  emitToRoom(roomCode, "triviaQuestion", {
    questionNum: room.gameState.currentRound + 1,
    total: 5,
    question: q.question,
    options: q.options,
    timeLimit: 10
  });

  const timer = setTimeout(() => {
    revealTriviaAnswer(roomCode);
  }, 10000);
  addTimer(roomCode, timer);
}

function handleTriviaAnswer(roomCode, playerId, optionIndex) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.answered.has(playerId)) return;

  const q = room.gameState.questions[room.gameState.currentRound];
  const isCorrect = optionIndex === q.correct;

  room.gameState.answered.add(playerId);
  room.gameState.answers.set(playerId, { optionIndex, isCorrect });
}

function revealTriviaAnswer(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const q = room.gameState.questions[room.gameState.currentRound];
  const scorers = [];

  const answeredList = Array.from(room.gameState.answers.entries())
    .sort((a, b) => (a[0] === room.players[0].id ? -1 : 1));

  let pointsAwarded = 0;
  for (const [playerId, { isCorrect }] of answeredList) {
    if (isCorrect && pointsAwarded < 2) {
      const points = pointsAwarded === 0 ? 10 : 5;
      const scorer = room.gameState.scores.find(s => s.id === playerId);
      if (scorer) {
        scorer.points += points;
        scorers.push({ id: playerId, name: scorer.name, points });
        pointsAwarded++;
      }
    } else if (!isCorrect) {
      const scorer = room.gameState.scores.find(s => s.id === playerId);
      if (scorer) {
        scorer.points -= 3;
      }
    }
  }

  emitToRoom(roomCode, "triviaResult", {
    correctIndex: q.correct,
    scorers,
    scores: room.gameState.scores
  });

  room.gameState.currentRound++;
  const timer = setTimeout(() => {
    sendTriviaQuestion(roomCode);
  }, 3000);
  addTimer(roomCode, timer);
}

function endTrivia(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const scores = room.gameState.scores.map(s => ({
    id: s.id,
    name: s.name,
    score: s.points,
    gained: s.points
  }));

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

// ============================================================================
// GAME: REACTION DUEL
// ============================================================================

function startReaction(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "reaction";
  room.gameState = {
    round: 0,
    scores: room.players.map(p => ({ id: p.id, name: p.name, points: 0 })),
    roundResults: {}
  };

  io.to(roomCode).emit("gameStarted", { gameType: "reaction" });
  startReactionRound(roomCode);
}

function startReactionRound(roomCode) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.round >= 7) {
    endReaction(roomCode);
    return;
  }

  room.gameState.roundResults = { goTime: null, clicks: new Map(), disqualified: new Set() };

  emitToRoom(roomCode, "reactionReady", {
    round: room.gameState.round + 1,
    total: 7
  });

  const delay = 2000 + Math.random() * 3000;
  const timer = setTimeout(() => {
    sendReactionGo(roomCode);
  }, delay);
  addTimer(roomCode, timer);
}

function sendReactionGo(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const colors = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff", "#00ffff"];
  const shapes = ["circle", "square", "triangle"];

  const color = getRandomElement(colors);
  const shape = getRandomElement(shapes);

  room.gameState.roundResults.goTime = Date.now();

  emitToRoom(roomCode, "reactionGo", { color, shape });

  const timer = setTimeout(() => {
    revealReactionResult(roomCode);
  }, 3000);
  addTimer(roomCode, timer);
}

function handleReactionClick(roomCode, playerId) {
  const room = getRoom(roomCode);
  if (!room || !room.gameState.roundResults.goTime) return;

  const goTime = room.gameState.roundResults.goTime;
  const clickTime = Date.now();
  const delta = clickTime - goTime;

  if (delta < 0) {
    room.gameState.roundResults.disqualified.add(playerId);
    const scorer = room.gameState.scores.find(s => s.id === playerId);
    if (scorer) scorer.points -= 5;
  } else {
    room.gameState.roundResults.clicks.set(playerId, delta);
  }
}

function revealReactionResult(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  let winner = null;
  let fastestTime = Infinity;

  for (const [playerId, time] of room.gameState.roundResults.clicks) {
    if (time < fastestTime) {
      fastestTime = time;
      winner = playerId;
    }
  }

  const falseStarts = [];
  room.gameState.roundResults.disqualified.forEach(id => {
    const player = room.players.find(p => p.id === id);
    if (player) falseStarts.push(player.name);
  });

  const winnerInfo = winner ? { id: winner, name: room.players.find(p => p.id === winner).name, time: fastestTime } : null;

  if (winner) {
    const scorer = room.gameState.scores.find(s => s.id === winner);
    if (scorer) scorer.points += 10;
  }

  emitToRoom(roomCode, "reactionResult", {
    winner: winnerInfo,
    falseStarts,
    scores: room.gameState.scores
  });

  room.gameState.round++;
  const timer = setTimeout(() => {
    startReactionRound(roomCode);
  }, 3000);
  addTimer(roomCode, timer);
}

function endReaction(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const scores = room.gameState.scores.map(s => ({
    id: s.id,
    name: s.name,
    score: s.points,
    gained: s.points
  }));

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

// ============================================================================
// GAME: COLOR MEMORY CLASH
// ============================================================================

function startMemory(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "memory";
  room.gameState = {
    round: 0,
    scores: room.players.map(p => ({ id: p.id, name: p.name, points: 0 })),
    remaining: new Set(room.players.map(p => p.id)),
    eliminated: new Set()
  };

  io.to(roomCode).emit("gameStarted", { gameType: "memory" });
  startMemoryRound(roomCode);
}

function startMemoryRound(roomCode) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.remaining.size <= 1 || room.gameState.round >= 10) {
    endMemory(roomCode);
    return;
  }

  room.gameState.round++;
  const colors = ["red", "blue", "green", "yellow", "purple", "orange"];
  const sequence = shuffle(colors).slice(0, Math.min(3 + room.gameState.round - 1, 6));

  room.gameState.currentSequence = sequence;
  room.gameState.submitted = new Map();

  emitToRoom(roomCode, "memorySequence", {
    round: room.gameState.round,
    colors: sequence,
    eliminated: Array.from(room.gameState.eliminated).map(id => room.players.find(p => p.id === id)?.name).filter(Boolean),
    remaining: room.gameState.remaining.size
  });

  const timer = setTimeout(() => {
    memoryInputPhase(roomCode);
  }, sequence.length * 2000 + 1000);
  addTimer(roomCode, timer);
}

function memoryInputPhase(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  // Timer for players to submit their sequences
  const timer = setTimeout(() => {
    revealMemoryResult(roomCode);
  }, 5000);
  addTimer(roomCode, timer);
}

function handleMemoryInput(roomCode, playerId, colors) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.gameState.submitted.set(playerId, colors);
}

function revealMemoryResult(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const correct = [];
  const wrong = [];
  const correctSequence = room.gameState.currentSequence;

  for (const [playerId, submitted] of room.gameState.submitted) {
    const isCorrect = submitted.length === correctSequence.length &&
      submitted.every((color, i) => color === correctSequence[i]);

    if (isCorrect) {
      correct.push(room.players.find(p => p.id === playerId)?.name);
    } else {
      wrong.push(room.players.find(p => p.id === playerId)?.name);
      room.gameState.eliminated.add(playerId);
      room.gameState.remaining.delete(playerId);
    }
  }

  const eliminated = Array.from(room.gameState.eliminated)
    .map(id => room.players.find(p => p.id === id)?.name)
    .filter(Boolean);

  emitToRoom(roomCode, "memoryResult", {
    correct,
    wrong,
    eliminated
  });

  const timer = setTimeout(() => {
    startMemoryRound(roomCode);
  }, 3000);
  addTimer(roomCode, timer);
}

function endMemory(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  // Award points
  const remaining = Array.from(room.gameState.remaining);
  if (remaining.length > 0) {
    const winner = remaining[0];
    const scorer = room.gameState.scores.find(s => s.id === winner);
    if (scorer) scorer.points += 15;

    if (remaining.length > 1) {
      const secondPlace = remaining[1];
      const scorer2 = room.gameState.scores.find(s => s.id === secondPlace);
      if (scorer2) scorer2.points += 8;
    }
  }

  const scores = room.gameState.scores.map(s => ({
    id: s.id,
    name: s.name,
    score: s.points,
    gained: s.points
  }));

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

// ============================================================================
// GAME: IMPOSTER WORD
// ============================================================================

function startImposter(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "imposter";
  room.gameState = {
    round: 0,
    scores: room.players.map(p => ({ id: p.id, name: p.name, points: 0 })),
    wordPairs: shuffle(IMPOSTER_WORDS).slice(0, 3)
  };

  io.to(roomCode).emit("gameStarted", { gameType: "imposter" });
  startImposterRound(roomCode);
}

function startImposterRound(roomCode) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.round >= 3) {
    endImposter(roomCode);
    return;
  }

  const [realWord, imposterWord] = room.gameState.wordPairs[room.gameState.round];
  const imposterId = room.players[Math.floor(Math.random() * room.players.length)].id;

  room.gameState.currentImposterId = imposterId;
  room.gameState.clues = new Map();
  room.gameState.votes = new Map();

  // Send assignments
  room.players.forEach(p => {
    const word = p.id === imposterId ? imposterWord : realWord;
    const isImposter = p.id === imposterId;

    io.to(p.id).emit("imposterAssign", {
      word,
      isImposter,
      round: room.gameState.round + 1,
      total: 3
    });
  });

  // Clue phase
  emitToRoom(roomCode, "imposterCluePhase", {});

  const timer = setTimeout(() => {
    imposterDiscussPhase(roomCode);
  }, 15000);
  addTimer(roomCode, timer);
}

function handleImposterClue(roomCode, playerId, clue) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.gameState.clues.set(playerId, clue);
}

function imposterDiscussPhase(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const clues = Array.from(room.gameState.clues.entries()).map(([id, clue]) => {
    const player = room.players.find(p => p.id === id);
    return { id, name: player?.name, clue };
  });

  emitToRoom(roomCode, "imposterClues", { clues });
  emitToRoom(roomCode, "imposterDiscuss", { timeLimit: 30 });

  const timer = setTimeout(() => {
    imposterVotePhase(roomCode);
  }, 30000);
  addTimer(roomCode, timer);
}

function imposterVotePhase(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  emitToRoom(roomCode, "imposterVotePhase", {});

  const timer = setTimeout(() => {
    revealImposterResult(roomCode);
  }, 15000);
  addTimer(roomCode, timer);
}

function handleImposterVote(roomCode, playerId, targetId) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.gameState.votes.set(playerId, targetId);
}

function revealImposterResult(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const votes = Array.from(room.gameState.votes.entries()).map(([voterId, targetId]) => ({
    voterId,
    targetId
  }));

  const voteCount = new Map();
  for (const [voterId, targetId] of room.gameState.votes) {
    voteCount.set(targetId, (voteCount.get(targetId) || 0) + 1);
  }

  const maxVotes = Math.max(...voteCount.values(), 0);
  const mostVoted = Array.from(voteCount.entries()).find(([_, count]) => count === maxVotes)?.[0];

  const caught = mostVoted === room.gameState.currentImposterId;

  // Award points
  if (caught) {
    room.players.forEach(p => {
      if (p.id !== room.gameState.currentImposterId) {
        const scorer = room.gameState.scores.find(s => s.id === p.id);
        if (scorer) scorer.points += 10;
      }
    });
  } else {
    const scorer = room.gameState.scores.find(s => s.id === room.gameState.currentImposterId);
    if (scorer) scorer.points += 15;
  }

  const imposterName = room.players.find(p => p.id === room.gameState.currentImposterId)?.name;

  emitToRoom(roomCode, "imposterResult", {
    votes,
    imposterId: room.gameState.currentImposterId,
    imposterName,
    caught,
    scores: room.gameState.scores
  });

  room.gameState.round++;

  const timer = setTimeout(() => {
    startImposterRound(roomCode);
  }, 3000);
  addTimer(roomCode, timer);
}

function endImposter(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const scores = room.gameState.scores.map(s => ({
    id: s.id,
    name: s.name,
    score: s.points,
    gained: s.points
  }));

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

// ============================================================================
// GAME: EMOJI CHARADES
// ============================================================================

function startCharades(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "charades";
  room.gameState = {
    round: 0,
    scores: room.players.map(p => ({ id: p.id, name: p.name, points: 0 })),
    titles: shuffle(CHARADES_TITLES).slice(0, room.players.length),
    guessed: false,
    emojis: ""
  };

  io.to(roomCode).emit("gameStarted", { gameType: "charades" });
  startCharadesRound(roomCode);
}

function startCharadesRound(roomCode) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.round >= room.gameState.titles.length) {
    endCharades(roomCode);
    return;
  }

  const actorId = room.players[room.gameState.round % room.players.length].id;
  const title = room.gameState.titles[room.gameState.round];

  room.gameState.currentActor = actorId;
  room.gameState.currentTitle = title;
  room.gameState.guessed = false;
  room.gameState.emojis = "";
  room.gameState.hintShown = false;

  emitToRoom(roomCode, "charadesRound", {
    round: room.gameState.round + 1,
    total: room.gameState.titles.length,
    actorId,
    actorName: room.players.find(p => p.id === actorId)?.name
  });

  io.to(actorId).emit("charadesTitle", {
    title: title.title,
    category: title.category
  });

  const timer = setTimeout(() => {
    if (!room.gameState.guessed) {
      emitToRoom(roomCode, "charadesHint", { hint: title.category });
      room.gameState.hintShown = true;
    }
  }, 30000);
  addTimer(roomCode, timer);

  const timeoutTimer = setTimeout(() => {
    endCharadesRound(roomCode, null);
  }, 60000);
  addTimer(roomCode, timeoutTimer);
}

function handleCharadesEmoji(roomCode, playerId, text) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.currentActor !== playerId) return;

  room.gameState.emojis = text;
  emitToRoom(roomCode, "charadesUpdate", { emojis: text });
}

function handleCharadesGuess(roomCode, playerId, guess) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.guessed || room.gameState.currentActor === playerId) return;

  if (guess.toLowerCase() === room.gameState.currentTitle.title.toLowerCase()) {
    room.gameState.guessed = true;

    const guesser = room.players.find(p => p.id === playerId);
    const actor = room.players.find(p => p.id === room.gameState.currentActor);

    const guesserScorer = room.gameState.scores.find(s => s.id === playerId);
    if (guesserScorer) guesserScorer.points += 10;

    const actorScorer = room.gameState.scores.find(s => s.id === room.gameState.currentActor);
    if (actorScorer) actorScorer.points += 5;

    emitToRoom(roomCode, "charadesCorrect", {
      guesserId: playerId,
      guesserName: guesser?.name,
      title: room.gameState.currentTitle.title
    });

    const timer = setTimeout(() => {
      endCharadesRound(roomCode, playerId);
    }, 2000);
    addTimer(roomCode, timer);
  }
}

function endCharadesRound(roomCode, winnerId) {
  const room = getRoom(roomCode);
  if (!room) return;

  if (!room.gameState.guessed && winnerId === null) {
    emitToRoom(roomCode, "charadesTimeout", {
      title: room.gameState.currentTitle.title
    });
  }

  room.gameState.round++;

  const timer = setTimeout(() => {
    startCharadesRound(roomCode);
  }, 2000);
  addTimer(roomCode, timer);
}

function endCharades(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const scores = room.gameState.scores.map(s => ({
    id: s.id,
    name: s.name,
    score: s.points,
    gained: s.points
  }));

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

// ============================================================================
// GAME: FAKE ARTIST
// ============================================================================

function startFakeArtist(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "fakeartist";
  room.gameState = {
    round: 0,
    scores: room.players.map(p => ({ id: p.id, name: p.name, points: 0 })),
    prompts: shuffle(FAKE_ARTIST_PROMPTS),
    playerOrder: shuffle(room.players),
    totalRounds: 2
  };

  io.to(roomCode).emit("gameStarted", { gameType: "fakeartist" });
  startFakeArtistRound(roomCode);
}

function startFakeArtistRound(roomCode) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.round >= room.gameState.totalRounds) {
    endFakeArtist(roomCode);
    return;
  }

  const fakeId = room.gameState.playerOrder[Math.floor(Math.random() * room.gameState.playerOrder.length)].id;
  const prompt = room.gameState.prompts[room.gameState.round];

  room.gameState.currentFakeId = fakeId;
  room.gameState.currentPrompt = prompt;
  room.gameState.strokes = [];
  room.gameState.currentTurn = 0;
  room.gameState.votes = new Map();
  room.gameState.guessed = false;

  const playerOrderWithColors = room.gameState.playerOrder.map((p, idx) => ({
    id: p.id,
    name: p.name,
    color: PLAYER_COLORS[idx % PLAYER_COLORS.length]
  }));

  // Send to all, but fake gets prompt as null
  room.gameState.playerOrder.forEach(p => {
    const sendPrompt = p.id === fakeId ? null : prompt;
    io.to(p.id).emit("fakeArtistStart", {
      prompt: sendPrompt,
      playerOrder: playerOrderWithColors,
      rounds: room.gameState.totalRounds
    });
  });

  fakeArtistNextTurn(roomCode);
}

function fakeArtistNextTurn(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  if (room.gameState.currentTurn >= room.gameState.playerOrder.length) {
    fakeArtistVotePhase(roomCode);
    return;
  }

  const player = room.gameState.playerOrder[room.gameState.currentTurn];

  emitToRoom(roomCode, "fakeArtistTurn", {
    playerId: player.id,
    playerName: player.name,
    timeLimit: 10
  });

  const timer = setTimeout(() => {
    room.gameState.currentTurn++;
    fakeArtistNextTurn(roomCode);
  }, 10000);
  addTimer(roomCode, timer);
}

function handleFakeArtistStroke(roomCode, playerId, points) {
  const room = getRoom(roomCode);
  if (!room || room.gameState.playerOrder[room.gameState.currentTurn].id !== playerId) return;

  const playerIdx = room.gameState.playerOrder.findIndex(p => p.id === playerId);
  const color = PLAYER_COLORS[playerIdx % PLAYER_COLORS.length];

  room.gameState.strokes.push({ playerId, color, points });

  emitToRoom(roomCode, "fakeArtistDraw", {
    playerId,
    color,
    points
  });
}

function fakeArtistVotePhase(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  emitToRoom(roomCode, "fakeArtistVotePhase", {});

  const timer = setTimeout(() => {
    revealFakeArtistResult(roomCode);
  }, 15000);
  addTimer(roomCode, timer);
}

function handleFakeArtistVote(roomCode, playerId, targetId) {
  const room = getRoom(roomCode);
  if (!room || playerId === targetId) return;

  room.gameState.votes.set(playerId, targetId);
}

function revealFakeArtistResult(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const voteCount = new Map();
  const votes = Array.from(room.gameState.votes.entries()).map(([voterId, targetId]) => ({
    voterId,
    targetId
  }));

  for (const [voterId, targetId] of room.gameState.votes) {
    voteCount.set(targetId, (voteCount.get(targetId) || 0) + 1);
  }

  const maxVotes = Math.max(...voteCount.values(), 0);
  const mostVoted = Array.from(voteCount.entries()).find(([_, count]) => count === maxVotes)?.[0];

  const caught = mostVoted === room.gameState.currentFakeId;

  if (caught) {
    room.players.forEach(p => {
      if (p.id !== room.gameState.currentFakeId) {
        const scorer = room.gameState.scores.find(s => s.id === p.id);
        if (scorer) scorer.points += 10;
      }
    });

    // Ask fake to guess
    io.to(room.gameState.currentFakeId).emit("fakeArtistGuessPrompt", {});
  } else {
    const scorer = room.gameState.scores.find(s => s.id === room.gameState.currentFakeId);
    if (scorer) scorer.points += 20;
  }

  const fakeName = room.players.find(p => p.id === room.gameState.currentFakeId)?.name;

  emitToRoom(roomCode, "fakeArtistResult", {
    votes,
    fakeId: room.gameState.currentFakeId,
    fakeName,
    caught,
    prompt: room.gameState.currentPrompt,
    scores: room.gameState.scores
  });

  if (!caught) {
    room.gameState.round++;
    const timer = setTimeout(() => {
      startFakeArtistRound(roomCode);
    }, 3000);
    addTimer(roomCode, timer);
  }
}

function handleFakeArtistPromptGuess(roomCode, playerId, guess) {
  const room = getRoom(roomCode);
  if (!room || playerId !== room.gameState.currentFakeId) return;

  const correct = guess.toLowerCase() === room.gameState.currentPrompt.toLowerCase();

  if (correct) {
    const scorer = room.gameState.scores.find(s => s.id === playerId);
    if (scorer) scorer.points += 10;
  }

  emitToRoom(roomCode, "fakeArtistGuessResult", {
    guess,
    correct,
    prompt: room.gameState.currentPrompt
  });

  room.gameState.round++;

  const timer = setTimeout(() => {
    startFakeArtistRound(roomCode);
  }, 2000);
  addTimer(roomCode, timer);
}

function endFakeArtist(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const scores = room.gameState.scores.map(s => ({
    id: s.id,
    name: s.name,
    score: s.points,
    gained: s.points
  }));

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

// ============================================================================
// GAME: PIXEL ART BATTLE
// ============================================================================

function startPixel(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "pixel";
  room.gameState = {
    scores: room.players.map(p => ({ id: p.id, name: p.name, points: 0 })),
    theme: getRandomElement(PIXEL_ART_THEMES),
    submissions: new Map(),
    votes: new Map()
  };

  io.to(roomCode).emit("gameStarted", { gameType: "pixel" });
  emitToRoom(roomCode, "pixelStart", {
    theme: room.gameState.theme,
    timeLimit: 90
  });

  const timer = setTimeout(() => {
    pixelGalleryPhase(roomCode);
  }, 90000);
  addTimer(roomCode, timer);
}

function handlePixelSubmit(roomCode, playerId, grid) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.gameState.submissions.set(playerId, grid);
}

function pixelGalleryPhase(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const artworks = Array.from(room.gameState.submissions.entries()).map(([playerId, grid], idx) => ({
    index: idx,
    grid,
    playerId
  }));

  const shuffled = shuffle(artworks);
  const gallery = shuffled.map(a => ({ index: a.index, grid: a.grid }));

  room.gameState.galleryMapping = new Map(shuffled.map(a => [a.index, a.playerId]));

  emitToRoom(roomCode, "pixelGallery", { artworks: gallery });

  const timer = setTimeout(() => {
    pixelVotingPhase(roomCode);
  }, 15000);
  addTimer(roomCode, timer);
}

function handlePixelVote(roomCode, playerId, artworkIndex) {
  const room = getRoom(roomCode);
  if (!room) return;

  const artworkCreatorId = room.gameState.galleryMapping.get(artworkIndex);
  if (artworkCreatorId === playerId) return; // Can't vote for yourself

  room.gameState.votes.set(playerId, artworkIndex);
}

function pixelVotingPhase(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const voteCount = new Map();
  for (const [voterId, artworkIndex] of room.gameState.votes) {
    voteCount.set(artworkIndex, (voteCount.get(artworkIndex) || 0) + 1);
  }

  const results = Array.from(voteCount.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([index, votes]) => ({
      index,
      playerId: room.gameState.galleryMapping.get(index),
      name: room.players.find(p => p.id === room.gameState.galleryMapping.get(index))?.name,
      votes
    }));

  if (results.length > 0) {
    const topScore = results[0].votes;
    const topPlayers = results.filter(r => r.votes === topScore);
    topPlayers.forEach(r => {
      const scorer = room.gameState.scores.find(s => s.id === r.playerId);
      if (scorer) scorer.points += 15;
    });

    if (results.length > topPlayers.length) {
      const secondScore = results[topPlayers.length].votes;
      const secondPlayers = results.filter(r => r.votes === secondScore);
      secondPlayers.forEach(r => {
        const scorer = room.gameState.scores.find(s => s.id === r.playerId);
        if (scorer) scorer.points += 8;
      });
    }
  }

  const scores = room.gameState.scores.map(s => ({
    id: s.id,
    name: s.name,
    score: s.points,
    gained: s.points
  }));

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "pixelResult", { results, scores });
}

// ============================================================================
// GAME: SNAKE ARENA
// ============================================================================

function startSnake(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "snake";
  const GRID_SIZE = 30;

  // Initialize snakes
  const snakes = {};
  const usedPositions = new Set();

  const startPositions = [
    [5, 5], [24, 5], [5, 24], [24, 24], [15, 5], [15, 24]
  ];

  const directions = ["up", "down", "left", "right"];

  room.players.forEach((player, idx) => {
    const pos = startPositions[idx % startPositions.length];
    const startDir = getRandomElement(directions);
    snakes[player.id] = {
      id: player.id,
      name: player.name,
      color: player.color,
      segments: [
        [pos[0], pos[1]],
        [pos[0] + (startDir === "left" ? 1 : startDir === "right" ? -1 : 0), pos[1]],
        [pos[0] + (startDir === "left" ? 2 : startDir === "right" ? -2 : 0), pos[1] + (startDir === "up" ? 1 : startDir === "down" ? -1 : 0)]
      ],
      direction: startDir,
      nextDirection: startDir,
      alive: true,
      foodEaten: 0
    };
    usedPositions.add(`${pos[0]},${pos[1]}`);
  });

  // Initialize food
  const food = [];
  for (let i = 0; i < 3; i++) {
    let x, y;
    do {
      x = Math.floor(Math.random() * GRID_SIZE);
      y = Math.floor(Math.random() * GRID_SIZE);
    } while (usedPositions.has(`${x},${y}`));
    food.push([x, y]);
    usedPositions.add(`${x},${y}`);
  }

  room.gameState = {
    snakes,
    food,
    tick: 0,
    startTime: Date.now(),
    deathOrder: [],
    gridSize: GRID_SIZE,
    usedPositions
  };

  io.to(roomCode).emit("gameStarted", { gameType: "snake" });
  emitToRoom(roomCode, "snakeCountdown", { count: 3 });

  let countDown = 2;
  const countdownTimer = setInterval(() => {
    if (countDown > 0) {
      emitToRoom(roomCode, "snakeCountdown", { count: countDown });
      countDown--;
    } else {
      clearInterval(countdownTimer);
      startSnakeGame(roomCode);
    }
  }, 1000);
  addTimer(roomCode, countdownTimer);
}

function startSnakeGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const GRID_SIZE = 30;
  const TICK_INTERVAL = 150;
  const MAX_DURATION = 60000;

  room.gameState.startGameTime = Date.now();

  const gameLoop = setInterval(() => {
    const state = room.gameState;
    if (!state) {
      clearInterval(gameLoop);
      return;
    }

    const elapsed = Date.now() - state.startGameTime;
    const timeLeft = Math.max(0, Math.ceil((MAX_DURATION - elapsed) / 1000));

    // Move each alive snake
    for (const playerId in state.snakes) {
      const snake = state.snakes[playerId];
      if (!snake.alive) continue;

      snake.direction = snake.nextDirection;
      const head = snake.segments[0];
      let newX = head[0];
      let newY = head[1];

      if (snake.direction === "up") newY--;
      else if (snake.direction === "down") newY++;
      else if (snake.direction === "left") newX--;
      else if (snake.direction === "right") newX++;

      // Check wall collision
      if (newX < 0 || newX >= GRID_SIZE || newY < 0 || newY >= GRID_SIZE) {
        snake.alive = false;
        state.deathOrder.push({ id: playerId, name: snake.name, killer: "wall" });
        emitToRoom(roomCode, "snakeDeath", { id: playerId, name: snake.name, killer: "wall" });
        continue;
      }

      // Check self collision
      if (snake.segments.some(seg => seg[0] === newX && seg[1] === newY)) {
        snake.alive = false;
        state.deathOrder.push({ id: playerId, name: snake.name, killer: "self" });
        emitToRoom(roomCode, "snakeDeath", { id: playerId, name: snake.name, killer: "self" });
        continue;
      }

      // Check collision with other snakes
      let hitOther = false;
      for (const otherId in state.snakes) {
        if (otherId === playerId) continue;
        const other = state.snakes[otherId];
        if (other.segments.some(seg => seg[0] === newX && seg[1] === newY)) {
          snake.alive = false;
          const otherSnake = state.snakes[otherId];
          state.deathOrder.push({ id: playerId, name: snake.name, killer: otherSnake.name });
          emitToRoom(roomCode, "snakeDeath", { id: playerId, name: snake.name, killer: otherSnake.name });
          hitOther = true;
          break;
        }
      }
      if (hitOther) continue;

      // Move snake
      snake.segments.unshift([newX, newY]);

      // Check food collision
      let foodIndex = state.food.findIndex(f => f[0] === newX && f[1] === newY);
      if (foodIndex !== -1) {
        snake.foodEaten++;
        state.food.splice(foodIndex, 1);

        // Spawn new food
        let x, y;
        do {
          x = Math.floor(Math.random() * GRID_SIZE);
          y = Math.floor(Math.random() * GRID_SIZE);
        } while (
          state.snakes[playerId].segments.some(seg => seg[0] === x && seg[1] === y) ||
          Object.values(state.snakes).some(s => s.segments.some(seg => seg[0] === x && seg[1] === y)) ||
          state.food.some(f => f[0] === x && f[1] === y)
        );
        state.food.push([x, y]);
      } else {
        snake.segments.pop();
      }
    }

    // Emit state
    const aliveCount = Object.values(state.snakes).filter(s => s.alive).length;
    const snakeData = Object.values(state.snakes).map(s => ({
      id: s.id,
      name: s.name,
      color: s.color,
      segments: s.segments,
      alive: s.alive,
      foodEaten: s.foodEaten,
      dir: s.direction
    }));

    emitToRoom(roomCode, "snakeState", {
      snakes: snakeData,
      food: state.food,
      timeLeft,
      gridSize: GRID_SIZE
    });

    // Check end conditions
    if (aliveCount <= 1 || timeLeft <= 0) {
      clearInterval(gameLoop);
      endSnakeGame(roomCode);
    }
  }, TICK_INTERVAL);

  addTimer(roomCode, gameLoop);
}

function endSnakeGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const state = room.gameState;
  const scores = [];
  const alive = Object.values(state.snakes).filter(s => s.alive);

  // Position-based scoring
  const positions = [];
  alive.forEach(s => {
    positions.push({ id: s.id, name: s.name, foodEaten: s.foodEaten });
  });

  let positionScore = [15, 10, 6, 3, 1];
  for (let i = 0; i < state.deathOrder.length; i++) {
    const player = state.deathOrder[i];
    scores.push({
      id: player.id,
      name: player.name,
      score: positionScore[state.deathOrder.length - 1 - i] || 1,
      gained: positionScore[state.deathOrder.length - 1 - i] || 1
    });
  }

  for (let i = 0; i < positions.length; i++) {
    const scoreEntry = scores.find(s => s.id === positions[i].id);
    if (scoreEntry) {
      scoreEntry.score += positions[i].foodEaten;
      scoreEntry.gained += positions[i].foodEaten;
    } else {
      const pos = positionScore[i] || 1;
      scores.push({
        id: positions[i].id,
        name: positions[i].name,
        score: pos + positions[i].foodEaten,
        gained: pos + positions[i].foodEaten
      });
    }
  }

  // Ensure all players have scores
  room.players.forEach(p => {
    if (!scores.find(s => s.id === p.id)) {
      scores.push({ id: p.id, name: p.name, score: 0, gained: 0 });
    }
  });

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

function handleSnakeDir(roomCode, playerId, dir) {
  const room = getRoom(roomCode);
  if (!room || !room.gameState) return;

  const snake = room.gameState.snakes[playerId];
  if (!snake) return;

  // Prevent reversing direction
  if ((snake.direction === "left" && dir === "right") ||
      (snake.direction === "right" && dir === "left") ||
      (snake.direction === "up" && dir === "down") ||
      (snake.direction === "down" && dir === "up")) {
    return;
  }

  snake.nextDirection = dir;
}

// ============================================================================
// GAME: MINI RACERS
// ============================================================================

function startRacers(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "racers";

  const racers = {};
  const CENTER_X = 400, CENTER_Y = 300;
  const INNER_RADIUS = 130, OUTER_RADIUS = 250;

  room.players.forEach((player, idx) => {
    const angle = -Math.PI / 2 + (idx * Math.PI / 3);
    const radius = 210;
    racers[player.id] = {
      id: player.id,
      name: player.name,
      color: player.color,
      x: CENTER_X + Math.cos(angle) * radius,
      y: CENTER_Y + Math.sin(angle) * radius,
      angle: angle,
      speed: 0,
      lap: 0,
      checkpoint: -1,
      finished: false,
      position: 0,
      input: { up: false, left: false, right: false }
    };
  });

  room.gameState = {
    racers,
    startTime: Date.now(),
    centerX: CENTER_X,
    centerY: CENTER_Y,
    innerRadius: INNER_RADIUS,
    outerRadius: OUTER_RADIUS
  };

  io.to(roomCode).emit("gameStarted", { gameType: "racers" });
  emitToRoom(roomCode, "racerCountdown", { count: 3 });

  let countDown = 2;
  const countdownTimer = setInterval(() => {
    if (countDown > 0) {
      emitToRoom(roomCode, "racerCountdown", { count: countDown });
      countDown--;
    } else {
      clearInterval(countdownTimer);
      startRacersGame(roomCode);
    }
  }, 1000);
  addTimer(roomCode, countdownTimer);
}

function startRacersGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const TICK_INTERVAL = 50;
  const MAX_DURATION = 75000;
  const CHECKPOINTS = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

  room.gameState.startGameTime = Date.now();
  let finishOrder = 0;

  const gameLoop = setInterval(() => {
    const state = room.gameState;
    if (!state) {
      clearInterval(gameLoop);
      return;
    }

    const elapsed = Date.now() - state.startGameTime;
    const timeLeft = Math.max(0, Math.ceil((MAX_DURATION - elapsed) / 1000));

    // Update racers
    for (const playerId in state.racers) {
      const racer = state.racers[playerId];
      if (racer.finished) continue;

      const input = racer.input;

      // Acceleration/friction
      if (input.up) {
        racer.speed = Math.min(racer.speed + 0.15, 4.5);
      } else {
        racer.speed *= 0.97;
      }

      // Turning
      const turnFactor = 0.045 * Math.max(0.3, Math.min(1, racer.speed / 2));
      if (input.left) racer.angle -= turnFactor;
      if (input.right) racer.angle += turnFactor;

      // Movement
      racer.x += Math.cos(racer.angle) * racer.speed;
      racer.y += Math.sin(racer.angle) * racer.speed;

      // Track boundary check
      const dist = Math.sqrt(Math.pow(racer.x - state.centerX, 2) + Math.pow(racer.y - state.centerY, 2));
      if (dist < state.innerRadius || dist > state.outerRadius) {
        racer.speed *= 0.92;

        // Push back toward center
        const angle = Math.atan2(racer.y - state.centerY, racer.x - state.centerX);
        const targetDist = (state.innerRadius + state.outerRadius) / 2;
        racer.x = state.centerX + Math.cos(angle) * targetDist;
        racer.y = state.centerY + Math.sin(angle) * targetDist;
      }

      // Checkpoint detection
      const currentAngle = Math.atan2(racer.y - state.centerY, racer.x - state.centerX);
      for (let i = 0; i < CHECKPOINTS.length; i++) {
        const checkAngle = CHECKPOINTS[i];
        const angleDiff = Math.abs(currentAngle - checkAngle);
        if (angleDiff < 0.3 || angleDiff > Math.PI * 2 - 0.3) {
          if (racer.checkpoint !== i) {
            racer.checkpoint = i;

            // Check if lap completed
            if (i === 0 && racer.checkpoint > 0) {
              racer.lap++;
              emitToRoom(roomCode, "racerLap", { id: racer.id, name: racer.name, lap: racer.lap });
              if (racer.lap >= 3) {
                racer.finished = true;
                racer.position = ++finishOrder;
                emitToRoom(roomCode, "racerFinish", { id: racer.id, name: racer.name, position: racer.position });
              }
            }
          }
        }
      }
    }

    // Emit state
    const racerData = Object.values(state.racers).map(r => ({
      id: r.id,
      name: r.name,
      color: r.color,
      x: r.x,
      y: r.y,
      angle: r.angle,
      speed: r.speed,
      lap: r.lap,
      checkpoint: r.checkpoint,
      finished: r.finished,
      position: r.position
    }));

    emitToRoom(roomCode, "racerState", {
      racers: racerData,
      timeLeft
    });

    // Check end condition
    if (timeLeft <= 0) {
      clearInterval(gameLoop);
      endRacersGame(roomCode);
    }
  }, TICK_INTERVAL);

  addTimer(roomCode, gameLoop);
}

function endRacersGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const state = room.gameState;
  const finished = Object.values(state.racers).filter(r => r.finished).sort((a, b) => a.position - b.position);
  const unfinished = Object.values(state.racers).filter(r => !r.finished);

  const scoreMap = { 1: 15, 2: 10, 3: 6, 4: 3 };
  const scores = [];

  finished.forEach(r => {
    scores.push({
      id: r.id,
      name: r.name,
      score: scoreMap[r.position] || 1,
      gained: scoreMap[r.position] || 1
    });
  });

  unfinished.forEach(r => {
    scores.push({
      id: r.id,
      name: r.name,
      score: 1,
      gained: 1
    });
  });

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

function handleRacerInput(roomCode, playerId, input) {
  const room = getRoom(roomCode);
  if (!room || !room.gameState) return;

  const racer = room.gameState.racers[playerId];
  if (!racer) return;

  racer.input = input;
}

// ============================================================================
// GAME: BUMPER ROYALE
// ============================================================================

function startBumper(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "bumper";

  const CENTER_X = 400, CENTER_Y = 300;
  const START_RADIUS = 150;

  const players = {};
  room.players.forEach((player, idx) => {
    const angle = (idx / room.players.length) * Math.PI * 2;
    players[player.id] = {
      id: player.id,
      name: player.name,
      color: player.color,
      x: CENTER_X + Math.cos(angle) * START_RADIUS,
      y: CENTER_Y + Math.sin(angle) * START_RADIUS,
      vx: 0,
      vy: 0,
      alive: true,
      dashCooldown: 0,
      input: { up: false, down: false, left: false, right: false, dash: false }
    };
  });

  room.gameState = {
    players,
    arenaRadius: 280,
    centerX: CENTER_X,
    centerY: CENTER_Y,
    startTime: Date.now(),
    shrinkStartTime: null
  };

  io.to(roomCode).emit("gameStarted", { gameType: "bumper" });
  emitToRoom(roomCode, "bumperCountdown", { count: 3 });

  let countDown = 2;
  const countdownTimer = setInterval(() => {
    if (countDown > 0) {
      emitToRoom(roomCode, "bumperCountdown", { count: countDown });
      countDown--;
    } else {
      clearInterval(countdownTimer);
      startBumperGame(roomCode);
    }
  }, 1000);
  addTimer(roomCode, countdownTimer);
}

function startBumperGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const TICK_INTERVAL = 33;
  const MAX_DURATION = 60000;
  const PLAYER_RADIUS = 18;
  const SHRINK_DELAY = 10000;
  const SHRINK_RATE = 0.8;

  room.gameState.startGameTime = Date.now();
  room.gameState.shrinkStartTime = Date.now() + SHRINK_DELAY;

  const gameLoop = setInterval(() => {
    const state = room.gameState;
    if (!state) {
      clearInterval(gameLoop);
      return;
    }

    const elapsed = Date.now() - state.startGameTime;
    const timeLeft = Math.max(0, Math.ceil((MAX_DURATION - elapsed) / 1000));

    // Update arena radius
    const shrinkElapsed = Math.max(0, Date.now() - state.shrinkStartTime);
    state.arenaRadius = Math.max(80, 280 - (shrinkElapsed * SHRINK_RATE / 1000));

    // Update players
    for (const playerId in state.players) {
      const player = state.players[playerId];
      if (!player.alive) continue;

      const input = player.input;

      // Movement
      let targetVx = 0, targetVy = 0;
      if (input.up) targetVy = -4;
      if (input.down) targetVy = 4;
      if (input.left) targetVx = -4;
      if (input.right) targetVx = 4;

      player.vx += (targetVx - player.vx) * 0.2;
      player.vy += (targetVy - player.vy) * 0.2;

      player.x += player.vx;
      player.y += player.vy;

      player.vx *= 0.92;
      player.vy *= 0.92;

      // Dash
      if (input.dash && player.dashCooldown <= 0) {
        const speed = Math.sqrt(player.vx * player.vx + player.vy * player.vy) || 1;
        const angle = Math.atan2(player.vy, player.vx) || 0;
        player.vx = Math.cos(angle) * 10;
        player.vy = Math.sin(angle) * 10;
        player.dashCooldown = 3000;
      }

      if (player.dashCooldown > 0) player.dashCooldown -= TICK_INTERVAL;

      // Arena collision
      const distToCenter = Math.sqrt(Math.pow(player.x - state.centerX, 2) + Math.pow(player.y - state.centerY, 2));
      if (distToCenter > state.arenaRadius) {
        player.alive = false;
        emitToRoom(roomCode, "bumperElim", { id: player.id, name: player.name, by: "arena" });
      }
    }

    // Player-player collisions
    const alive = Object.values(state.players).filter(p => p.alive);
    for (let i = 0; i < alive.length; i++) {
      for (let j = i + 1; j < alive.length; j++) {
        const p1 = alive[i];
        const p2 = alive[j];
        const dist = Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

        if (dist < PLAYER_RADIUS * 2) {
          const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
          const force = (PLAYER_RADIUS * 2 - dist) / 2;
          p1.vx -= Math.cos(angle) * force * 0.5;
          p1.vy -= Math.sin(angle) * force * 0.5;
          p2.vx += Math.cos(angle) * force * 0.5;
          p2.vy += Math.sin(angle) * force * 0.5;
        }
      }
    }

    // Emit state
    const playerData = Object.values(state.players).map(p => ({
      id: p.id,
      name: p.name,
      color: p.color,
      x: p.x,
      y: p.y,
      vx: p.vx,
      vy: p.vy,
      alive: p.alive,
      dashCooldown: Math.max(0, p.dashCooldown)
    }));

    emitToRoom(roomCode, "bumperState", {
      players: playerData,
      arenaRadius: state.arenaRadius,
      timeLeft
    });

    // Check end condition
    const aliveCount = alive.length;
    if (aliveCount <= 1 || timeLeft <= 0) {
      clearInterval(gameLoop);
      endBumperGame(roomCode);
    }
  }, TICK_INTERVAL);

  addTimer(roomCode, gameLoop);
}

function endBumperGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const state = room.gameState;
  const alive = Object.values(state.players).filter(p => p.alive);
  const dead = Object.values(state.players).filter(p => !p.alive);

  const scores = [];
  const scoreValues = [15, 10, 6, 3];

  alive.forEach((p, idx) => {
    scores.push({
      id: p.id,
      name: p.name,
      score: scoreValues[idx] || 1,
      gained: scoreValues[idx] || 1
    });
  });

  dead.forEach(p => {
    scores.push({
      id: p.id,
      name: p.name,
      score: 1,
      gained: 1
    });
  });

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

function handleBumperInput(roomCode, playerId, input) {
  const room = getRoom(roomCode);
  if (!room || !room.gameState) return;

  const player = room.gameState.players[playerId];
  if (!player) return;

  player.input = input;
}

// ============================================================================
// GAME: ASTEROID DODGE
// ============================================================================

function startAsteroid(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "asteroid";

  const players = {};
  room.players.forEach((player, idx) => {
    players[player.id] = {
      id: player.id,
      name: player.name,
      color: player.color,
      x: 400 + (idx - room.players.length / 2) * 40,
      alive: true,
      input: { left: false, right: false }
    };
  });

  room.gameState = {
    players,
    asteroids: new Map(),
    asteroidId: 0,
    alive: 0,
    startTime: Date.now(),
    spawnInterval: 400,
    lastSpawnTime: Date.now(),
    waveActive: false,
    waveEndTime: 0
  };

  io.to(roomCode).emit("gameStarted", { gameType: "asteroid" });
  emitToRoom(roomCode, "asteroidCountdown", { count: 3 });

  let countDown = 2;
  const countdownTimer = setInterval(() => {
    if (countDown > 0) {
      emitToRoom(roomCode, "asteroidCountdown", { count: countDown });
      countDown--;
    } else {
      clearInterval(countdownTimer);
      startAsteroidGame(roomCode);
    }
  }, 1000);
  addTimer(roomCode, countdownTimer);
}

function startAsteroidGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const TICK_INTERVAL = 50;
  const MAX_DURATION = 90000;
  const PLAYER_WIDTH = 24;
  const PLAYER_Y = 550;

  room.gameState.startGameTime = Date.now();

  const gameLoop = setInterval(() => {
    const state = room.gameState;
    if (!state) {
      clearInterval(gameLoop);
      return;
    }

    const elapsed = Date.now() - state.startGameTime;
    const timeLeft = Math.max(0, Math.ceil((MAX_DURATION - elapsed) / 1000));

    // Update player positions
    for (const playerId in state.players) {
      const player = state.players[playerId];
      if (!player.alive) continue;

      const input = player.input;
      if (input.left) player.x = Math.max(player.x - 5, PLAYER_WIDTH / 2);
      if (input.right) player.x = Math.min(player.x + 5, 800 - PLAYER_WIDTH / 2);
    }

    // Spawn asteroids
    const now = Date.now();
    const timeSinceLastSpawn = now - state.lastSpawnTime;
    const elapsedSeconds = (now - state.startGameTime) / 1000;

    // Increase spawn rate over time
    state.spawnInterval = Math.max(100, 400 - elapsedSeconds * 100);

    // Check for waves every 15 seconds
    if (Math.floor(elapsedSeconds) % 15 === 0 && !state.waveActive && elapsedSeconds > 0.5) {
      state.waveActive = true;
      state.waveEndTime = now + 2000;

      for (let i = 0; i < 10; i++) {
        const asteroidId = state.asteroidId++;
        state.asteroids.set(asteroidId, {
          id: asteroidId,
          x: Math.random() * 800,
          y: -30,
          radius: 10,
          speed: Math.random() * 3 + 3
        });
      }
    }

    if (state.waveActive && now > state.waveEndTime) {
      state.waveActive = false;
    }

    // Regular asteroid spawning
    if (!state.waveActive && timeSinceLastSpawn > state.spawnInterval) {
      const asteroidId = state.asteroidId++;
      state.asteroids.set(asteroidId, {
        id: asteroidId,
        x: Math.random() * 800,
        y: -30,
        radius: 10 + Math.random() * 20,
        speed: Math.random() * 3 + 2
      });
      state.lastSpawnTime = now;
    }

    // Update asteroids
    const toRemove = [];
    for (const [asteroidId, asteroid] of state.asteroids) {
      asteroid.y += asteroid.speed;

      if (asteroid.y > 630) {
        toRemove.push(asteroidId);
        continue;
      }

      // Check collision with players
      for (const playerId in state.players) {
        const player = state.players[playerId];
        if (!player.alive) continue;

        const dist = Math.sqrt(Math.pow(player.x - asteroid.x, 2) + Math.pow(PLAYER_Y - asteroid.y, 2));
        if (dist < asteroid.radius + PLAYER_WIDTH / 2) {
          player.alive = false;
          emitToRoom(roomCode, "asteroidDeath", { id: player.id, name: player.name });
          toRemove.push(asteroidId);
        }
      }
    }

    toRemove.forEach(id => state.asteroids.delete(id));

    // Emit state
    const playerData = Object.values(state.players).map(p => ({
      id: p.id,
      name: p.name,
      color: p.color,
      x: p.x,
      alive: p.alive
    }));

    const asteroidData = Array.from(state.asteroids.values()).map(a => ({
      id: a.id,
      x: a.x,
      y: a.y,
      radius: a.radius,
      speed: a.speed
    }));

    emitToRoom(roomCode, "asteroidState", {
      players: playerData,
      asteroids: asteroidData,
      timeLeft,
      wave: state.waveActive
    });

    const aliveCount = Object.values(state.players).filter(p => p.alive).length;
    if (aliveCount <= 1 || timeLeft <= 0) {
      clearInterval(gameLoop);
      endAsteroidGame(roomCode);
    }
  }, TICK_INTERVAL);

  addTimer(roomCode, gameLoop);
}

function endAsteroidGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const state = room.gameState;
  const alive = Object.values(state.players).filter(p => p.alive);
  const dead = Object.values(state.players).filter(p => !p.alive);

  const scores = [];
  const scoreValues = [15, 10, 6, 3];

  alive.forEach((p, idx) => {
    scores.push({
      id: p.id,
      name: p.name,
      score: scoreValues[idx] || 1,
      gained: scoreValues[idx] || 1
    });
  });

  dead.forEach(p => {
    scores.push({
      id: p.id,
      name: p.name,
      score: 1,
      gained: 1
    });
  });

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

function handleAsteroidInput(roomCode, playerId, input) {
  const room = getRoom(roomCode);
  if (!room || !room.gameState) return;

  const player = room.gameState.players[playerId];
  if (!player) return;

  player.input = input;
}

// ============================================================================
// GAME: TERRITORY WAR
// ============================================================================

function startTerritory(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "territory";

  const GRID_SIZE = 25;
  const grid = new Array(GRID_SIZE * GRID_SIZE).fill(-1);

  const startPositions = [
    [1, 1], [23, 1], [1, 23], [23, 23], [12, 1], [12, 23]
  ];

  const players = {};
  room.players.forEach((player, idx) => {
    const pos = startPositions[idx % startPositions.length];
    players[player.id] = {
      id: player.id,
      name: player.name,
      color: player.color,
      x: pos[0],
      y: pos[1],
      cells: 0,
      input: null
    };
  });

  room.gameState = {
    grid,
    players,
    gridSize: GRID_SIZE,
    startTime: Date.now()
  };

  io.to(roomCode).emit("gameStarted", { gameType: "territory" });
  emitToRoom(roomCode, "territoryCountdown", { count: 3 });

  let countDown = 2;
  const countdownTimer = setInterval(() => {
    if (countDown > 0) {
      emitToRoom(roomCode, "territoryCountdown", { count: countDown });
      countDown--;
    } else {
      clearInterval(countdownTimer);
      startTerritoryGame(roomCode);
    }
  }, 1000);
  addTimer(roomCode, countdownTimer);
}

function startTerritoryGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const TICK_INTERVAL = 150;
  const MAX_DURATION = 60000;

  room.gameState.startGameTime = Date.now();

  const gameLoop = setInterval(() => {
    const state = room.gameState;
    if (!state) {
      clearInterval(gameLoop);
      return;
    }

    const elapsed = Date.now() - state.startGameTime;
    const timeLeft = Math.max(0, Math.ceil((MAX_DURATION - elapsed) / 1000));

    const GRID_SIZE = state.gridSize;

    // Move players
    const occupiedPositions = new Set();
    for (const playerId in state.players) {
      const player = state.players[playerId];
      const input = player.input;

      if (input) {
        let newX = player.x;
        let newY = player.y;

        if (input === "up") newY--;
        else if (input === "down") newY++;
        else if (input === "left") newX--;
        else if (input === "right") newX++;

        // Bounds check
        if (newX >= 0 && newX < GRID_SIZE && newY >= 0 && newY < GRID_SIZE) {
          // Collision check
          const posKey = `${newX},${newY}`;
          if (!occupiedPositions.has(posKey)) {
            player.x = newX;
            player.y = newY;
            occupiedPositions.add(posKey);
          }
        }
      } else {
        occupiedPositions.add(`${player.x},${player.y}`);
      }

      // Paint cell
      const idx = player.y * GRID_SIZE + player.x;
      const playerIdx = room.players.findIndex(p => p.id === playerId);
      state.grid[idx] = playerIdx;
    }

    // Count cells
    for (const playerId in state.players) {
      const playerIdx = room.players.findIndex(p => p.id === playerId);
      const cellCount = state.grid.filter(cell => cell === playerIdx).length;
      state.players[playerId].cells = cellCount;
    }

    // Emit state
    const playerData = Object.values(state.players).map(p => ({
      id: p.id,
      name: p.name,
      color: p.color,
      x: p.x,
      y: p.y,
      cells: p.cells
    }));

    emitToRoom(roomCode, "territoryState", {
      grid: state.grid,
      players: playerData,
      timeLeft
    });

    if (timeLeft <= 0) {
      clearInterval(gameLoop);
      endTerritoryGame(roomCode);
    }
  }, TICK_INTERVAL);

  addTimer(roomCode, gameLoop);
}

function endTerritoryGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const state = room.gameState;
  const GRID_SIZE = state.gridSize;
  const scores = [];

  // Calculate scores
  room.players.forEach((player, playerIdx) => {
    const cellCount = state.grid.filter(cell => cell === playerIdx).length;
    const baseScore = cellCount + Math.floor(cellCount / 10);
    scores.push({
      id: player.id,
      name: player.name,
      score: baseScore,
      gained: baseScore
    });
  });

  // Sort by score for ranking bonus
  const sorted = [...scores].sort((a, b) => b.score - a.score);
  const positionBonus = [15, 10, 6, 3, 1];
  sorted.forEach((s, idx) => {
    const original = scores.find(sc => sc.id === s.id);
    if (original) {
      const bonus = positionBonus[idx] || 1;
      original.gained += bonus;
      original.score += bonus;
    }
  });

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

function handleTerritoryDir(roomCode, playerId, dir) {
  const room = getRoom(roomCode);
  if (!room || !room.gameState) return;

  const player = room.gameState.players[playerId];
  if (!player) return;

  player.input = dir;
}

// ============================================================================
// GAME: ICE BREAKER
// ============================================================================

function startIce(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  room.currentGame = "ice";

  const GRID_SIZE = 13;
  const TOTAL_TILES = GRID_SIZE * GRID_SIZE;
  const tiles = new Array(TOTAL_TILES).fill(1);

  const startPositions = [
    [3, 3], [9, 9], [3, 9], [9, 3], [6, 6], [6, 3]
  ];

  const players = {};
  room.players.forEach((player, idx) => {
    const pos = startPositions[idx % startPositions.length];
    players[player.id] = {
      id: player.id,
      name: player.name,
      color: player.color,
      x: pos[0],
      y: pos[1],
      alive: true,
      input: null
    };
  });

  room.gameState = {
    tiles,
    players,
    gridSize: GRID_SIZE,
    crackingTiles: new Map(),
    frozenTiles: new Set(),
    startTime: Date.now(),
    startProtectionEndTime: Date.now() + 3000,
    frozenStartTiles: new Set()
  };

  // Mark all starting positions as protected
  room.players.forEach((player, idx) => {
    const pos = startPositions[idx % startPositions.length];
    room.gameState.frozenStartTiles.add(`${pos[0]},${pos[1]}`);
  });

  io.to(roomCode).emit("gameStarted", { gameType: "ice" });
  emitToRoom(roomCode, "iceCountdown", { count: 3 });

  let countDown = 2;
  const countdownTimer = setInterval(() => {
    if (countDown > 0) {
      emitToRoom(roomCode, "iceCountdown", { count: countDown });
      countDown--;
    } else {
      clearInterval(countdownTimer);
      startIceGame(roomCode);
    }
  }, 1000);
  addTimer(roomCode, countdownTimer);
}

function startIceGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const TICK_INTERVAL = 250;
  const MAX_DURATION = 75000;
  const CRACK_TIME = 1500;

  room.gameState.startGameTime = Date.now();

  const gameLoop = setInterval(() => {
    const state = room.gameState;
    if (!state) {
      clearInterval(gameLoop);
      return;
    }

    const elapsed = Date.now() - state.startGameTime;
    const timeLeft = Math.max(0, Math.ceil((MAX_DURATION - elapsed) / 1000));
    const GRID_SIZE = state.gridSize;

    // Check for frozen tile waves
    if (Math.floor(elapsed / 20000) > Math.floor((elapsed - TICK_INTERVAL) / 20000)) {
      const toFreeze = [];
      let count = 0;
      while (count < 3) {
        const idx = Math.floor(Math.random() * (GRID_SIZE * GRID_SIZE));
        if (!state.frozenTiles.has(idx) && !state.frozenStartTiles.has(`${idx % GRID_SIZE},${Math.floor(idx / GRID_SIZE)}`)) {
          toFreeze.push(idx);
          count++;
        }
      }
      toFreeze.forEach(idx => {
        state.frozenTiles.add(idx);
        state.tiles[idx] = 3;
      });

      const positions = toFreeze.map(idx => ({
        x: idx % GRID_SIZE,
        y: Math.floor(idx / GRID_SIZE)
      }));
      emitToRoom(roomCode, "iceFrozen", { positions });
    }

    // Process cracking tiles
    const now = Date.now();
    const toDelete = [];
    for (const [tileIdx, crackStartTime] of state.crackingTiles) {
      if (now - crackStartTime > CRACK_TIME) {
        state.tiles[tileIdx] = 0;
        toDelete.push(tileIdx);

        // Check if player is on this tile
        for (const playerId in state.players) {
          const player = state.players[playerId];
          if (player.x + player.y * GRID_SIZE === tileIdx) {
            player.alive = false;
            emitToRoom(roomCode, "iceDeath", { id: player.id, name: player.name });
          }
        }
      }
    }
    toDelete.forEach(idx => state.crackingTiles.delete(idx));

    // Move players
    for (const playerId in state.players) {
      const player = state.players[playerId];
      if (!player.alive) continue;

      const input = player.input;
      if (!input) continue;

      let newX = player.x;
      let newY = player.y;

      if (input === "up") newY--;
      else if (input === "down") newY++;
      else if (input === "left") newX--;
      else if (input === "right") newX++;

      // Bounds check
      if (newX < 0 || newX >= GRID_SIZE || newY < 0 || newY >= GRID_SIZE) {
        continue;
      }

      const newIdx = newY * GRID_SIZE + newX;
      const oldIdx = player.y * GRID_SIZE + player.x;

      // Check if new tile is a hole
      if (state.tiles[newIdx] === 0) {
        continue;
      }

      // Check if new tile is cracking and we step on it
      if (state.tiles[newIdx] === 2) {
        player.alive = false;
        state.tiles[newIdx] = 0;
        emitToRoom(roomCode, "iceDeath", { id: player.id, name: player.name });
        continue;
      }

      // Mark old tile as cracking (unless it's start protected or frozen)
      if (!state.frozenStartTiles.has(`${player.x},${player.y}`) && !state.frozenTiles.has(oldIdx)) {
        if (state.tiles[oldIdx] !== 0 && state.tiles[oldIdx] !== 3) {
          state.tiles[oldIdx] = 2;
          state.crackingTiles.set(oldIdx, now);
        }
      }

      player.x = newX;
      player.y = newY;
    }

    // Emit state
    const playerData = Object.values(state.players).map(p => ({
      id: p.id,
      name: p.name,
      color: p.color,
      x: p.x,
      y: p.y,
      alive: p.alive
    }));

    emitToRoom(roomCode, "iceState", {
      tiles: state.tiles,
      players: playerData,
      timeLeft,
      gridSize: GRID_SIZE
    });

    const aliveCount = Object.values(state.players).filter(p => p.alive).length;
    if (aliveCount <= 1 || timeLeft <= 0) {
      clearInterval(gameLoop);
      endIceGame(roomCode);
    }
  }, TICK_INTERVAL);

  addTimer(roomCode, gameLoop);
}

function endIceGame(roomCode) {
  const room = getRoom(roomCode);
  if (!room) return;

  const state = room.gameState;
  const alive = Object.values(state.players).filter(p => p.alive);
  const dead = Object.values(state.players).filter(p => !p.alive);

  const scores = [];
  const scoreValues = [15, 10, 6, 3];

  alive.forEach((p, idx) => {
    scores.push({
      id: p.id,
      name: p.name,
      score: scoreValues[idx] || 1,
      gained: scoreValues[idx] || 1
    });
  });

  dead.forEach(p => {
    scores.push({
      id: p.id,
      name: p.name,
      score: 1,
      gained: 1
    });
  });

  room.players.forEach(p => {
    const gained = scores.find(s => s.id === p.id);
    if (gained) p.score += gained.gained;
  });

  room.currentGame = null;
  room.gameState = null;

  emitToRoom(roomCode, "gameEnd", { scores });
}

function handleIceDir(roomCode, playerId, dir) {
  const room = getRoom(roomCode);
  if (!room || !room.gameState) return;

  const player = room.gameState.players[playerId];
  if (!player) return;

  player.input = dir;
}

// ============================================================================
// SOCKET.IO HANDLERS
// ============================================================================

io.on('connection', (socket) => {
  console.log(`[${socket.id}] Connected`);

  // Lobby
  socket.on('createRoom', ({ playerName }) => {
    const room = createRoom(socket.id, playerName);
    playerRooms.set(socket.id, room.code);
    socket.join(room.code);

    io.to(room.code).emit('roomCreated', {
      roomCode: room.code,
      players: room.players,
      hostId: room.host
    });

    console.log(`[${socket.id}] Created room ${room.code}`);
  });

  socket.on('joinRoom', ({ roomCode, playerName }) => {
    const room = getRoom(roomCode);

    if (!room) {
      socket.emit('error', { message: 'Room not found' });
      return;
    }

    if (room.players.length >= 6) {
      socket.emit('error', { message: 'Room is full' });
      return;
    }

    if (!addPlayerToRoom(roomCode, socket.id, playerName)) {
      socket.emit('error', { message: 'Could not join room' });
      return;
    }

    socket.join(roomCode);

    io.to(roomCode).emit('roomUpdate', {
      players: room.players,
      hostId: room.host
    });

    console.log(`[${socket.id}] Joined room ${roomCode}`);
  });

  socket.on('startGame', ({ gameType }) => {
    const roomCode = playerRooms.get(socket.id);
    const room = getRoom(roomCode);

    if (!room || room.host !== socket.id) {
      socket.emit('error', { message: 'Only host can start game' });
      return;
    }

    clearRoomTimers(roomCode);

    switch (gameType) {
      case 'trivia':
        startTrivia(roomCode);
        break;
      case 'reaction':
        startReaction(roomCode);
        break;
      case 'memory':
        startMemory(roomCode);
        break;
      case 'imposter':
        startImposter(roomCode);
        break;
      case 'charades':
        startCharades(roomCode);
        break;
      case 'fakeartist':
        startFakeArtist(roomCode);
        break;
      case 'pixel':
        startPixel(roomCode);
        break;
      case 'snake':
        startSnake(roomCode);
        break;
      case 'racers':
        startRacers(roomCode);
        break;
      case 'bumper':
        startBumper(roomCode);
        break;
      case 'asteroid':
        startAsteroid(roomCode);
        break;
      case 'territory':
        startTerritory(roomCode);
        break;
      case 'ice':
        startIce(roomCode);
        break;
      default:
        socket.emit('error', { message: 'Unknown game type' });
    }
  });

  // Trivia
  socket.on('triviaAnswer', ({ optionIndex }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleTriviaAnswer(roomCode, socket.id, optionIndex);
  });

  // Reaction
  socket.on('reactionClick', () => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleReactionClick(roomCode, socket.id);
  });

  // Memory
  socket.on('memoryInput', ({ colors }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleMemoryInput(roomCode, socket.id, colors);
  });

  // Imposter
  socket.on('imposterClue', ({ clue }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleImposterClue(roomCode, socket.id, clue);
  });

  socket.on('imposterVote', ({ targetId }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleImposterVote(roomCode, socket.id, targetId);
  });

  // Charades
  socket.on('charadesEmoji', ({ text }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleCharadesEmoji(roomCode, socket.id, text);
  });

  socket.on('charadesGuess', ({ guess }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleCharadesGuess(roomCode, socket.id, guess);
  });

  // Fake Artist
  socket.on('fakeArtistStroke', ({ points }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleFakeArtistStroke(roomCode, socket.id, points);
  });

  socket.on('fakeArtistVote', ({ targetId }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleFakeArtistVote(roomCode, socket.id, targetId);
  });

  socket.on('fakeArtistPromptGuess', ({ guess }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleFakeArtistPromptGuess(roomCode, socket.id, guess);
  });

  // Pixel Art
  socket.on('pixelSubmit', ({ grid }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handlePixelSubmit(roomCode, socket.id, grid);
  });

  socket.on('pixelVote', ({ artworkIndex }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handlePixelVote(roomCode, socket.id, artworkIndex);
  });

  // Snake Arena
  socket.on('snakeDir', ({ dir }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleSnakeDir(roomCode, socket.id, dir);
  });

  // Mini Racers
  socket.on('racerInput', ({ up, left, right }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleRacerInput(roomCode, socket.id, { up, left, right });
  });

  // Bumper Royale
  socket.on('bumperInput', ({ up, down, left, right, dash }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleBumperInput(roomCode, socket.id, { up, down, left, right, dash });
  });

  // Asteroid Dodge
  socket.on('asteroidInput', ({ left, right }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleAsteroidInput(roomCode, socket.id, { left, right });
  });

  // Territory War
  socket.on('territoryDir', ({ dir }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleTerritoryDir(roomCode, socket.id, dir);
  });

  // Ice Breaker
  socket.on('iceDir', ({ dir }) => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) handleIceDir(roomCode, socket.id, dir);
  });

  // Disconnect
  socket.on('disconnect', () => {
    const roomCode = playerRooms.get(socket.id);
    if (roomCode) {
      const room = getRoom(roomCode);
      if (room) {
        removePlayerFromRoom(roomCode, socket.id);

        if (room.players.length > 0) {
          io.to(roomCode).emit('roomUpdate', {
            players: room.players,
            hostId: room.host
          });
        } else {
          deleteRoom(roomCode);
        }
      }
    }
    playerRooms.delete(socket.id);
    console.log(`[${socket.id}] Disconnected`);
  });
});

// ============================================================================
// START SERVER
// ============================================================================

server.listen(PORT, () => {
  console.log(`Friday Game Night server running on port ${PORT}`);
});
