// Global Variables
let currentUser = null;
let currentLang = 'uz'; // ← BOSHLANG'ICH TIL OZBEKCHA
let currentQuestion = 0;
let testActive = false;
let timeLeft = 0;
let timer = null;
let userAnswers = [];
let currentTestQuestions = [];
let currentTestSubject = '';
let currentTestDifficulty = 'easy';
let currentTestCount = 20;

// Translation Dictionary
const translations = {
    uz: {
        welcome: 'Dunyo Bozor Tahlili',
        hero_subtitle: 'Bilimingizni sinab ko\'ring va yangi narsalarni o\'rganing',
        start_test: 'Testni boshlash',
        available_tests: 'Mavjud testlar',
        educational_games: 'Ta\'lim o\'yinlari',
        test_history: 'Test tarixi',
        test_results: 'Test natijasi',
        login: 'Kirish',
        register: 'Ro\'yxatdan o\'tish',
        home: 'Bosh sahifa',
        tests: 'Testlar',
        games: 'O\'yinlar',
        history_label: 'Tarix',
        email: 'Email',
        password: 'Parol',
        fullName: 'To\'liq ismi',
        confirmPassword: 'Parolni qayta kiriting',
        math: 'Matematika',
        english: 'Ingliz tili',
        logic: 'Mantiq',
        programming: 'Dasturlash',
        russian: 'Rus tili',
        history: 'Tarix',
        geography: 'Geografiya',
        biology: 'Biologiya',
        chemistry: 'Kimyo',
        physics: 'Fizika',
        select_difficulty: 'Daraja tanlang',
        select_questions: 'Savol soni',
        difficulty_available: '3 daraja mavjud',
        start_button: 'Test boshlash',
        easy: 'Oson',
        medium: 'O\'rtacha',
        hard: 'Qiyin',
        questions: 'ta savol',
        passed: 'Testdan muvaffaqiyatli o\'tdingiz!',
        failed: 'Testdan o\'ta olmadingiz!',
        score: 'Ballingiz',
        correct_answers: 'To\'g\'ri javoblar',
        select_option: '-- Tanlang --',
        exit: 'Chiqish',
        previous: 'Oldingi',
        next: 'Keyingi',
        finish: 'Tugatish'
    },
    en: {
        welcome: 'World Market Analysis',
        hero_subtitle: 'Test your knowledge and learn new things',
        start_test: 'Start Test',
        available_tests: 'Available Tests',
        educational_games: 'Educational Games',
        test_history: 'Test History',
        test_results: 'Test Results',
        login: 'Login',
        register: 'Register',
        home: 'Home',
        tests: 'Tests',
        games: 'Games',
        history_label: 'History',
        email: 'Email',
        password: 'Password',
        fullName: 'Full Name',
        confirmPassword: 'Confirm Password',
        math: 'Mathematics',
        english: 'English',
        logic: 'Logic',
        programming: 'Programming',
        russian: 'Russian',
        history: 'History',
        geography: 'Geography',
        biology: 'Biology',
        chemistry: 'Chemistry',
        physics: 'Physics',
        select_difficulty: 'Select Difficulty',
        select_questions: 'Number of Questions',
        difficulty_available: '3 levels available',
        start_button: 'Start Test',
        easy: 'Easy',
        medium: 'Medium',
        hard: 'Hard',
        questions: 'questions',
        passed: 'You passed the test!',
        failed: 'You failed the test!',
        score: 'Your Score',
        correct_answers: 'Correct Answers',
        select_option: '-- Select --',
        exit: 'Exit',
        previous: 'Previous',
        next: 'Next',
        finish: 'Finish'
    },
    ru: {
        welcome: 'Анализ мирового рынка',
        hero_subtitle: 'Проверьте свои знания и изучайте новое',
        start_test: 'Начать тест',
        available_tests: 'Доступные тесты',
        educational_games: 'Образовательные игры',
        test_history: 'История тестов',
        test_results: 'Результаты теста',
        login: 'Вход',
        register: 'Регистрация',
        home: 'Главная',
        tests: 'Тесты',
        games: 'Игры',
        history_label: 'История',
        email: 'Email',
        password: 'Пароль',
        fullName: 'Полное имя',
        confirmPassword: 'Подтвердить пароль',
        math: 'Математика',
        english: 'Английский',
        logic: 'Логика',
        programming: 'Программирование',
        russian: 'Русский',
        history: 'История',
        geography: 'География',
        biology: 'Биология',
        chemistry: 'Химия',
        physics: 'Физика',
        select_difficulty: 'Выберите уровень',
        select_questions: 'Количество вопросов',
        difficulty_available: '3 уровня доступны',
        start_button: 'Начать тест',
        easy: 'Легко',
        medium: 'Средне',
        hard: 'Сложно',
        questions: 'вопросов',
        passed: 'Вы прошли тест!',
        failed: 'Вы не прошли тест!',
        score: 'Ваша оценка',
        correct_answers: 'Правильные ответы',
        select_option: '-- Выберите --',
        exit: 'Выход',
        previous: 'Назад',
        next: 'Далее',
        finish: 'Завершить'
    }
};

// Test Questions Database
const testQuestions = {
    math: {
        easy: [
            { question: '2 + 2 = ?', options: ['3', '4', '5', '6'], correct: 1, explanation: '2 + 2 = 4' },
            { question: '5 * 2 = ?', options: ['10', '15', '20', '25'], correct: 0, explanation: '5 * 2 = 10' },
            { question: '10 - 3 = ?', options: ['6', '7', '8', '9'], correct: 1, explanation: '10 - 3 = 7' },
            { question: '8 / 2 = ?', options: ['2', '3', '4', '5'], correct: 2, explanation: '8 / 2 = 4' },
            { question: '9 + 6 = ?', options: ['14', '15', '16', '17'], correct: 1, explanation: '9 + 6 = 15' },
            { question: '7 * 3 = ?', options: ['20', '21', '22', '23'], correct: 1, explanation: '7 * 3 = 21' },
            { question: '12 - 5 = ?', options: ['6', '7', '8', '9'], correct: 1, explanation: '12 - 5 = 7' },
            { question: '15 / 3 = ?', options: ['3', '4', '5', '6'], correct: 2, explanation: '15 / 3 = 5' },
            { question: '4 + 7 = ?', options: ['10', '11', '12', '13'], correct: 1, explanation: '4 + 7 = 11' },
            { question: '6 * 2 = ?', options: ['10', '11', '12', '13'], correct: 2, explanation: '6 * 2 = 12' },
            { question: '20 - 8 = ?', options: ['10', '11', '12', '13'], correct: 2, explanation: '20 - 8 = 12' },
            { question: '16 / 4 = ?', options: ['3', '4', '5', '6'], correct: 1, explanation: '16 / 4 = 4' },
            { question: '5 + 8 = ?', options: ['12', '13', '14', '15'], correct: 1, explanation: '5 + 8 = 13' },
            { question: '9 * 2 = ?', options: ['16', '17', '18', '19'], correct: 2, explanation: '9 * 2 = 18' },
            { question: '25 - 10 = ?', options: ['13', '14', '15', '16'], correct: 2, explanation: '25 - 10 = 15' },
            { question: '3 + 3 = ?', options: ['5', '6', '7', '8'], correct: 1, explanation: '3 + 3 = 6' },
            { question: '14 / 2 = ?', options: ['6', '7', '8', '9'], correct: 1, explanation: '14 / 2 = 7' },
            { question: '11 + 9 = ?', options: ['18', '19', '20', '21'], correct: 2, explanation: '11 + 9 = 20' },
            { question: '8 * 3 = ?', options: ['22', '23', '24', '25'], correct: 2, explanation: '8 * 3 = 24' },
            { question: '30 - 12 = ?', options: ['16', '17', '18', '19'], correct: 2, explanation: '30 - 12 = 18' },
            { question: '6 + 5 = ?', options: ['10', '11', '12', '13'], correct: 1, explanation: '6 + 5 = 11' },
            { question: '7 + 7 = ?', options: ['12', '13', '14', '15'], correct: 2, explanation: '7 + 7 = 14' },
            { question: '24 / 6 = ?', options: ['3', '4', '5', '6'], correct: 1, explanation: '24 / 6 = 4' },
            { question: '13 - 6 = ?', options: ['5', '6', '7', '8'], correct: 2, explanation: '13 - 6 = 7' },
            { question: '5 * 5 = ?', options: ['20', '25', '30', '35'], correct: 1, explanation: '5 * 5 = 25' },
            { question: '18 - 9 = ?', options: ['7', '8', '9', '10'], correct: 2, explanation: '18 - 9 = 9' },
            { question: '2 * 8 = ?', options: ['14', '15', '16', '17'], correct: 2, explanation: '2 * 8 = 16' },
            { question: '22 + 8 = ?', options: ['28', '29', '30', '31'], correct: 2, explanation: '22 + 8 = 30' },
            { question: '27 / 3 = ?', options: ['8', '9', '10', '11'], correct: 1, explanation: '27 / 3 = 9' },
            { question: '17 - 5 = ?', options: ['10', '11', '12', '13'], correct: 2, explanation: '17 - 5 = 12' },
            { question: '4 * 6 = ?', options: ['20', '22', '24', '26'], correct: 2, explanation: '4 * 6 = 24' },
            { question: '19 + 6 = ?', options: ['23', '24', '25', '26'], correct: 2, explanation: '19 + 6 = 25' },
            { question: '35 - 15 = ?', options: ['18', '19', '20', '21'], correct: 2, explanation: '35 - 15 = 20' },
            { question: '10 / 2 = ?', options: ['4', '5', '6', '7'], correct: 1, explanation: '10 / 2 = 5' },
            { question: '21 / 7 = ?', options: ['2', '3', '4', '5'], correct: 1, explanation: '21 / 7 = 3' },
            { question: '8 + 8 = ?', options: ['14', '15', '16', '17'], correct: 2, explanation: '8 + 8 = 16' },
            { question: '9 * 3 = ?', options: ['24', '25', '26', '27'], correct: 3, explanation: '9 * 3 = 27' },
            { question: '40 - 10 = ?', options: ['28', '29', '30', '31'], correct: 2, explanation: '40 - 10 = 30' },
            { question: '6 / 2 = ?', options: ['2', '3', '4', '5'], correct: 1, explanation: '6 / 2 = 3' },
            { question: '12 + 13 = ?', options: ['23', '24', '25', '26'], correct: 2, explanation: '12 + 13 = 25' }
        ],
        medium: [
            { question: '15 * 4 = ?', options: ['50', '55', '60', '65'], correct: 2, explanation: '15 * 4 = 60' },
            { question: '25 - 17 = ?', options: ['6', '7', '8', '9'], correct: 2, explanation: '25 - 17 = 8' },
            { question: '36 / 6 = ?', options: ['4', '5', '6', '7'], correct: 2, explanation: '36 / 6 = 6' },
            { question: '12 + 23 = ?', options: ['30', '31', '35', '36'], correct: 2, explanation: '12 + 23 = 35' },
            { question: '48 / 8 = ?', options: ['5', '6', '7', '8'], correct: 1, explanation: '48 / 8 = 6' },
            { question: '19 - 7 = ?', options: ['10', '11', '12', '13'], correct: 2, explanation: '19 - 7 = 12' },
            { question: '7 * 8 = ?', options: ['54', '55', '56', '57'], correct: 2, explanation: '7 * 8 = 56' },
            { question: '42 + 18 = ?', options: ['58', '59', '60', '61'], correct: 2, explanation: '42 + 18 = 60' },
            { question: '64 / 16 = ?', options: ['3', '4', '5', '6'], correct: 1, explanation: '64 / 16 = 4' },
            { question: '33 - 15 = ?', options: ['16', '17', '18', '19'], correct: 2, explanation: '33 - 15 = 18' },
            { question: '25 * 3 = ?', options: ['70', '75', '80', '85'], correct: 1, explanation: '25 * 3 = 75' },
            { question: '81 / 9 = ?', options: ['8', '9', '10', '11'], correct: 1, explanation: '81 / 9 = 9' },
            { question: '56 - 24 = ?', options: ['30', '31', '32', '33'], correct: 2, explanation: '56 - 24 = 32' },
            { question: '13 * 5 = ?', options: ['60', '65', '70', '75'], correct: 1, explanation: '13 * 5 = 65' },
            { question: '99 - 45 = ?', options: ['50', '52', '54', '56'], correct: 3, explanation: '99 - 45 = 54' },
            { question: '72 / 8 = ?', options: ['8', '9', '10', '11'], correct: 1, explanation: '72 / 8 = 9' },
            { question: '35 + 28 = ?', options: ['60', '61', '62', '63'], correct: 3, explanation: '35 + 28 = 63' },
            { question: '20 * 4 = ?', options: ['75', '80', '85', '90'], correct: 1, explanation: '20 * 4 = 80' },
            { question: '100 - 35 = ?', options: ['60', '62', '64', '66'], correct: 2, explanation: '100 - 35 = 65' },
            { question: '45 / 5 = ?', options: ['8', '9', '10', '11'], correct: 1, explanation: '45 / 5 = 9' },
            { question: '17 * 4 = ?', options: ['64', '65', '66', '68'], correct: 3, explanation: '17 * 4 = 68' },
            { question: '88 - 33 = ?', options: ['50', '52', '54', '56'], correct: 2, explanation: '88 - 33 = 55' },
            { question: '120 / 10 = ?', options: ['10', '11', '12', '13'], correct: 2, explanation: '120 / 10 = 12' },
            { question: '45 + 35 = ?', options: ['75', '78', '80', '82'], correct: 2, explanation: '45 + 35 = 80' },
            { question: '32 * 2 = ?', options: ['60', '62', '64', '66'], correct: 2, explanation: '32 * 2 = 64' },
            { question: '75 - 22 = ?', options: ['50', '51', '52', '53'], correct: 3, explanation: '75 - 22 = 53' },
            { question: '96 / 12 = ?', options: ['7', '8', '9', '10'], correct: 1, explanation: '96 / 12 = 8' },
            { question: '28 * 3 = ?', options: ['80', '82', '84', '86'], correct: 2, explanation: '28 * 3 = 84' },
            { question: '67 + 33 = ?', options: ['98', '99', '100', '101'], correct: 2, explanation: '67 + 33 = 100' },
            { question: '85 - 40 = ?', options: ['42', '43', '44', '45'], correct: 3, explanation: '85 - 40 = 45' }
        ],
        hard: [
            { question: '144 / 12 = ?', options: ['10', '11', '12', '13'], correct: 2, explanation: '144 / 12 = 12' },
            { question: '89 + 67 = ?', options: ['154', '155', '156', '157'], correct: 2, explanation: '89 + 67 = 156' },
            { question: '123 - 47 = ?', options: ['74', '75', '76', '77'], correct: 2, explanation: '123 - 47 = 76' },
            { question: '25 * 4 = ?', options: ['95', '100', '105', '110'], correct: 1, explanation: '25 * 4 = 100' },
            { question: '200 / 8 = ?', options: ['23', '24', '25', '26'], correct: 2, explanation: '200 / 8 = 25' },
            { question: '156 + 44 = ?', options: ['195', '198', '200', '202'], correct: 2, explanation: '156 + 44 = 200' },
            { question: '225 - 75 = ?', options: ['145', '150', '155', '160'], correct: 1, explanation: '225 - 75 = 150' },
            { question: '33 * 3 = ?', options: ['95', '96', '97', '99'], correct: 3, explanation: '33 * 3 = 99' },
            { question: '256 / 16 = ?', options: ['14', '15', '16', '17'], correct: 1, explanation: '256 / 16 = 16' },
            { question: '234 + 166 = ?', options: ['398', '399', '400', '401'], correct: 2, explanation: '234 + 166 = 400' }
        ]
    },
    english: {
        easy: [
            { question: 'What is the English word for "kitob"?', options: ['pen', 'book', 'door', 'window'], correct: 1, explanation: 'Book means kitob' },
            { question: 'How do you say hello?', options: ['Goodbye', 'Hello', 'Sorry', 'Thanks'], correct: 1, explanation: 'Hello is greeting' },
            { question: 'What color is the sky?', options: ['Red', 'Green', 'Blue', 'Yellow'], correct: 2, explanation: 'Sky is blue' },
            { question: 'Is water wet?', options: ['Yes', 'No', 'Maybe', 'Sometimes'], correct: 0, explanation: 'Yes, water is wet' },
            { question: 'How many days in a week?', options: ['5', '6', '7', '8'], correct: 2, explanation: 'There are 7 days' }
        ],
        medium: [
            { question: 'What is the past tense of "go"?', options: ['Going', 'Goes', 'Went', 'Gone'], correct: 2, explanation: 'Went is past tense' },
            { question: 'Which word means "very big"?', options: ['Small', 'Large', 'Tiny', 'Little'], correct: 1, explanation: 'Large means big' },
            { question: 'What is the plural of "child"?', options: ['Childs', 'Children', 'Childes', 'Childer'], correct: 1, explanation: 'Children is plural' }
        ],
        hard: [
            { question: 'What is the past participle of "drink"?', options: ['Drank', 'Drunk', 'Drinking', 'Drinks'], correct: 1, explanation: 'Drunk is past participle' }
        ]
    },
    history: {
        easy: [
            { question: 'Who was the first President of USA?', options: ['Jefferson', 'Washington', 'Lincoln', 'Adams'], correct: 1, explanation: 'George Washington' },
            { question: 'When did Titanic sink?', options: ['1912', '1913', '1914', '1915'], correct: 0, explanation: 'Titanic sank in 1912' }
        ],
        medium: [
            { question: 'Which battle ended Napoleons rule?', options: ['Austerlitz', 'Waterloo', 'Leipzig', 'Borodino'], correct: 1, explanation: 'Battle of Waterloo' }
        ],
        hard: [
            { question: 'When did Byzantine Empire fall?', options: ['1452', '1453', '1454', '1455'], correct: 1, explanation: 'Constantinople fell in 1453' }
        ]
    },
    geography: {
        easy: [
            { question: 'What is the capital of France?', options: ['Lyon', 'Paris', 'Marseille', 'Nice'], correct: 1, explanation: 'Paris is capital' },
            { question: 'Which is the largest continent?', options: ['Africa', 'Europe', 'Asia', 'America'], correct: 2, explanation: 'Asia is largest' }
        ],
        medium: [
            { question: 'What is capital of Kazakhstan?', options: ['Almaty', 'Astana', 'Karaganda', 'Shymkent'], correct: 1, explanation: 'Astana is capital' }
        ],
        hard: [
            { question: 'What is capital of Kyrgyzstan?', options: ['Osh', 'Bishkek', 'Talas', 'Jalalabad'], correct: 1, explanation: 'Bishkek is capital' }
        ]
    },
    biology: {
        easy: [
            { question: 'How many bones in human body?', options: ['186', '206', '226', '246'], correct: 1, explanation: 'Humans have 206 bones' },
            { question: 'What gas do plants absorb?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], correct: 2, explanation: 'Plants absorb CO2' }
        ],
        medium: [
            { question: 'What is photosynthesis?', options: ['Breathing', 'Making food from light', 'Digestion', 'Growth'], correct: 1, explanation: 'Making food from light' }
        ],
        hard: [
            { question: 'What enzyme breaks down proteins?', options: ['Amylase', 'Pepsin', 'Lipase', 'Trypsin'], correct: 1, explanation: 'Pepsin breaks proteins' }
        ]
    },
    chemistry: {
        easy: [
            { question: 'Symbol for Gold?', options: ['Go', 'Gd', 'Au', 'Ag'], correct: 2, explanation: 'Au is Gold' },
            { question: 'Elements in periodic table?', options: ['92', '104', '118', '150'], correct: 2, explanation: 'There are 118 elements' }
        ],
        medium: [
            { question: 'pH of neutral solution?', options: ['5', '7', '9', '11'], correct: 1, explanation: 'pH 7 is neutral' }
        ],
        hard: [
            { question: 'Oxidation state of oxygen?', options: ['-1', '-2', '0', '+2'], correct: 1, explanation: 'Usually -2 state' }
        ]
    },
    physics: {
        easy: [
            { question: 'SI unit of force?', options: ['Dyne', 'Newton', 'Joule', 'Watt'], correct: 1, explanation: 'Newton is unit' },
            { question: 'Speed of light?', options: ['3x10^7', '3x10^8', '3x10^9', '3x10^10'], correct: 1, explanation: '3x10^8 m/s' }
        ],
        medium: [
            { question: 'E=mc² is about?', options: ['Heat', 'Gravity', 'Mass-energy', 'Momentum'], correct: 2, explanation: 'Mass-energy equivalence' }
        ],
        hard: [
            { question: 'Uncertainty principle?', options: ['Cannot know all', 'Cannot measure position and momentum', 'Cannot predict', 'Cannot create energy'], correct: 1, explanation: 'Heisenberg principle' }
        ]
    },
    logic: {
        easy: [
            { question: 'If all dogs are animals, Fido is a dog, then Fido is...?', options: ['Maybe animal', 'An animal', 'Not animal', 'Unknown'], correct: 1, explanation: 'Fido is an animal' },
            { question: 'What comes next? 2, 4, 6, 8, ?', options: ['9', '10', '11', '12'], correct: 1, explanation: 'Pattern is +2, so 10' }
        ],
        medium: [
            { question: 'If X+3=10, what is X?', options: ['5', '6', '7', '8'], correct: 2, explanation: 'X = 10 - 3 = 7' }
        ],
        hard: [
            { question: 'What is a tautology?', options: ['False statement', 'Always true', 'Sometimes true', 'Never true'], correct: 1, explanation: 'Always true statement' }
        ]
    },
    programming: {
        easy: [
            { question: 'What does HTML stand for?', options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'], correct: 0, explanation: 'HyperText Markup Language' },
            { question: 'What does CSS stand for?', options: ['Cascading Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets', 'Code Style Sheets'], correct: 0, explanation: 'Cascading Style Sheets' }
        ],
        medium: [
            { question: 'What is a loop used for?', options: ['Making decisions', 'Repeating code', 'Storing data', 'Creating functions'], correct: 1, explanation: 'Repeating code blocks' }
        ],
        hard: [
            { question: 'What is time complexity O(1)?', options: ['Linear', 'Constant', 'Logarithmic', 'Quadratic'], correct: 1, explanation: 'Constant time complexity' }
        ]
    },
    russian: {
        easy: [
            { question: 'Kak po-russki "kitob"?', options: ['Kniga', 'Ptica', 'Dver', 'Stol'], correct: 0, explanation: 'Kniga means book' },
            { question: 'What does "zdravstvuyte" mean?', options: ['Goodbye', 'Hello', 'Thank you', 'Sorry'], correct: 1, explanation: 'Hello greeting' }
        ],
        medium: [
            { question: 'What is past tense of "delat"?', options: ['Delayu', 'Delal', 'Delayu', 'Budu delat'], correct: 1, explanation: 'Delal is past tense' }
        ],
        hard: [
            { question: 'Kompleksnoe chislo - eto...?', options: ['Real number', 'Imaginary part', 'Complex number', 'Fraction'], correct: 2, explanation: 'Complex number' }
        ]
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Clear and reset language on first load
    localStorage.removeItem('language');
    currentLang = 'uz';
    
    loadCurrentUser();
    setupNavigation();
    setupTheme();
    setupLanguage();
    setupModals();
    setTimeout(() => {
        renderTestCards();
        renderGames();
        loadHistory();
        updateTranslations();
    }, 100);
});

// Navigation Functions
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.currentTarget.dataset.page;
            switchPage(page);
            document.getElementById('main-nav-links').classList.remove('open');
        });
    });

    document.getElementById('hamburger').addEventListener('click', () => {
        const nav = document.getElementById('main-nav-links');
        nav.classList.toggle('open');
    });
}

function switchPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    const page = document.getElementById(pageId + 'Page');
    if (page) {
        page.classList.add('active');
    }

    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`[data-page="${pageId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    const navbar = document.querySelector('.navbar');
    if (pageId === 'test') {
        navbar.style.display = 'none';
    } else {
        navbar.style.display = 'block';
    }
}

// Theme and Language
function setupTheme() {
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? '🌙' : '☀️';
    });

    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
}

function setupLanguage() {
    const langToggle = document.getElementById('langToggle');
    
    // Set default language to 'uz' if not set
    const savedLang = localStorage.getItem('language');
    if (!savedLang) {
        currentLang = 'uz';
        localStorage.setItem('language', 'uz');
    } else {
        currentLang = savedLang;
    }
    
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'uz' ? 'en' : currentLang === 'en' ? 'ru' : 'uz';
        localStorage.setItem('language', currentLang);
        // Re-render everything when language changes
        updateTranslations();
        renderTestCards();
        renderGames();
        loadHistory();
    });
    
    updateTranslations();
}

function updateTranslations() {
    console.log('Updating translations to:', currentLang);
    
    // Update all elements with data-translate-key attribute
    document.querySelectorAll('[data-translate-key]').forEach(el => {
        const key = el.getAttribute('data-translate-key');
        if (translations[currentLang] && translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
            console.log(`Updated ${key}: ${translations[currentLang][key]}`);
        }
    });
    
    // Update placeholder attributes
    document.querySelectorAll('[data-placeholder-key]').forEach(el => {
        const key = el.getAttribute('data-placeholder-key');
        if (translations[currentLang] && translations[currentLang][key]) {
            el.placeholder = translations[currentLang][key];
        }
    });
    
    // Update subject titles in test cards
    document.querySelectorAll('[data-subject-key]').forEach(el => {
        const key = el.getAttribute('data-subject-key');
        if (translations[currentLang] && translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
    
    // Update all select dropdowns (difficulty and question count)
    document.querySelectorAll('.difficulty-select').forEach(select => {
        const options = select.querySelectorAll('option');
        options.forEach(option => {
            const value = option.value;
            if (value === 'easy') {
                option.textContent = translations[currentLang].easy;
            } else if (value === 'medium') {
                option.textContent = translations[currentLang].medium;
            } else if (value === 'hard') {
                option.textContent = translations[currentLang].hard;
            } else if (value === '') {
                option.textContent = translations[currentLang].select_option;
            } else if (value === '10') {
                option.textContent = `10 ${translations[currentLang].questions}`;
            } else if (value === '20') {
                option.textContent = `20 ${translations[currentLang].questions}`;
            } else if (value === '50') {
                option.textContent = `50 ${translations[currentLang].questions}`;
            }
        });
    });
    
    // Update language toggle button
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.textContent = currentLang.toUpperCase();
    }
}

// Auth Functions
function setupModals() {
    document.getElementById('loginBtn').addEventListener('click', () => {
        document.getElementById('loginModal').classList.add('show');
    });

    document.getElementById('registerBtn').addEventListener('click', () => {
        document.getElementById('registerModal').classList.add('show');
    });

    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            document.getElementById('loginModal').classList.remove('show');
            updateNavbar();
            alert('Xush kelibsiz, ' + user.fullName);
            document.getElementById('loginForm').reset();
        } else {
            alert('Email yoki parol noto\'g\'ri');
        }
    });

    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fullName = document.getElementById('regFullName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;

        if (password.length < 8) {
            alert('Parol eng kami 8 ta belgidan iborat bo\'lishi kerak');
            return;
        }

        if (password !== confirmPassword) {
            alert('Parollar mos kelmadi');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ fullName, email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                // Serverdan kelgan xatolikni ko'rsatish
                throw new Error(data.message || 'Serverda xatolik yuz berdi');
            }

            // Muvaffaqiyatli ro'yxatdan o'tgandan keyin
            const newUser = { fullName, email }; // Serverdan kelgan ma'lumotni ishlatish yaxshiroq
            currentUser = newUser;
            localStorage.setItem('currentUser', JSON.stringify(newUser)); // Sessiyani saqlab qolish
            document.getElementById('registerModal').classList.remove('show');
            updateNavbar();
            alert('Ro\'yxatdan o\'tish muvaffaqiyatli!');
            document.getElementById('registerForm').reset();

        } catch (error) {
            alert('Xatolik: ' + error.message);
        }
    });
}

function loadCurrentUser() {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
        currentUser = JSON.parse(saved);
        updateNavbar();
    }
}

function updateNavbar() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (currentUser) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-block';
        logoutBtn.textContent = 'Chiqish (' + currentUser.fullName + ')';
    } else {
        loginBtn.style.display = 'inline-block';
        registerBtn.style.display = 'inline-block';
        logoutBtn.style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateNavbar();
    switchPage('home');
    alert('Siz chiqib ketingiz');
}

document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
});

// Test Functions
function renderTestCards() {
    const grid = document.getElementById('testsGrid');
    if (!grid) return;

    const subjects = [
        { id: 'math', icon: 'fa-calculator' },
        { id: 'english', icon: 'fa-book' },
        { id: 'logic', icon: 'fa-brain' },
        { id: 'programming', icon: 'fa-laptop-code' },
        { id: 'russian', icon: 'fa-language' },
        { id: 'history', icon: 'fa-history' },
        { id: 'geography', icon: 'fa-globe' },
        { id: 'biology', icon: 'fa-dna' },
        { id: 'chemistry', icon: 'fa-flask' },
        { id: 'physics', icon: 'fa-atom' }
    ];

    grid.innerHTML = subjects.map(subject => `
        <div class="test-card">
            <div class="test-card-header">
                <div class="test-icon"><i class="fas ${subject.icon}"></i></div>
                <div class="test-title" data-subject-key="${subject.id}">${translations[currentLang][subject.id] || subject.id}</div>
            </div>
            <p class="test-description" data-translate-key="difficulty_available">3 daraja mavjud</p>
            
            <label data-translate-key="select_difficulty">${translations[currentLang].select_difficulty}:</label>
            <select class="difficulty-select" id="${subject.id}-difficulty" onchange="updateQuestionOptions('${subject.id}')">
                <option value="" data-option-select="true">-- Tanlang --</option>
                <option value="easy" data-option-key="easy">${translations[currentLang].easy}</option>
                <option value="medium" data-option-key="medium">${translations[currentLang].medium}</option>
                <option value="hard" data-option-key="hard">${translations[currentLang].hard}</option>
            </select>

            <label style="margin-top: 10px; display: block;" data-translate-key="select_questions">${translations[currentLang].select_questions}:</label>
            <select class="difficulty-select" id="${subject.id}-count" style="display: none;">
                <option value="10">10 ${translations[currentLang].questions}</option>
                <option value="20" selected>20 ${translations[currentLang].questions}</option>
                <option value="50">50 ${translations[currentLang].questions}</option>
            </select>

            <button class="btn btn-primary test-start-btn" id="${subject.id}-start-btn" onclick="startTest('${subject.id}')" style="display: none; margin-top: 10px;" data-translate-key="start_button">
                ${translations[currentLang].start_button}
            </button>
        </div>
    `).join('');
}

function updateQuestionOptions(subject) {
    const select = document.getElementById(subject + '-difficulty');
    const countSelect = document.getElementById(subject + '-count');
    const startBtn = document.getElementById(subject + '-start-btn');
    
    if (select && countSelect && startBtn) {
        if (select.value) {
            countSelect.style.display = 'block';
            startBtn.style.display = 'block';
        } else {
            countSelect.style.display = 'none';
            startBtn.style.display = 'none';
        }
    }
}

function startTest(subject) {
    if (!currentUser) {
        alert('Testni boshlash uchun ro\'yxatdan o\'tish kerak');
        document.getElementById('registerModal').classList.add('show');
        return;
    }

    const select = document.getElementById(subject + '-difficulty');
    const countSelect = document.getElementById(subject + '-count');
    const difficulty = select ? select.value : 'easy';
    const count = countSelect ? parseInt(countSelect.value) : 20;
    
    if (!difficulty) {
        alert('Daraja tanlang');
        return;
    }

    currentTestSubject = subject;
    currentTestDifficulty = difficulty;
    currentTestCount = count;
    currentTestQuestions = getRandomQuestions(subject, count, difficulty);
    
    if (currentTestQuestions.length < count) {
        alert(`Bu bo'limda faqat ${currentTestQuestions.length} ta savol mavjud. Test ${currentTestQuestions.length} ta savol bilan boshlanadi.`);
        if (currentTestQuestions.length === 0) return;
        return;
    }

    currentQuestion = 0;
    userAnswers = new Array(currentTestQuestions.length).fill(null);
    timeLeft = getTimeLimit(count);
    testActive = true;

    switchPage('test');
    renderQuestion();
    startTimer();
}

function getRandomQuestions(subject, count, difficulty) {
    if (!testQuestions[subject] || !testQuestions[subject][difficulty]) {
        return [];
    }
    const questions = testQuestions[subject][difficulty];
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, questions.length));
}

function getTimeLimit(count) {
    if (count <= 10) return 15 * 60;
    if (count <= 20) return 25 * 60;
    return 35 * 60;
}

function renderQuestion() {
    if (currentQuestion >= currentTestQuestions.length) {
        finishTest();
        return;
    }

    const q = currentTestQuestions[currentQuestion];
    const container = document.getElementById('questionsContainer');
    
    container.innerHTML = `
        <div class="question-block">
            <div class="question-text">${currentQuestion + 1}. ${q.question}</div>
            <div class="options">
                ${q.options.map((opt, idx) => `
                    <label class="option ${userAnswers[currentQuestion] === idx ? 'selected' : ''}">
                        <input type="radio" name="answer" value="${idx}" ${userAnswers[currentQuestion] === idx ? 'checked' : ''} 
                            onchange="selectAnswer(${idx})">
                        ${opt}
                    </label>
                `).join('')}
            </div>
        </div>
    `;

    document.getElementById('questionNumber').textContent = `${currentQuestion + 1} / ${currentTestQuestions.length}`;
}

function selectAnswer(idx) {
    userAnswers[currentQuestion] = idx;
    document.querySelectorAll('.option').forEach((opt, i) => {
        opt.classList.toggle('selected', i === idx);
    });
}

function nextQuestion() {
    if (currentQuestion < currentTestQuestions.length - 1) {
        currentQuestion++;
        renderQuestion();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
}

function startTimer() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            finishTest();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timerEl = document.getElementById('timer');
    timerEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    timerEl.classList.remove('warning', 'danger');
    if (timeLeft < 60) timerEl.classList.add('danger');
    else if (timeLeft < 300) timerEl.classList.add('warning');
}

function finishTest() {
    testActive = false;
    if (timer) clearInterval(timer);

    let correct = 0;
    userAnswers.forEach((answer, idx) => {
        if (answer === currentTestQuestions[idx].correct) correct++;
    });

    const score = Math.round((correct / currentTestQuestions.length) * 100);
    const passed = correct >= 18;
    
    const result = {
        subject: currentTestSubject,
        difficulty: currentTestDifficulty,
        questionCount: currentTestCount,
        date: new Date().toLocaleString(),
        score: score,
        correct: correct,
        total: currentTestQuestions.length,
        passed: passed,
        answers: userAnswers,
        questions: currentTestQuestions
    };

    let history = JSON.parse(localStorage.getItem('testHistory') || '[]');
    history.push(result);
    localStorage.setItem('testHistory', JSON.stringify(history));

    showResults(result);
}

function showResults(result) {
    const scoreDisplay = document.getElementById('scoreDisplay');
    const reviewDiv = document.getElementById('answersReview');

    const statusText = result.passed ? translations[currentLang].passed : translations[currentLang].failed;
    
    scoreDisplay.innerHTML = `
        <div style="font-size: 2rem; color: ${result.passed ? '#00ff88' : '#ff4757'}; margin-bottom: 1rem;">
            ${statusText}
        </div>
        <div class="score-percentage">${result.score}%</div>
        <div>${translations[currentLang].correct_answers}: ${result.correct}/${result.total}</div>
    `;

    reviewDiv.innerHTML = result.questions.map((q, idx) => {
        const userAns = result.answers[idx];
        const isCorrect = userAns === q.correct;
        return `
            <div class="answer-review-item ${isCorrect ? 'correct' : 'incorrect'}">
                <div class="answer-question">${idx + 1}. ${q.question}</div>
                <div class="answer-user">Javobingiz: ${q.options[userAns] || 'Belgilangan emas'}</div>
                <div class="answer-correct">To'g'ri javob: ${q.options[q.correct]}</div>
                <div class="answer-explanation">${q.explanation}</div>
            </div>
        `;
    }).join('');

    switchPage('results');
    loadHistory();
}

function exitTest() {
    if (confirm('Testdan chiqmoqchimisiz? Natija saqlanmaydi.')) {
        testActive = false;
        if (timer) clearInterval(timer);
        switchPage('tests');
    }
}

// Games
function renderGames() {
    const grid = document.getElementById('gamesGrid');
    if (!grid) return;

    const gameTitles = {
        uz: ['Matematik O\'yin', 'Soz O\'yin', 'Mantiq O\'yini', 'Kod O\'yini'],
        en: ['Math Game', 'Word Game', 'Logic Game', 'Code Game'],
        ru: ['Математическая игра', 'Словесная игра', 'Логическая игра', 'Игра в коды']
    };
    
    const gameDescriptions = {
        uz: 'O\'zing bilimini sinab ko\'r',
        en: 'Test your knowledge',
        ru: 'Проверьте свои знания'
    };
    
    const playButtonText = {
        uz: 'O\'ynash',
        en: 'Play',
        ru: 'Играть'
    };

    const games = [
        { id: 'math-game', icon: 'fa-plus' },
        { id: 'word-game', icon: 'fa-spell-check' },
        { id: 'logic-game', icon: 'fa-puzzle-piece' },
        { id: 'code-game', icon: 'fa-code' }
    ];

    grid.innerHTML = games.map((game, idx) => `
        <div class="game-card" onclick="startGame('${game.id}')">
            <div class="game-icon"><i class="fas ${game.icon}"></i></div>
            <div class="game-title">${gameTitles[currentLang][idx]}</div>
            <p class="game-description">${gameDescriptions[currentLang]}</p>
            <button class="btn btn-primary">${playButtonText[currentLang]}</button>
        </div>
    `).join('');
}

function startGame(gameId) {
    if (!currentUser) {
        alert('O\'yin o\'ynash uchun ro\'yxatdan o\'tish kerak');
        return;
    }
    alert(gameId + ' o\'yini tez orada mavjud bo\'ladi');
}

// History
function loadHistory() {
    const container = document.getElementById('historyContainer');
    if (!container) return;

    const history = JSON.parse(localStorage.getItem('testHistory') || '[]');
    
    const emptyMessage = {
        uz: 'Hali biron test yechilmagan',
        en: 'No tests completed yet',
        ru: 'Тесты еще не сданы'
    };
    
    const difficultyLabel = {
        uz: 'Daraja:',
        en: 'Level:',
        ru: 'Уровень:'
    };
    
    const questionLabel = {
        uz: 'savol',
        en: 'questions',
        ru: 'вопросов'
    };
    
    if (history.length === 0) {
        container.innerHTML = `<p style="color: var(--text-secondary);">${emptyMessage[currentLang]}</p>`;
        return;
    }

    container.innerHTML = history.reverse().map(item => `
        <div class="history-item">
            <div class="history-info">
                <h3>${translations[currentLang][item.subject] || item.subject}</h3>
                <p>${item.date} - ${item.questionCount} ${questionLabel[currentLang]}</p>
                <p>${difficultyLabel[currentLang]} ${translations[currentLang][item.difficulty]}</p>
            </div>
            <div class="history-score" style="color: ${item.passed ? '#00ff88' : '#ff4757'}">${item.score}%</div>
        </div>
    `).join('');
}

// Admin Panel
function openAdminPanel() {
    const pin = prompt('Admin PIN kiritish:');
    if (pin === '1234') {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const content = document.getElementById('adminContent');
        content.innerHTML = users.map(user => `
            <div class="user-item">
                <p><strong>Ismi:</strong> ${user.fullName}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>ID:</strong> ${user.id}</p>
            </div>
        `).join('');
        document.getElementById('adminPanel').style.display = 'flex';
    } else {
        alert('PIN noto\'g\'ri');
    }
}

function closeAdminPanel() {
    document.getElementById('adminPanel').style.display = 'none';
}
