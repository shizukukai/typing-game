class TypingGame {
    constructor() {
        this.words = {
            easy: [
                { word: 'ねこ', romaji: 'neko', meaning: '猫' },
                { word: 'いぬ', romaji: 'inu', meaning: '犬' },
                { word: 'さかな', romaji: 'sakana', meaning: '魚' },
                { word: 'とり', romaji: 'tori', meaning: '鳥' },
                { word: 'はな', romaji: 'hana', meaning: '花' },
                { word: 'き', romaji: 'ki', meaning: '木' },
                { word: 'あめ', romaji: 'ame', meaning: '雨' },
                { word: 'そら', romaji: 'sora', meaning: '空' },
                { word: 'ほし', romaji: 'hoshi', meaning: '星' },
                { word: 'つき', romaji: 'tsuki', meaning: '月' },
                { word: 'やま', romaji: 'yama', meaning: '山' },
                { word: 'かわ', romaji: 'kawa', meaning: '川' },
                { word: 'うみ', romaji: 'umi', meaning: '海' },
                { word: 'みず', romaji: 'mizu', meaning: '水' },
                { word: 'ひ', romaji: 'hi', meaning: '火' }
            ],
            medium: [
                { word: 'がっこう', romaji: 'gakkou', meaning: '学校' },
                { word: 'せんせい', romaji: 'sensei', meaning: '先生' },
                { word: 'ともだち', romaji: 'tomodachi', meaning: '友達' },
                { word: 'べんきょう', romaji: 'benkyou', meaning: '勉強' },
                { word: 'きょうしつ', romaji: 'kyoushitsu', meaning: '教室' },
                { word: 'でんしゃ', romaji: 'densha', meaning: '電車' },
                { word: 'じてんしゃ', romaji: 'jitensha', meaning: '自転車' },
                { word: 'おんがく', romaji: 'ongaku', meaning: '音楽' },
                { word: 'えいご', romaji: 'eigo', meaning: '英語' },
                { word: 'すうがく', romaji: 'suugaku', meaning: '数学' },
                { word: 'かがく', romaji: 'kagaku', meaning: '科学' },
                { word: 'れきし', romaji: 'rekishi', meaning: '歴史' },
                { word: 'ちり', romaji: 'chiri', meaning: '地理' },
                { word: 'たいいく', romaji: 'taiiku', meaning: '体育' },
                { word: 'びじゅつ', romaji: 'bijutsu', meaning: '美術' }
            ],
            hard: [
                { word: 'コンピューター', romaji: 'konpyu-ta-', meaning: 'コンピューター' },
                { word: 'プログラミング', romaji: 'puroguramingu', meaning: 'プログラミング' },
                { word: 'インターネット', romaji: 'inta-netto', meaning: 'インターネット' },
                { word: 'スマートフォン', romaji: 'suma-tofon', meaning: 'スマートフォン' },
                { word: 'アプリケーション', romaji: 'apurike-shon', meaning: 'アプリケーション' },
                { word: 'チョコレート', romaji: 'chokore-to', meaning: 'チョコレート' },
                { word: 'アイスクリーム', romaji: 'aisukuri-mu', meaning: 'アイスクリーム' },
                { word: 'ハンバーガー', romaji: 'hanba-ga-', meaning: 'ハンバーガー' },
                { word: 'レストラン', romaji: 'resutoran', meaning: 'レストラン' },
                { word: 'テレビジョン', romaji: 'terebijon', meaning: 'テレビジョン' }
            ]
        };

        this.currentDifficulty = 'easy';
        this.currentWord = null;
        this.currentWordIndex = 0;
        this.score = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.timer = 0;
        this.timerInterval = null;
        this.isPlaying = false;
        this.level = 1;
        this.wordsCompleted = 0;
        this.wordsPerLevel = 10;

        this.initializeElements();
        this.addEventListeners();
        this.createParticles();
    }

    initializeElements() {
        this.targetWordEl = document.getElementById('targetWord');
        this.hiraganaReadingEl = document.getElementById('hiraganaReading');
        this.userInputEl = document.getElementById('userInput');
        this.scoreEl = document.getElementById('score');
        this.timerEl = document.getElementById('timer');
        this.comboEl = document.getElementById('combo');
        this.messageEl = document.getElementById('message');
        this.startBtn = document.getElementById('startBtn');
        this.difficultyBtn = document.getElementById('difficultyBtn');
        this.levelIndicatorEl = document.getElementById('levelIndicator');
        this.progressBarEl = document.getElementById('progressBar');
    }

    addEventListeners() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.difficultyBtn.addEventListener('click', () => this.changeDifficulty());
        this.userInputEl.addEventListener('input', (e) => this.checkInput(e));
    }

    createParticles() {
        const particlesContainer = document.getElementById('particles');
        const emojis = ['⭐', '🌟', '✨', '🎵', '🎶', '🎨', '🌈', '🦄', '🚀', '🎮'];

        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (10 + Math.random() * 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    changeDifficulty() {
        const difficulties = ['easy', 'medium', 'hard'];
        const difficultyNames = { 'easy': 'かんたん', 'medium': 'ふつう', 'hard': 'むずかしい' };
        const currentIndex = difficulties.indexOf(this.currentDifficulty);
        this.currentDifficulty = difficulties[(currentIndex + 1) % 3];
        this.difficultyBtn.textContent = '📚 ' + difficultyNames[this.currentDifficulty];

        if (this.currentDifficulty === 'medium') {
            this.difficultyBtn.style.background = 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)';
        } else if (this.currentDifficulty === 'hard') {
            this.difficultyBtn.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)';
        } else {
            this.difficultyBtn.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
        }
    }

    startGame() {
        this.isPlaying = true;
        this.score = 0;
        this.combo = 0;
        this.timer = 0;
        this.level = 1;
        this.wordsCompleted = 0;
        this.updateScore();
        this.updateProgress();

        this.userInputEl.disabled = false;
        this.userInputEl.value = '';
        this.userInputEl.focus();

        this.startBtn.textContent = '🔄 リスタート';
        this.messageEl.textContent = '';

        this.getNextWord();
        this.startTimer();
    }

    startTimer() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            this.timer++;
            this.timerEl.textContent = this.timer;
        }, 1000);
    }

    getNextWord() {
        const wordList = this.words[this.currentDifficulty];
        this.currentWord = wordList[Math.floor(Math.random() * wordList.length)];
        this.displayWord();
    }

    displayWord() {
        this.targetWordEl.innerHTML = '';
        const romaji = this.currentWord.romaji;

        for (let i = 0; i < romaji.length; i++) {
            const span = document.createElement('span');
            span.className = 'character';
            span.textContent = romaji[i];
            if (i === 0) span.classList.add('current');
            this.targetWordEl.appendChild(span);
        }

        this.hiraganaReadingEl.textContent = `${this.currentWord.word}（${this.currentWord.meaning}）`;
    }

    checkInput(e) {
        if (!this.isPlaying) return;

        const input = e.target.value.toLowerCase();
        const target = this.currentWord.romaji.toLowerCase();
        const characters = this.targetWordEl.querySelectorAll('.character');

        characters.forEach((char, index) => {
            char.classList.remove('typed', 'current');
            if (index < input.length && input[index] === target[index]) {
                char.classList.add('typed');
            } else if (index === input.length) {
                char.classList.add('current');
            }
        });

        if (input === target) {
            this.correctAnswer();
        } else if (input.length > 0 && !target.startsWith(input)) {
            this.showMessage('もう一度！', 'incorrect');
            setTimeout(() => {
                this.userInputEl.value = '';
                this.displayWord();
            }, 500);
        }
    }

    correctAnswer() {
        this.playSound('correct');
        this.score += 10 + (this.combo * 2);
        this.combo++;
        this.wordsCompleted++;

        if (this.combo > this.maxCombo) {
            this.maxCombo = this.combo;
        }

        this.updateScore();
        this.updateProgress();

        const messages = [
            'すごい！', 'やったね！', 'かんぺき！',
            'すばらしい！', 'てんさい！', 'さいこう！'
        ];

        if (this.combo > 5) {
            this.showMessage(`🔥 ${this.combo}コンボ！すごすぎる！`, 'correct');
        } else {
            this.showMessage(messages[Math.floor(Math.random() * messages.length)], 'correct');
        }

        this.createSuccessEffect();

        if (this.wordsCompleted >= this.wordsPerLevel) {
            this.levelUp();
        }

        this.userInputEl.value = '';

        setTimeout(() => {
            this.getNextWord();
        }, 1000);
    }

    levelUp() {
        this.level++;
        this.wordsCompleted = 0;
        this.levelIndicatorEl.textContent = `レベル ${this.level}`;
        this.showMessage(`🎉 レベルアップ！レベル ${this.level} 🎉`, 'correct');
        this.playSound('levelup');

        if (this.level % 3 === 0 && this.currentDifficulty !== 'hard') {
            const difficulties = ['easy', 'medium', 'hard'];
            const currentIndex = difficulties.indexOf(this.currentDifficulty);
            if (currentIndex < 2) {
                this.currentDifficulty = difficulties[currentIndex + 1];
                const difficultyNames = { 'easy': 'かんたん', 'medium': 'ふつう', 'hard': 'むずかしい' };
                this.difficultyBtn.textContent = '📚 ' + difficultyNames[this.currentDifficulty];
                this.showMessage(`難易度アップ！ ${difficultyNames[this.currentDifficulty]}モード！`, 'correct');
            }
        }
    }

    updateProgress() {
        const percentage = (this.wordsCompleted / this.wordsPerLevel) * 100;
        this.progressBarEl.style.width = percentage + '%';
        this.progressBarEl.textContent = `${this.wordsCompleted} / ${this.wordsPerLevel}`;
    }

    createSuccessEffect() {
        const gameArea = document.querySelector('.game-area');
        const burst = document.createElement('div');
        burst.style.position = 'absolute';
        burst.style.left = '50%';
        burst.style.top = '50%';
        burst.style.transform = 'translate(-50%, -50%)';
        burst.style.fontSize = '100px';
        burst.style.animation = 'bounce 0.5s ease-out';
        burst.textContent = '⭐';
        gameArea.appendChild(burst);

        setTimeout(() => burst.remove(), 500);
    }

    updateScore() {
        this.scoreEl.textContent = this.score;
        this.comboEl.textContent = this.combo;
        this.levelIndicatorEl.textContent = `レベル ${this.level}`;
    }

    showMessage(text, className) {
        this.messageEl.textContent = text;
        this.messageEl.className = 'message ' + className;

        setTimeout(() => {
            this.messageEl.textContent = '';
            this.messageEl.className = 'message';
        }, 2000);
    }

    playSound(type) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        if (type === 'correct') {
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2);
        } else if (type === 'levelup') {
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2);
            oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime + 0.3);
        } else {
            oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
        }

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }

    endGame() {
        this.isPlaying = false;
        clearInterval(this.timerInterval);

        this.userInputEl.disabled = true;
        this.startBtn.textContent = '🚀 ゲームスタート';

        const finalMessage = `
            ゲーム終了！
            最終スコア: ${this.score}点
            最高コンボ: ${this.maxCombo}
            到達レベル: ${this.level}
            時間: ${this.timer}秒
        `;

        this.targetWordEl.style.fontSize = '1.5em';
        this.targetWordEl.innerHTML = finalMessage.replace(/\n/g, '<br>');
        this.hiraganaReadingEl.textContent = 'おつかれさま！';
    }
}

const game = new TypingGame();