// Quiz App JavaScript
class QuizApp {
    constructor() {
        // Quiz state
        this.currentQuestion = 0;
        this.score = 0;
        this.timeLeft = 600; // 10 minutes in seconds
        this.timer = null;
        this.quizStarted = false;
        this.quizEnded = false;
        this.startTime = null;
        this.endTime = null;
        this.soundEnabled = true;
        this.optionSelected = false;
        
        // DOM elements
        this.welcomeScreen = document.getElementById('welcomeScreen');
        this.quizScreen = document.getElementById('quizScreen');
        this.resultsScreen = document.getElementById('resultsScreen');
        this.terminationScreen = document.getElementById('terminationScreen');
        this.timerElement = document.getElementById('timer');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.questionNumber = document.getElementById('questionNumber');
        this.questionText = document.getElementById('questionText');
        this.optionsContainer = document.getElementById('optionsContainer');
        this.nextBtn = document.getElementById('nextBtn');
        this.scoreNumber = document.getElementById('scoreNumber');
        this.scorePercentage = document.getElementById('scorePercentage');
        this.scoreMessage = document.getElementById('scoreMessage');
        this.timeTaken = document.getElementById('timeTaken');
        this.soundBtn = document.getElementById('soundBtn');
        this.countdownDisplay = document.getElementById('countdownDisplay');
        this.countdownNumber = document.getElementById('countdownNumber');
        
        // Audio context
        this.audioContext = null;
        
        // Event listeners
        this.initEventListeners();
        
        // Anti-cheat setup
        this.setupAntiCheat();
        
        // Initialize sounds
        this.initSounds();
        
        
        console.log(`Quiz loaded with ${this.questions.length} questions`);
        console.log('All DOM elements loaded successfully');
        console.log('Quiz app ready to start!');
        
    }
    
    // Sample quiz questions
    questions = [
        {
            question: "What is the capital of France?",
            options: ["London", "Berlin", "Paris", "Madrid"],
            correct: 2
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1
        },
        {
            question: "What is the largest mammal in the world?",
            options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
            correct: 1
        },
        {
            question: "Who painted the Mona Lisa?",
            options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
            correct: 2
        },
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            correct: 2
        },
        {
            question: "Which country is known as the Land of the Rising Sun?",
            options: ["China", "South Korea", "Japan", "Thailand"],
            correct: 2
        },
        {
            question: "What is the smallest prime number?",
            options: ["0", "1", "2", "3"],
            correct: 2
        },
        {
            question: "Which ocean is the largest?",
            options: ["Atlantic", "Indian", "Pacific", "Arctic"],
            correct: 2
        },
        {
            question: "What is the speed of light in vacuum?",
            options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
            correct: 0
        },
        {
            question: "Which programming language was created by Brendan Eich?",
            options: ["Python", "Java", "JavaScript", "C++"],
            correct: 2
        }
    ];
    
    initEventListeners() {
        // Start button
        document.getElementById('startBtn').addEventListener('click', () => this.startQuiz());
        
        
        // Next button
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        
        // Restart button
        document.getElementById('restartBtn').addEventListener('click', () => this.restartQuiz());
        
        // Sound button
        this.soundBtn.addEventListener('click', () => this.toggleSound());
        
        
        // Option selection
        this.optionsContainer.addEventListener('click', (e) => this.selectOption(e));
    }
    
    initSounds() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
        }
    }
    
    playCorrectSound() {
        if (!this.soundEnabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, this.audioContext.currentTime + 0.1);
        
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(600, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.3);
    }
    
    playIncorrectSound() {
        if (!this.soundEnabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.2);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(300, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.2);
    }
    
    playCountdownBeep() {
        if (!this.soundEnabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(1000, this.audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }
    
    playTestSound() {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(440, this.audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.5);
    }
    
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        this.soundBtn.classList.toggle('muted', !this.soundEnabled);
        this.soundBtn.querySelector('.sound-icon').textContent = this.soundEnabled ? '🔊' : '🔇';
    }
    
    startQuiz() {
        console.log('Starting quiz...');
        this.quizStarted = true;
        this.startTime = new Date();
        this.currentQuestion = 0;
        this.score = 0;
        this.timeLeft = 600; // 10 minutes
        
        // Hide welcome screen, show quiz screen
        this.welcomeScreen.style.display = 'none';
        this.quizScreen.style.display = 'block';
        
        console.log('Quiz screen displayed');
        
        // Start timer
        this.startTimer();
        
        // Test sound to ensure audio is working
        this.playTestSound();
        
        // Load first question
        this.loadQuestion();
    }
    
    startTimer() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.timeLeft <= 0) {
                this.endQuiz();
            }
        }, 1000);
    }
    
    updateTimerDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        this.timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        // Play countdown sound for last 10 seconds
        if (this.timeLeft <= 10 && this.timeLeft > 0) {
            this.playCountdownBeep();
            
            // Show visual countdown
            this.countdownDisplay.style.display = 'block';
            this.countdownNumber.textContent = this.timeLeft;
            
            // Add warning/danger classes
            this.timerElement.classList.add('warning');
            if (this.timeLeft <= 5) {
                this.timerElement.classList.add('danger');
            }
        } else {
            this.countdownDisplay.style.display = 'none';
            this.timerElement.classList.remove('warning', 'danger');
        }
    }
    
    loadQuestion() {
        const question = this.questions[this.currentQuestion];
        console.log(`Loading Question ${this.currentQuestion + 1}: ${question.question}`);
        
        // Reset option selection flag
        this.optionSelected = false;
        
        // Update question number and text
        this.questionNumber.textContent = `Question ${this.currentQuestion + 1}`;
        this.questionText.textContent = question.question;
        
        // Update progress
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        this.progressFill.style.width = `${progress}%`;
        this.progressText.textContent = `Question ${this.currentQuestion + 1} of ${this.questions.length}`;
        
        // Clear previous options
        this.optionsContainer.innerHTML = '';
        
        // Remove any locked state from previous question
        const allOptions = document.querySelectorAll('.option');
        allOptions.forEach(option => {
            option.classList.remove('locked');
        });
        
        // Create option elements
        console.log('Creating options:', question.options);
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.innerHTML = `
                <label>
                    <input type="radio" name="answer" value="${index}">
                    <span class="option-text">${option}</span>
                    <span class="feedback-icon"></span>
                </label>
            `;
            this.optionsContainer.appendChild(optionElement);
        });
        console.log(`Created ${question.options.length} options`);
        
        // Reset next button
        this.nextBtn.disabled = true;
        this.nextBtn.textContent = 'Select an option to continue';
        
        // Update next button text for last question
        if (this.currentQuestion === this.questions.length - 1) {
            this.nextBtn.textContent = 'Submit Quiz';
        }
    }
    
    selectOption(e) {
        if (e.target.type === 'radio' && !this.optionSelected) {
            console.log('Option selected:', e.target.value);
            // Mark that an option has been selected for this question
            this.optionSelected = true;
            
            // Remove previous selection and feedback
            const options = this.optionsContainer.querySelectorAll('.option');
            options.forEach(option => {
                option.classList.remove('selected', 'correct', 'incorrect');
            });
            
            // Add selection to current option
            const selectedOption = e.target.closest('.option');
            const selectedIndex = parseInt(e.target.value);
            const question = this.questions[this.currentQuestion];
            
            selectedOption.classList.add('selected');
            
            // Enable next button immediately
            this.nextBtn.disabled = false;
            this.nextBtn.textContent = this.currentQuestion === this.questions.length - 1 ? 'Submit Quiz' : 'Next Question';
            
            // Show feedback after a short delay
            setTimeout(() => {
                // Lock all options to prevent further selection
                options.forEach(option => {
                    option.classList.add('locked');
                });
                
                // Instant feedback with colors and sounds
                if (selectedIndex === question.correct) {
                    // Correct answer
                    selectedOption.classList.add('correct');
                    const feedbackIcon = selectedOption.querySelector('.feedback-icon');
                    feedbackIcon.textContent = '✅';
                    this.playCorrectSound();
                } else {
                    // Incorrect answer
                    selectedOption.classList.add('incorrect');
                    const feedbackIcon = selectedOption.querySelector('.feedback-icon');
                    feedbackIcon.textContent = '❌';
                    this.playIncorrectSound();
                    
                    // Also highlight the correct answer
                    const correctOption = options[question.correct];
                    correctOption.classList.add('correct');
                    const correctFeedbackIcon = correctOption.querySelector('.feedback-icon');
                    correctFeedbackIcon.textContent = '✅';
                }
            }, 300); // 300ms delay for better UX
        }
    }
    
    nextQuestion() {
        // Get selected answer
        const selectedAnswer = this.optionsContainer.querySelector('input[name="answer"]:checked');
        
        if (selectedAnswer) {
            const answerIndex = parseInt(selectedAnswer.value);
            const question = this.questions[this.currentQuestion];
            
            console.log(`Answer selected: ${answerIndex}, Correct: ${question.correct}`);
            
            // Check if answer is correct
            if (answerIndex === question.correct) {
                this.score++;
                console.log('Correct answer! Score:', this.score);
            } else {
                console.log('Incorrect answer. Score:', this.score);
            }
            
            // Move to next question or end quiz
            this.currentQuestion++;
            
            if (this.currentQuestion < this.questions.length) {
                this.loadQuestion();
            } else {
                this.endQuiz();
            }
        }
    }
    
    endQuiz() {
        console.log('Quiz ended! Final score:', this.score);
        this.quizEnded = true;
        this.endTime = new Date();
        
        // Clear timer
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        // Hide quiz screen, show results
        this.quizScreen.style.display = 'none';
        this.resultsScreen.style.display = 'block';
        
        console.log('Results screen displayed');
        
        // Calculate and display results
        this.displayResults();
    }
    
    displayResults() {
        const percentage = Math.round((this.score / this.questions.length) * 100);
        const timeTaken = Math.round((this.endTime - this.startTime) / 1000 / 60); // in minutes
        
        // Update score display
        this.scoreNumber.textContent = this.score;
        this.scorePercentage.textContent = `${percentage}%`;
        this.timeTaken.textContent = `Time taken: ${timeTaken} minutes`;
        
        // Update score message
        if (percentage >= 90) {
            this.scoreMessage.textContent = "Excellent! Outstanding performance!";
        } else if (percentage >= 80) {
            this.scoreMessage.textContent = "Great job! You did very well!";
        } else if (percentage >= 70) {
            this.scoreMessage.textContent = "Good work! You passed the quiz!";
        } else if (percentage >= 60) {
            this.scoreMessage.textContent = "Not bad! You're on the right track!";
        } else {
            this.scoreMessage.textContent = "Keep studying! You can do better next time!";
        }
    }
    
    restartQuiz() {
        // Reset all state
        this.currentQuestion = 0;
        this.score = 0;
        this.timeLeft = 600;
        this.quizStarted = false;
        this.quizEnded = false;
        this.optionSelected = false;
        
        // Clear timer
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        // Reset timer display
        this.timerElement.textContent = '10:00';
        this.timerElement.classList.remove('warning', 'danger');
        this.countdownDisplay.style.display = 'none';
        
        // Hide all screens, show welcome
        this.quizScreen.style.display = 'none';
        this.resultsScreen.style.display = 'none';
        this.terminationScreen.style.display = 'none';
        this.welcomeScreen.style.display = 'block';
    }
    
    setupAntiCheat() {
        // Disable right-click
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });
        
        // Disable copy-paste
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && (e.key === 'c' || e.key === 'v' || e.key === 'x')) {
                e.preventDefault();
                return false;
            }
        });
        
        // Detect tab/window changes
        document.addEventListener('visibilitychange', () => {
            if (this.quizStarted && !this.quizEnded) {
                if (document.hidden) {
                    this.terminateQuiz();
                }
            }
        });
        
        // Detect window blur
        window.addEventListener('blur', () => {
            if (this.quizStarted && !this.quizEnded) {
                this.terminateQuiz();
            }
        });
    }
    
    terminateQuiz() {
        // Clear timer
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        // Hide all screens, show termination
        this.welcomeScreen.style.display = 'none';
        this.quizScreen.style.display = 'none';
        this.resultsScreen.style.display = 'none';
        this.terminationScreen.style.display = 'block';
    }
    
}

// Initialize the quiz app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});

// Additional security measures
// Disable developer tools shortcuts
document.addEventListener('keydown', (e) => {
    // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
    if (e.key === 'F12' || 
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
        (e.ctrlKey && e.key === 'u')) {
        e.preventDefault();
        return false;
    }
});

// Disable drag and drop
document.addEventListener('dragover', (e) => e.preventDefault());
document.addEventListener('drop', (e) => e.preventDefault());

// Disable text selection
document.addEventListener('selectstart', (e) => e.preventDefault());