/*
 * HU Freshman Hub - Interactive JavaScript
 * Designed for Android phones and SPCK Editor
 * Author: Abreham Getahun | Phone: 0926780250 | Email: abrehamgetahun824@gmail.com
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initThemeSwitcher();
    initFontSizeControls();
    initCourseFilter();
    initAIAssistant();
    initQuizSystem();
    initBackToTop();
    
    // Set initial active section
    const initialSection = window.location.hash || '#home';
    switchSection(initialSection.substring(1));
    
    // Update URL hash when section changes
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.substring(1) || 'home';
        switchSection(hash);
    });
});

// ======================
// NAVIGATION MANAGEMENT
// ======================

function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger to X
        const bars = hamburger.querySelectorAll('.bar');
        if (navMenu.classList.contains('active')) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });
    
    // Handle navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target section from href
            const targetId = this.getAttribute('href').substring(1);
            
            // Update URL hash
            window.location.hash = targetId;
            
            // Switch to target section
            switchSection(targetId);
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const bars = hamburger.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    });
}

function switchSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active-section');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active-section');
    } else {
        // Fallback to home if section not found
        document.getElementById('home').classList.add('active-section');
    }
    
    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top of section
    window.scrollTo(0, 0);
}

// ======================
// THEME SWITCHER
// ======================

function initThemeSwitcher() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or use default
    const savedTheme = localStorage.getItem('hu-theme') || 'light';
    setTheme(savedTheme);
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('hu-theme', newTheme);
    });
    
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        
        // Update icon
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeToggle.setAttribute('aria-label', 'Switch to light mode');
        } else {
            themeIcon.className = 'fas fa-moon';
            themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        }
    }
}

// ======================
// FONT SIZE CONTROLS
// ======================

function initFontSizeControls() {
    const decreaseBtn = document.querySelector('.decrease-font');
    const increaseBtn = document.querySelector('.increase-font');
    
    // Get saved font size or use default
    const savedFontSize = localStorage.getItem('hu-font-size') || 16;
    setFontSize(savedFontSize);
    
    // Decrease font size
    decreaseBtn.addEventListener('click', function() {
        const currentSize = parseInt(getComputedStyle(document.documentElement).fontSize);
        const newSize = Math.max(12, currentSize - 1);
        setFontSize(newSize);
    });
    
    // Increase font size
    increaseBtn.addEventListener('click', function() {
        const currentSize = parseInt(getComputedStyle(document.documentElement).fontSize);
        const newSize = Math.min(22, currentSize + 1);
        setFontSize(newSize);
    });
    
    function setFontSize(size) {
        document.documentElement.style.fontSize = `${size}px`;
        localStorage.setItem('hu-font-size', size);
    }
}

// ======================
// COURSE FILTER
// ======================

function initCourseFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Get filter value
            const filter = this.getAttribute('data-filter');
            
            // Show/hide course cards based on filter
            courseCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ======================
// AI ASSISTANT
// ======================

function initAIAssistant() {
    const chatContainer = document.getElementById('chatContainer');
    const userInput = document.getElementById('userInput');
    const sendButton = document.getElementById('sendButton');
    const quickQuestions = document.querySelectorAll('.quick-question');
    
    // Predefined educational responses
    const aiResponses = {
        // Logic responses
        "what is deductive reasoning?": "Deductive reasoning is a logical process where a conclusion is based on the concordance of multiple premises that are generally assumed to be true. It moves from general principles to specific conclusions. Example: All humans are mortal (premise 1). Socrates is human (premise 2). Therefore, Socrates is mortal (conclusion).",
        "what is inductive reasoning?": "Inductive reasoning is a logical process where multiple premises, all believed true or found true most of the time, are combined to obtain a specific conclusion. It moves from specific observations to general principles. Example: The sun has risen every day of my life (observation). Therefore, the sun will rise tomorrow (conclusion).",
        "explain deductive vs inductive": "Deductive reasoning moves from general to specific with necessarily true conclusions if premises are true. Inductive reasoning moves from specific to general with probably true conclusions. Deductive: All A are B, C is A, therefore C is B. Inductive: Based on patterns and observations.",
        "what are logical fallacies?": "Logical fallacies are errors in reasoning that invalidate arguments. Common fallacies include: Ad Hominem (attacking the person), Straw Man (misrepresenting argument), False Cause (assuming causation from correlation), Appeal to Emotion (using feelings as evidence), and Slippery Slope (unwarranted chain of events).",
        
        // Math responses
        "explain sets in mathematics": "A set is a collection of distinct objects, considered as an object in its own right. Sets are fundamental objects in mathematics. Notation: {1, 2, 3} for listing elements. Operations include union (A∪B), intersection (A∩B), and complement (A'). Venn diagrams visually represent set relationships.",
        "what are functions in math?": "A function is a relation between a set of inputs (domain) and a set of possible outputs (codomain) where each input is related to exactly one output. Notation: f: X → Y. For every x in X, there is exactly one y in Y such that (x, y) ∈ f. The set of all outputs is called the range.",
        "explain logic symbols": "Common logic symbols: ∀ (for all, universal quantifier), ∃ (there exists, existential quantifier), ¬ (not, negation), ∧ (and, conjunction), ∨ (or, disjunction), → (implies, conditional), ↔ (if and only if, biconditional). These symbols allow precise expression of mathematical statements.",
        
        // Physics responses
        "explain newton's first law": "Newton's First Law (Law of Inertia): An object at rest stays at rest, and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force. This law introduces the concept of inertia - the tendency of objects to resist changes in their state of motion.",
        "what is the difference between scalars and vectors?": "Scalars have magnitude only (mass, time, temperature, speed). Vectors have both magnitude and direction (force, velocity, acceleration, displacement). Vector operations include addition (head-to-tail method) and subtraction. Vectors can be broken into components (x, y, z) for analysis.",
        "define vectors in physics": "In physics, a vector is a quantity that has both magnitude and direction. Examples include displacement, velocity, acceleration, force, and momentum. Vectors are represented by arrows where length indicates magnitude and arrowhead indicates direction. They follow specific mathematical rules for addition and subtraction.",
        "explain work energy power": "Work (W) is force applied over a distance: W = F·d·cosθ. Energy is the capacity to do work: Kinetic Energy (KE = ½mv²) and Potential Energy (PE = mgh). Power is the rate of doing work: P = W/t. The Work-Energy Theorem states work done equals change in kinetic energy.",
        
        // English responses
        "what are the parts of speech?": "The eight parts of speech: 1) Noun (person, place, thing, idea), 2) Pronoun (replaces noun: he, she, it), 3) Verb (action or state), 4) Adjective (describes noun), 5) Adverb (modifies verb, adjective, adverb), 6) Preposition (shows relationship: in, on, at), 7) Conjunction (connects: and, but, or), 8) Interjection (expresses emotion: wow!).",
        "explain sentence types": "Four sentence types: 1) Simple (one independent clause), 2) Compound (two independent clauses joined), 3) Complex (one independent + one dependent clause), 4) Compound-complex (two independent + one dependent). Example: Simple: I study. Compound: I study, and I learn. Complex: When I study, I learn. Compound-complex: When I study, I learn, and I succeed.",
        "how to write a paragraph": "A paragraph should have: 1) Topic sentence (main idea), 2) Supporting sentences (evidence, examples, explanations), 3) Concluding sentence (summary or transition). Good paragraphs have unity (one main idea) and coherence (logical flow between sentences). Typically 3-8 sentences.",
        
        // Psychology responses
        "explain classical conditioning": "Classical conditioning (Pavlov) is learning through association. A neutral stimulus becomes associated with a meaningful stimulus and acquires the capacity to elicit a similar response. Example: Dog salivates (response) to food (unconditioned stimulus). Bell (neutral) paired with food. Eventually, bell alone (conditioned stimulus) causes salivation (conditioned response).",
        "what is operant conditioning": "Operant conditioning (Skinner) is learning through consequences of behavior. Reinforcement increases behavior frequency. Positive reinforcement adds something pleasant. Negative reinforcement removes something unpleasant. Punishment decreases behavior frequency. Positive punishment adds something unpleasant. Negative punishment removes something pleasant.",
        "explain rights and responsibilities": "Citizen rights include freedom, equality, participation in governance, and fair treatment under law. Responsibilities include obeying laws, paying taxes, voting, jury duty, and defending the country. Rights come with responsibilities - exercising rights while respecting others' rights maintains social harmony.",
        
        // Default responses
        "default": "I can help explain concepts from Logic, Mathematics, Physics, Communicative English, and General Psychology. Try asking specific questions like 'Explain Newton's laws' or 'What are logical fallacies?' You can also use the quick question buttons above for common questions.",
        "hello": "Hello! I'm your HU Academic Assistant. I can help explain course concepts from Logic, Math, Physics, English, and Psychology. What would you like to know about?",
        "hi": "Hi there! I'm here to help with your freshman course questions. Try asking about a specific topic or use the quick question buttons above.",
        "thank you": "You're welcome! Keep studying and don't hesitate to ask if you have more questions. Success in your studies!",
        "thanks": "You're welcome! Remember that consistent study is key to academic success. Good luck with your courses!"
    };
    
    // Send message function
    function sendMessage() {
        const userMessage = userInput.value.trim().toLowerCase();
        
        if (!userMessage) return;
        
        // Add user message to chat
        addMessageToChat(userMessage, 'user');
        
        // Clear input
        userInput.value = '';
        
        // Generate AI response
        setTimeout(() => {
            const aiResponse = generateAIResponse(userMessage);
            addMessageToChat(aiResponse, 'ai');
        }, 500);
    }
    
    // Add message to chat UI
    function addMessageToChat(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}-message`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        if (sender === 'ai') {
            avatarDiv.innerHTML = '<i class="fas fa-robot"></i>';
            contentDiv.innerHTML = `<p>${message}</p>`;
        } else {
            avatarDiv.innerHTML = '<i class="fas fa-user"></i>';
            contentDiv.innerHTML = `<p>${message}</p>`;
        }
        
        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentDiv);
        
        chatContainer.appendChild(messageDiv);
        
        // Scroll to bottom
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    // Generate AI response
    function generateAIResponse(userMessage) {
        // Check for exact matches
        for (const [key, response] of Object.entries(aiResponses)) {
            if (userMessage.includes(key)) {
                return response;
            }
        }
        
        // Check for keyword matches
        const keywords = {
            'logic': 'logic',
            'fallacy': 'logical fallacies',
            'deductive': 'deductive reasoning',
            'inductive': 'inductive reasoning',
            'math': 'sets in mathematics',
            'function': 'functions in math',
            'set': 'sets in mathematics',
            'physics': 'vectors in physics',
            'newton': "newton's first law",
            'vector': 'vectors in physics',
            'scalar': 'scalars and vectors',
            'english': 'parts of speech',
            'grammar': 'parts of speech',
            'paragraph': 'how to write a paragraph',
            'sentence': 'sentence types',
            'psychology': 'classical conditioning',
            'conditioning': 'classical conditioning',
            'civics': 'rights and responsibilities',
            'rights': 'rights and responsibilities'
        };
        
        for (const [keyword, responseKey] of Object.entries(keywords)) {
            if (userMessage.includes(keyword)) {
                return aiResponses[responseKey] || aiResponses['default'];
            }
        }
        
        // Default response
        return aiResponses['default'];
    }
    
    // Event listeners
    sendButton.addEventListener('click', sendMessage);
    
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Quick question buttons
    quickQuestions.forEach(button => {
        button.addEventListener('click', function() {
            const question = this.getAttribute('data-question');
            userInput.value = question;
            sendMessage();
        });
    });
    
    // Note for future AI API integration:
    /*
     * To integrate with a real AI API (OpenAI, Hugging Face, custom model):
     * 1. Replace the generateAIResponse function with an API call
     * 2. Add an API key storage mechanism (with user consent)
     * 3. Implement error handling for network issues
     * 4. Add loading indicators during API calls
     * 5. Consider implementing local caching for offline use
     * 
     * Example OpenAI integration:
     * 
     * async function generateAIResponse(userMessage) {
     *   const response = await fetch('https://api.openai.com/v1/chat/completions', {
     *     method: 'POST',
     *     headers: {
     *       'Content-Type': 'application/json',
     *       'Authorization': `Bearer ${API_KEY}`
     *     },
     *     body: JSON.stringify({
     *       model: 'gpt-3.5-turbo',
     *       messages: [
     *         {role: 'system', content: 'You are a helpful assistant for Haramaya University freshman students.'},
     *         {role: 'user', content: userMessage}
     *       ],
     *       max_tokens: 500
     *     })
     *   });
     *   
     *   const data = await response.json();
     *   return data.choices[0].message.content;
     * }
     */
}

// ======================
// QUIZ SYSTEM
// ======================

function initQuizSystem() {
    const quizCards = document.querySelectorAll('.start-quiz');
    const quizContainer = document.getElementById('quizContainer');
    const quizTitle = document.getElementById('quizTitle');
    const questionText = document.getElementById('questionText');
    const optionsContainer = document.getElementById('optionsContainer');
    const currentQuestionSpan = document.getElementById('currentQuestion');
    const totalQuestionsSpan = document.getElementById('totalQuestions');
    const prevButton = document.getElementById('prevButton');
    const nextButton = document.getElementById('nextButton');
    const submitButton = document.getElementById('submitButton');
    const resultsContainer = document.getElementById('resultsContainer');
    const restartButton = document.getElementById('restartQuiz');
    const backToQuizzesButton = document.getElementById('backToQuizzes');
    
    // Quiz data
    const quizzes = {
        logic: {
            title: "Logic Quiz",
            questions: [
                {
                    question: "What is the study of correct reasoning called?",
                    options: ["Psychology", "Logic", "Mathematics", "Philosophy"],
                    correct: 1
                },
                {
                    question: "Which type of argument moves from general principles to specific conclusions?",
                    options: ["Inductive", "Deductive", "Abductive", "Reductive"],
                    correct: 1
                },
                {
                    question: "In an argument, what are the statements that provide evidence called?",
                    options: ["Conclusions", "Premises", "Hypotheses", "Theses"],
                    correct: 1
                },
                {
                    question: "What fallacy involves attacking the person instead of their argument?",
                    options: ["Straw Man", "False Cause", "Ad Hominem", "Slippery Slope"],
                    correct: 2
                },
                {
                    question: "A sound argument must be:",
                    options: ["Valid with true premises", "Persuasive to most people", "Based on emotions", "Long and detailed"],
                    correct: 0
                }
            ]
        },
        math: {
            title: "Mathematics Quiz",
            questions: [
                {
                    question: "What is a collection of distinct objects called?",
                    options: ["Function", "Set", "Relation", "Group"],
                    correct: 1
                },
                {
                    question: "Which symbol represents 'for all' in logic?",
                    options: ["∃", "∀", "∈", "⊆"],
                    correct: 1
                },
                {
                    question: "What type of relation pairs each input with exactly one output?",
                    options: ["Set", "Function", "Subset", "Domain"],
                    correct: 1
                },
                {
                    question: "In set theory, what does A ∩ B represent?",
                    options: ["Union of A and B", "Complement of A", "Intersection of A and B", "Difference of A and B"],
                    correct: 2
                },
                {
                    question: "Which proof method uses a base case and inductive step?",
                    options: ["Direct proof", "Proof by contradiction", "Proof by induction", "Proof by counterexample"],
                    correct: 2
                }
            ]
        },
        physics: {
            title: "Physics Quiz",
            questions: [
                {
                    question: "Which quantity has both magnitude and direction?",
                    options: ["Scalar", "Vector", "Tensor", "Unit"],
                    correct: 1
                },
                {
                    question: "What does Newton's First Law describe?",
                    options: ["F = ma", "Action-reaction pairs", "Inertia", "Gravitation"],
                    correct: 2
                },
                {
                    question: "What is the formula for kinetic energy?",
                    options: ["mgh", "½mv²", "Fd", "ma"],
                    correct: 1
                },
                {
                    question: "In a closed system, what is conserved during collisions?",
                    options: ["Energy only", "Momentum only", "Both energy and momentum", "Neither energy nor momentum"],
                    correct: 2
                },
                {
                    question: "What is the rate of doing work called?",
                    options: ["Energy", "Force", "Power", "Efficiency"],
                    correct: 2
                }
            ]
        },
        english: {
            title: "Communicative English Quiz",
            questions: [
                {
                    question: "Which part of speech describes a noun?",
                    options: ["Adverb", "Verb", "Adjective", "Preposition"],
                    correct: 2
                },
                {
                    question: "What type of sentence has one independent clause?",
                    options: ["Simple", "Compound", "Complex", "Compound-complex"],
                    correct: 0
                },
                {
                    question: "Which sentence introduces the main idea of a paragraph?",
                    options: ["Supporting sentence", "Concluding sentence", "Topic sentence", "Transition sentence"],
                    correct: 2
                },
                {
                    question: "What should an essay introduction contain?",
                    options: ["Hook, background, thesis", "Examples only", "Conclusion summary", "Body paragraphs"],
                    correct: 0
                },
                {
                    question: "Which is NOT a part of speech?",
                    options: ["Noun", "Verb", "Paragraph", "Adjective"],
                    correct: 2
                }
            ]
        },
        psychology: {
            title: "General Psychology Quiz",
            questions: [
                {
                    question: "Who conducted the famous classical conditioning experiments with dogs?",
                    options: ["Skinner", "Pavlov", "Bandura", "Freud"],
                    correct: 1
                },
                {
                    question: "What type of learning involves consequences strengthening behavior?",
                    options: ["Classical conditioning", "Operant conditioning", "Observational learning", "Cognitive learning"],
                    correct: 1
                },
                {
                    question: "Which is a citizen responsibility?",
                    options: ["Freedom of speech", "Right to vote", "Obeying laws", "Right to education"],
                    correct: 2
                },
                {
                    question: "What does the 'nature vs nurture' debate concern?",
                    options: ["Genetics vs environment", "Rights vs responsibilities", "Learning vs instinct", "Individual vs society"],
                    correct: 0
                },
                {
                    question: "What is the scientific study of mind and behavior called?",
                    options: ["Sociology", "Psychology", "Anthropology", "Philosophy"],
                    correct: 1
                }
            ]
        }
    };
    
    let currentQuiz = null;
    let currentQuestionIndex = 0;
    let userAnswers = [];
    let quizCompleted = false;
    
    // Start quiz when a quiz card is clicked
    quizCards.forEach(card => {
        card.addEventListener('click', function() {
            const quizType = this.getAttribute('data-quiz');
            startQuiz(quizType);
        });
    });
    
    // Start a quiz
    function startQuiz(quizType) {
        currentQuiz = quizzes[quizType];
        currentQuestionIndex = 0;
        userAnswers = new Array(currentQuiz.questions.length).fill(null);
        quizCompleted = false;
        
        // Update UI
        quizTitle.textContent = currentQuiz.title;
        totalQuestionsSpan.textContent = currentQuiz.questions.length;
        
        // Show quiz container, hide selection
        document.querySelector('.quiz-selection').style.display = 'none';
        quizContainer.classList.add('active');
        resultsContainer.style.display = 'none';
        
        // Load first question
        loadQuestion();
    }
    
    // Load a question
    function loadQuestion() {
        const question = currentQuiz.questions[currentQuestionIndex];
        
        // Update question text
        questionText.textContent = question.question;
        
        // Update progress
        currentQuestionSpan.textContent = currentQuestionIndex + 1;
        
        // Clear options
        optionsContainer.innerHTML = '';
        
        // Create options
        question.options.forEach((option, index) => {
            const optionButton = document.createElement('button');
            optionButton.className = 'option';
            optionButton.textContent = option;
            
            // Check if this option was previously selected
            if (userAnswers[currentQuestionIndex] === index) {
                optionButton.classList.add('selected');
            }
            
            // Check if quiz is completed and this is the correct answer
            if (quizCompleted && index === question.correct) {
                optionButton.classList.add('correct');
            }
            
            // Check if quiz is completed, this was selected, and it's incorrect
            if (quizCompleted && userAnswers[currentQuestionIndex] === index && index !== question.correct) {
                optionButton.classList.add('incorrect');
            }
            
            optionButton.addEventListener('click', () => selectOption(index));
            optionsContainer.appendChild(optionButton);
        });
        
        // Update navigation buttons
        prevButton.disabled = currentQuestionIndex === 0;
        
        if (currentQuestionIndex === currentQuiz.questions.length - 1) {
            nextButton.style.display = 'none';
            submitButton.style.display = 'block';
        } else {
            nextButton.style.display = 'block';
            submitButton.style.display = 'none';
        }
    }
    
    // Select an option
    function selectOption(optionIndex) {
        if (quizCompleted) return;
        
        userAnswers[currentQuestionIndex] = optionIndex;
        
        // Update UI to show selected option
        const options = document.querySelectorAll('.option');
        options.forEach((option, index) => {
            option.classList.remove('selected');
            if (index === optionIndex) {
                option.classList.add('selected');
            }
        });
    }
    
    // Navigation buttons
    prevButton.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            loadQuestion();
        }
    });
    
    nextButton.addEventListener('click', () => {
        if (currentQuestionIndex < currentQuiz.questions.length - 1) {
            currentQuestionIndex++;
            loadQuestion();
        }
    });
    
    // Submit quiz
    submitButton.addEventListener('click', () => {
        quizCompleted = true;
        
        // Calculate score
        let score = 0;
        currentQuiz.questions.forEach((question, index) => {
            if (userAnswers[index] === question.correct) {
                score++;
            }
        });
        
        // Display results
        const percentage = Math.round((score / currentQuiz.questions.length) * 100);
        let message = '';
        
        if (percentage >= 80) {
            message = 'Excellent! You have a strong understanding of this material.';
        } else if (percentage >= 60) {
            message = 'Good job! You understand the basics but could review some topics.';
        } else {
            message = 'Keep studying! Review the course notes and try the quiz again.';
        }
        
        resultsContainer.innerHTML = `
            <h3>Quiz Results</h3>
            <p>You scored <strong>${score} out of ${currentQuiz.questions.length}</strong> (${percentage}%)</p>
            <p>${message}</p>
            <div class="question-review">
                <h4>Question Review:</h4>
                ${currentQuiz.questions.map((question, index) => `
                    <div class="review-item ${userAnswers[index] === question.correct ? 'correct' : 'incorrect'}">
                        <p><strong>Q${index + 1}:</strong> ${question.question}</p>
                        <p>Your answer: ${question.options[userAnswers[index]] || 'Not answered'}</p>
                        ${userAnswers[index] !== question.correct ? `<p>Correct answer: ${question.options[question.correct]}</p>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
        
        resultsContainer.style.display = 'block';
        
        // Reload current question to show correct/incorrect highlighting
        loadQuestion();
    });
    
    // Restart quiz
    restartButton.addEventListener('click', () => {
        startQuiz(Object.keys(quizzes).find(key => quizzes[key].title === currentQuiz.title));
    });
    
    // Back to quiz selection
    backToQuizzesButton.addEventListener('click', () => {
        quizContainer.classList.remove('active');
        document.querySelector('.quiz-selection').style.display = 'grid';
    });
}

// ======================
// BACK TO TOP BUTTON
// ======================

function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ======================
// UTILITY FUNCTIONS
// ======================

// Simple debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}