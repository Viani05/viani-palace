import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Lock, Trophy, Star, User, LogOut, RotateCcw, Zap, Target, Brain, Gamepad2, Award, Crown, Clock } from 'lucide-react';

const AdvancedPuzzleSuite = () => {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('menu'); // menu, levels, game
  const [selectedGame, setSelectedGame] = useState(null);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [gameProgress, setGameProgress] = useState({
    tetris: Array(10).fill(false),
    maze: Array(10).fill(false),
    word: Array(10).fill(false)
  });

  // Login Component with Enhanced UI
  const LoginPage = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
      if (formData.username.trim() && formData.password.trim()) {
        setIsLoading(true);
        // Simulate loading
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUser({ 
          username: formData.username, 
          totalScore: 0,
          achievements: [],
          playTime: 0
        });
        setIsLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>

        <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl p-10 w-full max-w-md shadow-2xl border border-white/20">
          <div className="text-center mb-10">
            <div className="w-24 h-24 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
              <Brain className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-3">
              Viani Palace
            </h1>
            <p className="text-white/80 text-lg">Challenge Your Intelligence</p>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-white/90 mb-3 font-semibold">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="w-full bg-white/5 border border-white/20 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your username"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-white/90 mb-3 font-semibold">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-white/5 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
                placeholder="Enter your password"
              />
            </div>
            
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-4 rounded-2xl hover:from-purple-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Entering...
                </div>
              ) : (
                'Enter Viani Palace'
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Game Menu
  const GameMenu = () => {
    const games = [
      {
        id: 'tetris',
        name: 'Block Master',
        description: 'Strategic block placement puzzle',
        icon: Gamepad2,
        gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
        bgGradient: 'from-emerald-900/20 to-cyan-900/20',
        completedLevels: gameProgress.tetris.filter(Boolean).length,
        difficulty: 'Medium'
      },
      {
        id: 'maze',
        name: 'Labyrinth Quest',
        description: 'Navigate through complex mazes',
        icon: Target,
        gradient: 'from-orange-500 via-red-500 to-pink-500',
        bgGradient: 'from-orange-900/20 to-pink-900/20',
        completedLevels: gameProgress.maze.filter(Boolean).length,
        difficulty: 'Hard'
      },
      {
        id: 'word',
        name: 'Word Cipher',
        description: 'Decode and create word puzzles',
        icon: Zap,
        gradient: 'from-violet-500 via-purple-500 to-indigo-500',
        bgGradient: 'from-violet-900/20 to-indigo-900/20',
        completedLevels: gameProgress.word.filter(Boolean).length,
        difficulty: 'Easy'
      }
    ];

    const totalCompleted = Object.values(gameProgress).flat().filter(Boolean).length;
    const totalLevels = 30;
    const progressPercentage = (totalCompleted / totalLevels) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 p-8">
          {/* Header */}
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
                  Welcome, {user.username}!
                </h1>
                <div className="flex items-center space-x-6 text-white/70">
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                    <span>Progress: {totalCompleted}/{totalLevels}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Crown className="w-5 h-5 text-purple-400" />
                    <span>Master Level</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 border border-white/10">
                  <div className="w-16 h-16 relative">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/20"/>
                      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" strokeDasharray={`${progressPercentage * 1.76} 176`} className="text-purple-400"/>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-bold text-white">{Math.round(progressPercentage)}%</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setUser(null)}
                  className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-6 py-3 rounded-2xl transition-all duration-300 border border-red-500/20 hover:border-red-500/40"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Game Cards */}
            <div className="grid lg:grid-cols-3 gap-8">
              {games.map((game) => {
                const IconComponent = game.icon;
                const masteryLevel = Math.floor(game.completedLevels / 2);
                
                return (
                  <div
                    key={game.id}
                    className={`group relative bg-gradient-to-br ${game.bgGradient} backdrop-blur-2xl rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 transform hover:scale-105 cursor-pointer overflow-hidden`}
                    onClick={() => {
                      setSelectedGame(game.id);
                      setCurrentView('levels');
                    }}
                  >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-5">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                    </div>

                    <div className="relative z-10">
                      <div className={`w-20 h-20 bg-gradient-to-r ${game.gradient} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                        <IconComponent className="w-10 h-10 text-white" />
                      </div>
                      
                      <h3 className="text-3xl font-bold text-white mb-3">{game.name}</h3>
                      <p className="text-white/70 mb-6 text-lg">{game.description}</p>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-white/60">Difficulty</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            game.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                            game.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {game.difficulty}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-white/60">Completed</span>
                          <span className="text-white font-semibold">{game.completedLevels}/10</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-white/60">Mastery</span>
                          <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${i < masteryLevel ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`}
                              />
                            ))}
                          </div>
                        </div>
                        
                        <div className="w-full bg-white/10 rounded-full h-2 mt-4">
                          <div 
                            className={`bg-gradient-to-r ${game.gradient} h-2 rounded-full transition-all duration-300`}
                            style={{ width: `${(game.completedLevels / 10) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Level Selection with Enhanced UI
  const LevelSelection = ({ gameId }) => {
    const gameNames = {
      tetris: 'Block Master',
      maze: 'Labyrinth Quest', 
      word: 'Word Cipher'
    };

    const gameColors = {
      tetris: { gradient: 'from-emerald-500 to-cyan-500', bg: 'from-emerald-900/20 to-cyan-900/20' },
      maze: { gradient: 'from-orange-500 to-pink-500', bg: 'from-orange-900/20 to-pink-900/20' },
      word: { gradient: 'from-violet-500 to-indigo-500', bg: 'from-violet-900/20 to-indigo-900/20' }
    };

    return (
      <div className={`min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800`}>
        <div className="p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-white mb-2">{gameNames[gameId]}</h2>
                <p className="text-white/60 text-lg">Choose your challenge level</p>
              </div>
              <button
                onClick={() => setCurrentView('menu')}
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl transition-all duration-300 font-semibold"
              >
                Back to Menu
              </button>
            </div>

            <div className="grid grid-cols-5 gap-6">
              {Array.from({ length: 10 }, (_, i) => {
                const levelNum = i + 1;
                const isCompleted = gameProgress[gameId][i];
                const isUnlocked = true; // All levels are now unlocked

                return (
                  <button
                    key={levelNum}
                    onClick={() => {
                      if (isUnlocked) {
                        setCurrentLevel(levelNum);
                        setCurrentView('game');
                      }
                    }}
                    disabled={!isUnlocked}
                    className={`relative group aspect-square rounded-3xl border-2 transition-all duration-500 overflow-hidden ${
                      isCompleted
                        ? `bg-gradient-to-br ${gameColors[gameId].gradient} border-white/30 text-white shadow-xl`
                        : isUnlocked
                        ? 'bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/40 hover:scale-110'
                        : 'bg-gray-500/10 border-gray-500/20 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      {isCompleted ? (
                        <div className="text-center">
                          <Trophy className="w-8 h-8 mx-auto mb-2" />
                          <span className="text-sm font-bold">{levelNum}</span>
                        </div>
                      ) : isUnlocked ? (
                        <div className="text-center">
                          <span className="text-2xl font-bold">{levelNum}</span>
                        </div>
                      ) : (
                        <Lock className="w-8 h-8" />
                      )}
                    </div>
                    
                    {isUnlocked && !isCompleted && (
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-white/10 to-white/5 transition-opacity duration-300"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Tetris-like Block Puzzle
  const BlockMasterGame = ({ level, onComplete, onBack }) => {
    const [grid, setGrid] = useState(Array(10).fill().map(() => Array(10).fill(0)));
    const [currentPiece, setCurrentPiece] = useState(null);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60 + level * 10);
    const [gameOver, setGameOver] = useState(false);

    const pieces = [
      [[1,1,1,1]], // I-piece
      [[1,1],[1,1]], // O-piece
      [[0,1,0],[1,1,1]], // T-piece
      [[1,0,0],[1,1,1]], // L-piece
      [[0,0,1],[1,1,1]], // J-piece
    ];

    useEffect(() => {
      if (timeLeft > 0 && !gameOver) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      } else if (timeLeft === 0) {
        setGameOver(true);
      }
    }, [timeLeft, gameOver]);

    useEffect(() => {
      generateNewPiece();
    }, []);

    const generateNewPiece = () => {
      const piece = pieces[Math.floor(Math.random() * pieces.length)];
      setCurrentPiece({
        shape: piece,
        x: Math.floor((10 - piece[0].length) / 2),
        y: 0,
        color: Math.floor(Math.random() * 6) + 1
      });
    };

    const placePiece = (x, y) => {
      if (!currentPiece || gameOver) return;

      const newGrid = [...grid];
      let canPlace = true;

      // Check if piece can be placed
      for (let py = 0; py < currentPiece.shape.length; py++) {
        for (let px = 0; px < currentPiece.shape[py].length; px++) {
          if (currentPiece.shape[py][px]) {
            const newX = x + px;
            const newY = y + py;
            if (newX < 0 || newX >= 10 || newY < 0 || newY >= 10 || newGrid[newY][newX]) {
              canPlace = false;
              break;
            }
          }
        }
        if (!canPlace) break;
      }

      if (canPlace) {
        // Place the piece
        for (let py = 0; py < currentPiece.shape.length; py++) {
          for (let px = 0; px < currentPiece.shape[py].length; px++) {
            if (currentPiece.shape[py][px]) {
              newGrid[y + py][x + px] = currentPiece.color;
            }
          }
        }

        setGrid(newGrid);
        setScore(score + 10);
        generateNewPiece();

        // Check for completed lines
        checkLines(newGrid);
      }
    };

    const checkLines = (currentGrid) => {
      let newGrid = [...currentGrid];
      let linesCleared = 0;

      for (let y = 0; y < 10; y++) {
        if (newGrid[y].every(cell => cell !== 0)) {
          newGrid.splice(y, 1);
          newGrid.unshift(Array(10).fill(0));
          linesCleared++;
        }
      }

      if (linesCleared > 0) {
        setGrid(newGrid);
        setScore(score + linesCleared * 100);
      }

      // Check win condition
      if (score >= level * 500) {
        onComplete();
      }
    };

    const getCellColor = (value) => {
      const colors = [
        'bg-slate-800',
        'bg-red-500',
        'bg-blue-500', 
        'bg-green-500',
        'bg-yellow-500',
        'bg-purple-500',
        'bg-pink-500'
      ];
      return colors[value] || 'bg-slate-800';
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Block Master - Level {level}</h2>
              <div className="flex space-x-6 text-white/70">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5" />
                  <span>Score: {score}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>Time: {timeLeft}s</span>
                </div>
              </div>
            </div>
            <button
              onClick={onBack}
              className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-2xl transition-all duration-300"
            >
              Back
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
            <div className="grid grid-cols-10 gap-1 max-w-md mx-auto">
              {grid.map((row, y) =>
                row.map((cell, x) => (
                  <button
                    key={`${x}-${y}`}
                    onClick={() => placePiece(x, y)}
                    className={`aspect-square rounded ${getCellColor(cell)} border border-white/20 transition-all duration-200 hover:scale-105`}
                  />
                ))
              )}
            </div>

            {gameOver && (
              <div className="mt-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">Game Over!</h3>
                <p className="text-white/70 mb-6">Final Score: {score}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-8 py-3 rounded-2xl font-bold hover:from-emerald-600 hover:to-cyan-600 transition-all duration-300"
                >
                  Play Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Maze Navigation Game
  const MazeGame = ({ level, onComplete, onBack }) => {
    const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 });
    const [maze, setMaze] = useState([]);
    const [moves, setMoves] = useState(0);
    const [timeLeft, setTimeLeft] = useState(120 + level * 15);

    const mazeSize = Math.min(10 + level, 15);

    useEffect(() => {
      generateMaze();
    }, [level]);

    useEffect(() => {
      if (timeLeft > 0) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      }
    }, [timeLeft]);

    const generateMaze = () => {
      const newMaze = Array(mazeSize).fill().map(() => Array(mazeSize).fill(1));
      
      // Simple maze generation
      for (let y = 1; y < mazeSize - 1; y += 2) {
        for (let x = 1; x < mazeSize - 1; x += 2) {
          newMaze[y][x] = 0;
          
          if (Math.random() > 0.3) {
            const directions = [[0, 2], [2, 0], [0, -2], [-2, 0]];
            const dir = directions[Math.floor(Math.random() * directions.length)];
            const newY = y + dir[1];
            const newX = x + dir[0];
            
            if (newY > 0 && newY < mazeSize - 1 && newX > 0 && newX < mazeSize - 1) {
              newMaze[y + dir[1]/2][x + dir[0]/2] = 0;
              newMaze[newY][newX] = 0;
            }
          }
        }
      }

      // Set start and end
      newMaze[1][1] = 2; // Start
      newMaze[mazeSize - 2][mazeSize - 2] = 3; // End
      
      setMaze(newMaze);
      setPlayerPos({ x: 1, y: 1 });
      setMoves(0);
    };

    const movePlayer = (dx, dy) => {
      const newX = playerPos.x + dx;
      const newY = playerPos.y + dy;

      if (newX >= 0 && newX < mazeSize && newY >= 0 && newY < mazeSize && maze[newY][newX] !== 1) {
        setPlayerPos({ x: newX, y: newY });
        setMoves(moves + 1);

        if (maze[newY][newX] === 3) {
          onComplete();
        }
      }
    };

    useEffect(() => {
      const handleKeyPress = (e) => {
        switch(e.key) {
          case 'ArrowUp': movePlayer(0, -1); break;
          case 'ArrowDown': movePlayer(0, 1); break;
          case 'ArrowLeft': movePlayer(-1, 0); break;
          case 'ArrowRight': movePlayer(1, 0); break;
        }
      };

      window.addEventListener('keydown', handleKeyPress);
      return () => window.removeEventListener('keydown', handleKeyPress);
    }, [playerPos, maze]);

    const getCellStyle = (cell, x, y) => {
      if (x === playerPos.x && y === playerPos.y) {
        return 'bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-lg';
      }
      
      switch(cell) {
        case 0: return 'bg-slate-700'; // Path
        case 1: return 'bg-slate-900 border border-slate-800'; // Wall
        case 2: return 'bg-gradient-to-r from-green-400 to-emerald-500'; // Start
        case 3: return 'bg-gradient-to-r from-yellow-400 to-orange-500'; // End
        default: return 'bg-slate-800';
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-pink-900 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Labyrinth Quest - Level {level}</h2>
              <div className="flex space-x-6 text-white/70">
                <div className="flex items-center space-x-2">
                  <Target className="w-5 h-5" />
                  <span>Moves: {moves}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>Time: {timeLeft}s</span>
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={generateMaze}
                className="flex items-center space-x-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 px-4 py-2 rounded-xl transition-all duration-300"
              >
                <RotateCcw className="w-4 h-4" />
                <span>New Maze</span>
              </button>
              <button
                onClick={onBack}
                className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl transition-all duration-300"
              >
                Back
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
            <div 
              className="grid gap-1 mx-auto max-w-2xl"
              style={{ gridTemplateColumns: `repeat(${mazeSize}, 1fr)` }}
            >
              {maze.map((row, y) =>
                row.map((cell, x) => (
                  <div
                    key={`${x}-${y}`}
                    className={`aspect-square ${getCellStyle(cell, x, y)} transition-all duration-200`}
                  />
                ))
              )}
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-white/70 mb-4">Use arrow keys to navigate</p>
              <div className="grid grid-cols-3 gap-2 max-w-32 mx-auto">
                <div></div>
                <button
                  onClick={() => movePlayer(0, -1)}
                  className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-xl transition-all duration-300"
                >
                  ↑
                </button>
                <div></div>
                <button
                  onClick={() => movePlayer(-1, 0)}
                  className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-xl transition-all duration-300"
                >
                  ←
                </button>
                <div></div>
                <button
                  onClick={() => movePlayer(1, 0)}
                  className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-xl transition-all duration-300"
                >
                  →
                </button>
                <div></div>
                <button
                  onClick={() => movePlayer(0, 1)}
                  className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-xl transition-all duration-300"
                >
                  ↓
                </button>
                <div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Word Cipher Game
  const WordCipherGame = ({ level, onComplete, onBack }) => {
    const [targetWord, setTargetWord] = useState('');
    const [scrambledWord, setScrambledWord] = useState('');
    const [userInput, setUserInput] = useState('');
    const [hint, setHint] = useState('');
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(90 + level * 10);
    const [wordsCompleted, setWordsCompleted] = useState(0);

    const wordSets = [
      { word: 'PUZZLE', hint: 'A game or problem designed to test ingenuity' },
      { word: 'MYSTERY', hint: 'Something that is difficult to understand' },
      { word: 'CHALLENGE', hint: 'A demanding task or situation' },
      { word: 'ADVENTURE', hint: 'An exciting or unusual experience' },
      { word: 'DISCOVERY', hint: 'The action of finding something new' },
      { word: 'SOLUTION', hint: 'A means of solving a problem' },
      { word: 'CREATIVE', hint: 'Relating to imagination and original ideas' },
      { word: 'INNOVATION', hint: 'A new method or idea' },
      { word: 'EXPLORATION', hint: 'The action of traveling through an area' },
      { word: 'ACHIEVEMENT', hint: 'A thing done successfully with effort' }
    ];

    useEffect(() => {
      generateNewWord();
    }, [level]);

    useEffect(() => {
      if (timeLeft > 0) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      }
    }, [timeLeft]);

    const generateNewWord = () => {
      const wordSet = wordSets[Math.floor(Math.random() * wordSets.length)];
      setTargetWord(wordSet.word);
      setHint(wordSet.hint);
      setScrambledWord(scrambleWord(wordSet.word));
      setUserInput('');
    };

    const scrambleWord = (word) => {
      return word.split('').sort(() => Math.random() - 0.5).join('');
    };

    const checkAnswer = () => {
      if (userInput.toUpperCase() === targetWord) {
        setScore(score + 100 + level * 10);
        setWordsCompleted(wordsCompleted + 1);
        
        if (wordsCompleted + 1 >= level + 2) {
          onComplete();
        } else {
          generateNewWord();
        }
      } else {
        setUserInput('');
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Word Cipher - Level {level}</h2>
              <div className="flex space-x-6 text-white/70">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5" />
                  <span>Score: {score}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5" />
                  <span>Words: {wordsCompleted}/{level + 2}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>Time: {timeLeft}s</span>
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={generateNewWord}
                className="flex items-center space-x-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 px-4 py-2 rounded-xl transition-all duration-300"
              >
                <RotateCcw className="w-4 h-4" />
                <span>New Word</span>
              </button>
              <button
                onClick={onBack}
                className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl transition-all duration-300"
              >
                Back
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
            <div className="text-center space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Unscramble the Word</h3>
                <div className="text-6xl font-bold text-purple-300 tracking-wider mb-6 font-mono">
                  {scrambledWord}
                </div>
              </div>

              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <p className="text-white/80 text-lg mb-4">Hint:</p>
                <p className="text-white text-xl italic">{hint}</p>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value.toUpperCase())}
                  className="w-full max-w-md mx-auto block bg-white/10 border border-white/30 rounded-2xl px-6 py-4 text-white text-center text-2xl font-bold placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                  placeholder="Enter your answer..."
                  onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                />
                
                <button
                  onClick={checkAnswer}
                  className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105"
                >
                  Submit Answer
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 max-w-md mx-auto">
                {scrambledWord.split('').map((letter, index) => (
                  <button
                    key={index}
                    onClick={() => setUserInput(userInput + letter)}
                    className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-xl transition-all duration-300 font-bold text-xl"
                  >
                    {letter}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setUserInput('')}
                className="bg-red-500/20 hover:bg-red-500/30 text-red-300 px-6 py-2 rounded-xl transition-all duration-300"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const handleGameComplete = (gameType, level) => {
    const newProgress = { ...gameProgress };
    newProgress[gameType][level - 1] = true;
    setGameProgress(newProgress);
    setCurrentView('levels');
  };

  // Main render logic
  if (!user) {
    return <LoginPage />;
  }

  if (currentView === 'levels' && selectedGame) {
    return <LevelSelection gameId={selectedGame} />;
  }

  if (currentView === 'game' && selectedGame && currentLevel) {
    switch (selectedGame) {
      case 'tetris':
        return (
          <BlockMasterGame
            level={currentLevel}
            onComplete={() => handleGameComplete(selectedGame, currentLevel)}
            onBack={() => setCurrentView('levels')}
          />
        );
      case 'maze':
        return (
          <MazeGame
            level={currentLevel}
            onComplete={() => handleGameComplete(selectedGame, currentLevel)}
            onBack={() => setCurrentView('levels')}
          />
        );
      case 'word':
        return (
          <WordCipherGame
            level={currentLevel}
            onComplete={() => handleGameComplete(selectedGame, currentLevel)}
            onBack={() => setCurrentView('levels')}
          />
        );
      default:
        return <GameMenu />;
    }
  }

  return <GameMenu />;
};

export default AdvancedPuzzleSuite