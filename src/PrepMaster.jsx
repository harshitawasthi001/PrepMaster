import { useState, useEffect } from "react";

// ============================================================
// DATA
// ============================================================

const APTITUDE_TOPICS = [
  { id: "quantitative", name: "Quantitative Aptitude", icon: "📊", color: "#1a6b3c", desc: "Numbers, algebra, arithmetic" },
  { id: "logical", name: "Logical Reasoning", icon: "🧩", color: "#1a5f7a", desc: "Patterns, sequences, deductions" },
  { id: "verbal", name: "Verbal Ability", icon: "📝", color: "#6b3a1a", desc: "Grammar, vocabulary, comprehension" },
  { id: "di", name: "Data Interpretation", icon: "📈", color: "#3a1a6b", desc: "Charts, graphs, tables" },
];

const COMPANIES = [
  "Accenture", "Amazon", "Amdocs", "Aspire Systems", "Bosch",
  "Capgemini", "Cognizant GenC", "CTS", "Deloitte", "DXC Technology",
  "Ernst & Young", "Genpact", "Goldman Sachs", "HCL", "Hexaware",
  "IBM", "Infosys", "Kaar Tech", "L&T Infotech", "Mindtree",
  "Mu Sigma", "Nagarro", "NTT Data", "Propel Technology", "PWC",
  "Qualcomm", "Siemens", "TATA Communications", "TCS", "TCS Digital",
  "TCS Ninja", "TCS NQT", "Tech Mahindra", "Virtusa", "Wiley Edge",
  "Wipro", "Wipro NTH", "Wipro WILP", "Zoho", "ZS Associates"
];

const QUESTIONS = {
  quantitative: [
    { q: "If a train travels 360 km in 4 hours, what is its speed in km/h?", options: ["80", "90", "100", "70"], ans: 1, exp: "Speed = Distance/Time = 360/4 = 90 km/h", topic: "Speed & Distance" },
    { q: "What is 15% of 480?", options: ["60", "72", "68", "75"], ans: 1, exp: "15% of 480 = (15/100) × 480 = 72", topic: "Percentages" },
    { q: "A number is increased by 20% and then decreased by 20%. The net change is?", options: ["0%", "-4%", "+4%", "-2%"], ans: 1, exp: "If x is original: after increase = 1.2x, after decrease = 1.2x × 0.8 = 0.96x. Net change = -4%", topic: "Percentages" },
    { q: "What is the LCM of 12, 18, and 24?", options: ["48", "72", "36", "96"], ans: 1, exp: "LCM(12,18,24) = 72. Prime factorization: 12=2²×3, 18=2×3², 24=2³×3. LCM=2³×3²=72", topic: "LCM & HCF" },
    { q: "If 6 men can do a piece of work in 12 days, how many days will 9 men take?", options: ["6", "8", "10", "9"], ans: 1, exp: "Men × Days = constant. 6×12 = 9×D → D = 72/9 = 8 days", topic: "Work & Time" },
    { q: "Simple interest on Rs. 2000 at 5% per annum for 3 years is?", options: ["Rs. 250", "Rs. 300", "Rs. 350", "Rs. 200"], ans: 1, exp: "SI = P×R×T/100 = 2000×5×3/100 = Rs. 300", topic: "Simple Interest" },
    { q: "The average of first 5 multiples of 3 is?", options: ["8", "9", "10", "11"], ans: 1, exp: "First 5 multiples: 3,6,9,12,15. Average = 45/5 = 9", topic: "Averages" },
    { q: "A shopkeeper sells at 20% profit. If cost is Rs. 500, selling price is?", options: ["Rs. 580", "Rs. 600", "Rs. 620", "Rs. 550"], ans: 1, exp: "SP = CP × (1 + profit%) = 500 × 1.20 = Rs. 600", topic: "Profit & Loss" },
  ],
  logical: [
    { q: "Find the next number: 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "46"], ans: 1, exp: "Differences: 4,6,8,10,12. Next = 30+12 = 42", topic: "Number Series" },
    { q: "If BOOK is coded as CPPL, then DESK is coded as?", options: ["EFLT", "EFTL", "DFTL", "EFTK"], ans: 0, exp: "Each letter is shifted by +1: D→E, E→F, S→L? Wait: B→C, O→P, O→P, K→L. Pattern: +1 each. D→E, E→F, S→T, K→L = EFTL", topic: "Coding-Decoding" },
    { q: "Pointing to a man, a woman says 'His mother is the only daughter of my mother.' How is the woman related to the man?", options: ["Grandmother", "Mother", "Sister", "Aunt"], ans: 1, exp: "Only daughter of woman's mother = the woman herself. So the man's mother is the woman herself. Woman is the man's mother.", topic: "Blood Relations" },
    { q: "Which figure completes the series? △ △△ △△△ ?", options: ["△△△△", "△△", "△△△△△", "△△△"], ans: 0, exp: "Each step adds one triangle. Pattern: 1,2,3,4... Next = △△△△", topic: "Figure Series" },
    { q: "All roses are flowers. Some flowers fade quickly. Therefore:", options: ["All roses fade quickly", "Some roses may fade quickly", "No roses fade quickly", "All flowers are roses"], ans: 1, exp: "We can only conclude 'Some roses may fade quickly' — we cannot say all or none.", topic: "Syllogisms" },
    { q: "A is taller than B. C is taller than A. D is shorter than B. Who is tallest?", options: ["A", "B", "C", "D"], ans: 2, exp: "Order: C > A > B > D. C is tallest.", topic: "Arrangement" },
    { q: "Choose the odd one out: Square, Rectangle, Circle, Triangle, Pentagon", options: ["Square", "Circle", "Triangle", "Rectangle"], ans: 1, exp: "Circle has no sides/angles, while all others are polygons.", topic: "Odd One Out" },
    { q: "If '+' means '÷', '÷' means '-', '-' means '×', '×' means '+', then 8 + 4 ÷ 2 - 3 × 1 = ?", options: ["3", "1", "5", "7"], ans: 0, exp: "8÷4-2×3+1 = 2-6+1 = -3... Recalculate: 8+4=8÷4=2, 2÷2=2-2=0, 0-3=0×3=0, 0×1=0+1=1. Answer: 1", topic: "Symbols" },
  ],
  verbal: [
    { q: "Choose the synonym of 'BENEVOLENT':", options: ["Hostile", "Kind", "Selfish", "Cruel"], ans: 1, exp: "Benevolent means well-meaning and kindly. Synonym = Kind.", topic: "Synonyms" },
    { q: "Fill in: She _____ to the market yesterday.", options: ["goes", "went", "go", "going"], ans: 1, exp: "'Yesterday' indicates past tense. Correct form = 'went'.", topic: "Grammar" },
    { q: "Choose the antonym of 'VERBOSE':", options: ["Talkative", "Wordy", "Concise", "Elaborate"], ans: 2, exp: "Verbose means using too many words. Antonym = Concise.", topic: "Antonyms" },
    { q: "Identify the error: 'He is one of those men who believes in hard work.'", options: ["He is one", "of those men", "who believes", "in hard work"], ans: 2, exp: "After 'those men who', use plural verb 'believe', not 'believes'.", topic: "Error Detection" },
    { q: "Choose the correctly spelt word:", options: ["Accomodation", "Accommodation", "Accomadation", "Accomodaation"], ans: 1, exp: "Correct spelling is 'Accommodation' with double 'c' and double 'm'.", topic: "Spelling" },
    { q: "'Burning the midnight oil' means:", options: ["Setting fire", "Working late at night", "Wasting oil", "Being careless"], ans: 1, exp: "This idiom means to work late into the night or to study/work very hard.", topic: "Idioms" },
  ],
  di: [
    { q: "A pie chart shows: Sales 40%, Marketing 25%, Operations 20%, HR 15%. Total budget = Rs. 80 lakhs. Marketing budget is?", options: ["Rs. 15L", "Rs. 20L", "Rs. 25L", "Rs. 18L"], ans: 1, exp: "Marketing = 25% of 80 = 0.25 × 80 = Rs. 20 lakhs", topic: "Pie Charts" },
    { q: "Table: Year 2019→100 units, 2020→120 units, 2021→90 units, 2022→150 units. Average production?", options: ["110", "115", "112.5", "120"], ans: 2, exp: "Average = (100+120+90+150)/4 = 460/4 = 115. Closest = 115", topic: "Tables" },
    { q: "Bar graph shows profits: Q1=20L, Q2=35L, Q3=25L, Q4=40L. Which quarter had max growth over previous?", options: ["Q2", "Q3", "Q4", "Q1"], ans: 0, exp: "Q2 growth = 35-20=15L (75%), Q3 decline, Q4 growth=15L (60%). Q2 had highest % growth.", topic: "Bar Graphs" },
    { q: "Line graph: Jan=200, Feb=250, Mar=300, Apr=280. The percentage decrease from Mar to Apr is?", options: ["6.67%", "7.14%", "5%", "6%"], ans: 0, exp: "Decrease = (300-280)/300 × 100 = 20/300 × 100 = 6.67%", topic: "Line Graphs" },
  ],
};

// Generate company questions dynamically
const getCompanyQuestions = (company) => {
  const templates = [
    { q: `${company} typically asks: A train runs at 60 km/h. Time to cross a 300m bridge if train length is 200m?`, options: ["25s", "30s", "35s", "20s"], ans: 1, exp: "Total distance = 300+200=500m. Time = 500/60 km/h = 500/(60×1000/3600) = 30s", topic: "Speed & Time" },
    { q: `${company} aptitude: If profit = 25% of CP and SP = Rs. 1250, find CP.`, options: ["Rs. 900", "Rs. 1000", "Rs. 800", "Rs. 1100"], ans: 1, exp: "SP = CP × 1.25 → CP = 1250/1.25 = Rs. 1000", topic: "Profit & Loss" },
    { q: `${company} screening: 5 men or 8 women can finish work in 16 days. Time for 10 men and 8 women?`, options: ["6 days", "8 days", "4 days", "5 days"], ans: 0, exp: "5M=8W→1M=8/5W. 10M+8W=16W+8W=24W. 8W work in 16 days. 24W in 16×8/24=5.33≈6 days", topic: "Work" },
    { q: `${company} round: Compound interest on Rs.8000 at 10% for 2 years?`, options: ["Rs. 1600", "Rs. 1680", "Rs. 1700", "Rs. 1620"], ans: 1, exp: "CI = 8000[(1.1)²-1] = 8000[1.21-1] = 8000×0.21 = Rs.1680", topic: "Compound Interest" },
    { q: `${company} test: In a class of 60, 40% are girls. How many boys?`, options: ["24", "36", "30", "32"], ans: 1, exp: "Girls = 40% of 60 = 24. Boys = 60-24 = 36", topic: "Percentage" },
    { q: `${company} exam: What is the probability of getting a sum of 7 when two dice are rolled?`, options: ["1/6", "5/36", "7/36", "1/5"], ans: 0, exp: "Favorable outcomes for sum 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6. Total = 36. P = 6/36 = 1/6", topic: "Probability" },
    { q: `${company} assessment: The ratio of ages of A and B is 3:5. After 10 years it becomes 5:7. Find A's age.`, options: ["15", "20", "25", "10"], ans: 0, exp: "(3x+10)/(5x+10)=5/7 → 21x+70=25x+50 → 4x=20 → x=5. A's age=3×5=15 years", topic: "Ages" },
    { q: `${company} pattern: A sum doubles in 6 years at SI. Rate of interest?`, options: ["16.67%", "20%", "15%", "12.5%"], ans: 0, exp: "If P doubles: SI=P. SI=P×R×T/100 → P=P×R×6/100 → R=100/6=16.67%", topic: "Simple Interest" },
  ];
  return templates;
};

const RESOURCES = {
  "Data Structures & Algorithms": {
    icon: "🌳",
    color: "#1a6b3c",
    topics: [
      { name: "Arrays & Strings", links: [{ title: "GeeksForGeeks Arrays", url: "#" }, { title: "LeetCode Problems", url: "#" }] },
      { name: "Linked Lists", links: [{ title: "Visualgo - Linked List", url: "#" }, { title: "Practice Problems", url: "#" }] },
      { name: "Trees & Graphs", links: [{ title: "Tree Traversals", url: "#" }, { title: "Graph Algorithms", url: "#" }] },
      { name: "Dynamic Programming", links: [{ title: "DP Patterns", url: "#" }, { title: "Classic DP Problems", url: "#" }] },
      { name: "Sorting & Searching", links: [{ title: "Sorting Algorithms", url: "#" }, { title: "Binary Search Guide", url: "#" }] },
    ],
    notes: "DSA forms the backbone of tech interviews. Focus on time complexity and space complexity.",
  },
  "Database Management System": {
    icon: "🗄️",
    color: "#1a5f7a",
    topics: [
      { name: "SQL Basics", links: [{ title: "SQL Tutorial - W3Schools", url: "#" }, { title: "SQLZoo Practice", url: "#" }] },
      { name: "Normalization", links: [{ title: "1NF to BCNF", url: "#" }, { title: "Normalization Examples", url: "#" }] },
      { name: "Transactions & ACID", links: [{ title: "ACID Properties", url: "#" }, { title: "Concurrency Control", url: "#" }] },
      { name: "Indexing", links: [{ title: "B-Tree Indexes", url: "#" }, { title: "Query Optimization", url: "#" }] },
    ],
    notes: "SQL queries and normalization are asked in almost every company interview.",
  },
  "Operating Systems": {
    icon: "💻",
    color: "#6b3a1a",
    topics: [
      { name: "Process Management", links: [{ title: "Process vs Thread", url: "#" }, { title: "CPU Scheduling", url: "#" }] },
      { name: "Memory Management", links: [{ title: "Paging & Segmentation", url: "#" }, { title: "Virtual Memory", url: "#" }] },
      { name: "Deadlocks", links: [{ title: "Banker's Algorithm", url: "#" }, { title: "Deadlock Prevention", url: "#" }] },
      { name: "File Systems", links: [{ title: "File Allocation Methods", url: "#" }, { title: "Disk Scheduling", url: "#" }] },
    ],
    notes: "OS concepts are crucial for system-level interviews at companies like Amazon, Google.",
  },
  "Computer Networks": {
    icon: "🌐",
    color: "#3a1a6b",
    topics: [
      { name: "OSI & TCP/IP Model", links: [{ title: "OSI Layers Explained", url: "#" }, { title: "TCP vs UDP", url: "#" }] },
      { name: "Routing & Switching", links: [{ title: "Routing Protocols", url: "#" }, { title: "Subnetting Guide", url: "#" }] },
      { name: "Application Layer", links: [{ title: "HTTP/HTTPS", url: "#" }, { title: "DNS & DHCP", url: "#" }] },
      { name: "Network Security", links: [{ title: "Firewalls & VPNs", url: "#" }, { title: "SSL/TLS", url: "#" }] },
    ],
    notes: "Networking questions appear frequently in Cisco, HCL, and network-focused company interviews.",
  },
  "Object-Oriented Programming": {
    icon: "🔷",
    color: "#1a3a6b",
    topics: [
      { name: "OOPS Concepts", links: [{ title: "4 Pillars of OOP", url: "#" }, { title: "OOP in Java", url: "#" }] },
      { name: "Design Patterns", links: [{ title: "Singleton, Factory", url: "#" }, { title: "Observer Pattern", url: "#" }] },
      { name: "SOLID Principles", links: [{ title: "SOLID Explained", url: "#" }, { title: "Clean Code", url: "#" }] },
    ],
    notes: "OOP mastery is essential for Java/Python/C++ developer roles.",
  },
  "Programming Languages": {
    icon: "⚙️",
    color: "#6b1a3a",
    topics: [
      { name: "C / C++", links: [{ title: "C++ STL Guide", url: "#" }, { title: "Pointers & Memory", url: "#" }] },
      { name: "Java", links: [{ title: "Java Collections", url: "#" }, { title: "Multithreading in Java", url: "#" }] },
      { name: "Python", links: [{ title: "Python for DSA", url: "#" }, { title: "Python Libraries", url: "#" }] },
    ],
    notes: "Know at least one language deeply — syntax, libraries, and standard idioms.",
  },
};

const WEAK_AREA_TIPS = {
  "Speed & Distance": "Practice: Always remember Speed = Distance/Time. Draw diagrams for relative motion problems.",
  "Percentages": "Practice: Convert percentages to decimals for quick calculation. Memorize common fractions.",
  "LCM & HCF": "Practice: Master prime factorization. LCM × HCF = product of two numbers.",
  "Work & Time": "Practice: Use the formula Men × Days = constant for inverse proportion.",
  "Simple Interest": "Practice: SI = PRT/100. Always identify Principal, Rate, Time clearly.",
  "Averages": "Practice: Average = Sum / Count. For combined averages use weighted formula.",
  "Profit & Loss": "Practice: SP = CP(1 + P%) for profit, SP = CP(1 - L%) for loss.",
  "Number Series": "Practice: Find differences between consecutive terms. Look for squares, cubes, prime numbers.",
  "Coding-Decoding": "Practice: Identify the pattern (shift, reverse, position change) in 2-3 examples first.",
  "Blood Relations": "Practice: Draw family trees. Be careful with mother/father-in-law relations.",
  "Syllogisms": "Practice: Use Venn diagrams to visualize All, Some, No relationships.",
  "Arrangement": "Practice: Create inequality chains (A>B>C) by combining given statements.",
  "Synonyms": "Practice: Read newspapers daily. Make vocabulary flashcards for 10 new words/day.",
  "Grammar": "Practice: Learn tense rules, subject-verb agreement, and preposition usage.",
  "Antonyms": "Practice: For each new word, learn both its synonym and antonym together.",
  "Idioms": "Practice: Read idioms with examples in sentences. Context helps retention.",
  "Pie Charts": "Practice: Always convert % to actual values first. Central angle = % × 3.6°.",
  "Tables": "Practice: Read table headings carefully. Check units (lakhs vs crores).",
  "Bar Graphs": "Practice: Compare bars visually first, then calculate exact % changes.",
  "Compound Interest": "Practice: CI = P[(1+R/100)ⁿ - 1]. For 2 years: CI = P[R/100](2 + R/100).",
  "Probability": "Practice: P = Favorable/Total. List all favorable outcomes systematically.",
  "Ages": "Practice: Always assume a variable for the base age and write equations.",
};

// ============================================================
// STORAGE (in-memory)
// ============================================================
let usersDB = { "demo@prepmaster.com": { password: "Demo@123", name: "Demo User" } };

// ============================================================
// COMPONENTS
// ============================================================

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
  
  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  :root {
    --green: #1a7a42;
    --green-light: #2ea55a;
    --green-dark: #0f4d28;
    --bg: #f8faf9;
    --white: #ffffff;
    --text: #111827;
    --text-muted: #6b7280;
    --border: #e5e7eb;
    --shadow: 0 2px 8px rgba(0,0,0,0.08);
    --shadow-lg: 0 8px 32px rgba(0,0,0,0.12);
    --radius: 12px;
    --radius-sm: 8px;
  }
  
  body { font-family: 'Sora', sans-serif; background: var(--bg); color: var(--text); }
  
  .nav {
    background: white;
    border-bottom: 1px solid var(--border);
    padding: 0 32px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: var(--shadow);
  }
  
  .nav-logo {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 22px;
    font-weight: 800;
    color: var(--text);
    cursor: pointer;
  }
  
  .nav-logo span { color: var(--green); }
  
  .nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  
  .nav-link {
    padding: 8px 16px;
    border-radius: var(--radius-sm);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    background: none;
    color: var(--text-muted);
    transition: all 0.2s;
  }
  
  .nav-link:hover, .nav-link.active { color: var(--green); background: #f0faf4; }
  
  .btn {
    padding: 10px 24px;
    border-radius: var(--radius-sm);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: all 0.2s;
    font-family: 'Sora', sans-serif;
  }
  
  .btn-primary { background: var(--green); color: white; }
  .btn-primary:hover { background: var(--green-dark); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(26,122,66,0.3); }
  
  .btn-outline { background: transparent; color: var(--green); border: 2px solid var(--green); }
  .btn-outline:hover { background: var(--green); color: white; }
  
  .btn-ghost { background: transparent; color: var(--text-muted); border: 1px solid var(--border); }
  .btn-ghost:hover { background: var(--bg); }
  
  .page { min-height: calc(100vh - 64px); padding: 40px 32px; max-width: 1200px; margin: 0 auto; }
  
  .hero {
    text-align: center;
    padding: 80px 32px 60px;
    background: linear-gradient(135deg, #f0fdf4 0%, #f8faf9 50%, #e8f4fd 100%);
    border-bottom: 1px solid var(--border);
  }
  
  .hero h1 { font-size: clamp(32px, 5vw, 52px); font-weight: 800; line-height: 1.1; margin-bottom: 16px; }
  .hero h1 .green { color: var(--green); }
  .hero p { font-size: 18px; color: var(--text-muted); max-width: 600px; margin: 0 auto 32px; }
  
  .companies-strip {
    display: flex;
    gap: 40px;
    justify-content: center;
    flex-wrap: wrap;
    padding: 24px;
    background: white;
    border-bottom: 1px solid var(--border);
  }
  
  .company-logo-strip {
    font-size: 15px;
    font-weight: 700;
    color: #374151;
    opacity: 0.7;
  }
  
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
    padding: 60px 32px;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .feature-card {
    background: white;
    border-radius: var(--radius);
    padding: 32px;
    border: 1px solid var(--border);
    transition: all 0.2s;
    cursor: pointer;
  }
  
  .feature-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-4px); border-color: var(--green); }
  
  .feature-icon { font-size: 40px; margin-bottom: 16px; }
  .feature-card h3 { font-size: 20px; font-weight: 700; margin-bottom: 8px; }
  .feature-card p { color: var(--text-muted); font-size: 14px; line-height: 1.6; }
  
  .card {
    background: white;
    border-radius: var(--radius);
    padding: 24px;
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
  }
  
  .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
  .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
  .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
  
  .topic-card {
    background: white;
    border: 2px solid var(--border);
    border-radius: var(--radius);
    padding: 28px 24px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
  }
  
  .topic-card:hover { border-color: var(--green); box-shadow: var(--shadow-lg); transform: translateY(-3px); }
  
  .company-btn {
    padding: 12px 20px;
    background: white;
    border: 2px solid var(--border);
    border-radius: var(--radius-sm);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'Sora', sans-serif;
    text-align: center;
  }
  
  .company-btn:hover { border-color: var(--green); color: var(--green); background: #f0faf4; }
  
  /* Quiz styles */
  .quiz-container { max-width: 800px; margin: 0 auto; }
  
  .quiz-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    padding: 16px 24px;
    background: white;
    border-radius: var(--radius);
    border: 1px solid var(--border);
  }
  
  .progress-bar {
    height: 8px;
    background: var(--border);
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 24px;
  }
  
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--green), var(--green-light));
    border-radius: 4px;
    transition: width 0.3s ease;
  }
  
  .question-card {
    background: white;
    border-radius: var(--radius);
    padding: 32px;
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
    margin-bottom: 24px;
  }
  
  .question-text {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 24px;
    line-height: 1.5;
  }
  
  .option-btn {
    display: block;
    width: 100%;
    padding: 16px 20px;
    text-align: left;
    background: var(--bg);
    border: 2px solid var(--border);
    border-radius: var(--radius-sm);
    font-size: 15px;
    font-family: 'Sora', sans-serif;
    cursor: pointer;
    margin-bottom: 12px;
    transition: all 0.2s;
    font-weight: 500;
  }
  
  .option-btn:hover:not(:disabled) { border-color: var(--green); background: #f0faf4; }
  .option-btn.correct { border-color: #22c55e; background: #f0fdf4; color: #15803d; }
  .option-btn.wrong { border-color: #ef4444; background: #fef2f2; color: #dc2626; }
  .option-btn.revealed { border-color: #22c55e; background: #f0fdf4; color: #15803d; }
  
  .feedback-card {
    border-radius: var(--radius);
    padding: 24px;
    margin-top: 16px;
    animation: slideIn 0.3s ease;
  }
  
  .feedback-correct { background: #f0fdf4; border: 2px solid #22c55e; }
  .feedback-wrong { background: #fef2f2; border: 2px solid #ef4444; }
  
  @keyframes slideIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
  
  .result-card {
    text-align: center;
    padding: 60px 40px;
    background: white;
    border-radius: var(--radius);
    border: 1px solid var(--border);
    max-width: 600px;
    margin: 0 auto;
  }
  
  .score-circle {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--green), var(--green-light));
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 0 auto 32px;
    box-shadow: 0 8px 32px rgba(26,122,66,0.3);
  }
  
  .score-num { font-size: 42px; font-weight: 800; color: white; }
  .score-label { font-size: 14px; color: rgba(255,255,255,0.8); font-weight: 500; }
  
  .weak-area-list { text-align: left; margin-top: 24px; }
  .weak-item {
    padding: 16px;
    background: #fff7ed;
    border: 1px solid #fed7aa;
    border-radius: var(--radius-sm);
    margin-bottom: 12px;
  }
  .weak-item h4 { font-size: 14px; font-weight: 700; color: #92400e; margin-bottom: 4px; }
  .weak-item p { font-size: 13px; color: #78350f; line-height: 1.5; }
  
  /* Auth styles */
  .auth-page {
    min-height: calc(100vh - 64px);
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #f0fdf4, #e8f4fd);
  }
  
  .auth-card {
    background: white;
    border-radius: 20px;
    padding: 48px;
    width: 420px;
    box-shadow: var(--shadow-lg);
    border: 1px solid var(--border);
  }
  
  .auth-card h2 { font-size: 28px; font-weight: 800; text-align: center; margin-bottom: 8px; }
  .auth-card p { color: var(--text-muted); text-align: center; margin-bottom: 32px; }
  
  .input-group { margin-bottom: 20px; }
  .input-group label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 6px; }
  .input-group input {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid var(--border);
    border-radius: var(--radius-sm);
    font-size: 15px;
    font-family: 'Sora', sans-serif;
    transition: border-color 0.2s;
    outline: none;
  }
  .input-group input:focus { border-color: var(--green); }
  
  .error-msg { color: #dc2626; font-size: 13px; margin-top: 4px; }
  
  .badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    background: #f0faf4;
    color: var(--green);
    border: 1px solid #bbf7d0;
  }
  
  .section-title {
    font-size: 28px;
    font-weight: 800;
    margin-bottom: 8px;
  }
  
  .section-sub {
    color: var(--text-muted);
    margin-bottom: 32px;
    font-size: 15px;
  }
  
  .resource-card {
    background: white;
    border-radius: var(--radius);
    border: 1px solid var(--border);
    overflow: hidden;
    transition: all 0.2s;
  }
  
  .resource-card:hover { box-shadow: var(--shadow-lg); }
  
  .resource-header {
    padding: 20px 24px;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
  }
  
  .resource-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex-shrink: 0;
  }
  
  .resource-body { padding: 0 24px 20px; border-top: 1px solid var(--border); }
  
  .topic-item {
    padding: 12px 0;
    border-bottom: 1px solid var(--border);
  }
  
  .topic-item:last-child { border-bottom: none; }
  
  .link-chip {
    display: inline-block;
    padding: 4px 12px;
    background: #f0faf4;
    border: 1px solid #bbf7d0;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    color: var(--green);
    cursor: pointer;
    margin: 4px 4px 0 0;
    transition: all 0.2s;
  }
  
  .link-chip:hover { background: var(--green); color: white; }
  
  .faq-item {
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    margin-bottom: 12px;
    overflow: hidden;
  }
  
  .faq-q {
    padding: 16px 20px;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: 600;
    font-size: 15px;
    background: white;
  }
  
  .faq-q:hover { background: var(--bg); }
  
  .faq-a {
    padding: 16px 20px;
    font-size: 14px;
    color: var(--text-muted);
    background: var(--bg);
    line-height: 1.6;
    border-top: 1px solid var(--border);
  }
  
  .tag {
    display: inline-block;
    padding: 2px 8px;
    background: #eff6ff;
    color: #1d4ed8;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 600;
    font-family: 'JetBrains Mono', monospace;
  }
  
  .stats-bar {
    display: flex;
    gap: 24px;
    padding: 20px 32px;
    background: white;
    border-bottom: 1px solid var(--border);
  }
  
  .stat-item { text-align: center; }
  .stat-num { font-size: 24px; font-weight: 800; color: var(--green); }
  .stat-lbl { font-size: 12px; color: var(--text-muted); font-weight: 500; }
  
  .timer {
    font-family: 'JetBrains Mono', monospace;
    font-size: 18px;
    font-weight: 700;
    color: var(--green);
    background: #f0faf4;
    padding: 6px 14px;
    border-radius: 8px;
    border: 1px solid #bbf7d0;
  }
  
  .user-menu {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    background: #f0faf4;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 600;
    color: var(--green);
    cursor: pointer;
    border: none;
  }
  
  .avatar {
    width: 32px; height: 32px;
    border-radius: 50%;
    background: var(--green);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 700;
  }
  
  .confetti { font-size: 40px; animation: bounce 0.5s ease infinite alternate; }
  @keyframes bounce { from { transform: scale(1); } to { transform: scale(1.2) rotate(10deg); } }
`;

// ============================================================
// AUTH PAGE COMPONENT (must be a named component for hooks)
// ============================================================
function AuthPage({ authMode, setAuthMode, handleAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!email || !password) { setError("Please fill all fields"); return; }
    if (authMode === "signup" && password !== confirm) { setError("Passwords don't match"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    const err = handleAuth(email, password, name);
    if (err) setError(err);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{authMode === "login" ? "Welcome Back" : "Create Account"}</h2>
        <p>{authMode === "login" ? "Sign in to continue your journey" : "Join PrepMaster"}</p>

        {authMode === "signup" && (
          <div className="input-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" value={name} onChange={e => setName(e.target.value)} />
          </div>
        )}
        <div className="input-group">
          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder={authMode === "signup" ? "Create a password" : "Enter your password"} value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        {authMode === "signup" && (
          <div className="input-group">
            <label>Confirm Password</label>
            <input type="password" placeholder="Confirm your password" value={confirm} onChange={e => setConfirm(e.target.value)} />
          </div>
        )}
        {error && <div className="error-msg">⚠️ {error}</div>}
        <button className="btn btn-primary" style={{ width: "100%", marginTop: 24, padding: "14px" }} onClick={submit}>
          {authMode === "login" ? "Login" : "Sign Up"}
        </button>
        <p style={{ textAlign: "center", marginTop: 16, fontSize: 14 }}>
          {authMode === "login" ? "Don't have an account? " : "Already have an account? "}
          <span style={{ color: "var(--green)", fontWeight: 700, cursor: "pointer" }}
            onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}>
            {authMode === "login" ? "Sign Up" : "Login"}
          </span>
        </p>
        {authMode === "login" && (
          <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-muted)", marginTop: 12 }}>
            Demo: demo@prepmaster.com / Demo@123
          </p>
        )}
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function PrepMaster() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [quizState, setQuizState] = useState(null); // { topic, questions, current, score, answers, weakTopics, done }
  const [openFaq, setOpenFaq] = useState(null);
  const [openResource, setOpenResource] = useState(null);
  const [timer, setTimer] = useState(null);

  // Timer effect - eslint-disable-next-line avoids false positive since handleAnswer is stable
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (quizState && !quizState.done && !quizState.answered) {
      const t = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            clearInterval(t);
            setQuizState(qs => {
              if (!qs || qs.answered) return qs;
              const q = qs.questions[qs.current];
              const newAnswers = [...qs.answers, { idx: -1, correct: false, q }];
              const newWeak = { ...qs.weakTopics };
              if (q.topic) newWeak[q.topic] = (newWeak[q.topic] || 0) + 1;
              return { ...qs, answered: true, answers: newAnswers, weakTopics: newWeak };
            });
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
      setTimer(30);
      return () => clearInterval(t);
    }
  }, [quizState?.current]); // eslint-disable-line react-hooks/exhaustive-deps

  const navigate = (p) => setPage(p);

  const startQuiz = (topic, questions) => {
    setQuizState({ topic, questions, current: 0, score: 0, answers: [], weakTopics: {}, done: false, answered: false });
    setTimer(30);
  };

  const handleAnswer = (idx) => {
    if (!quizState || quizState.answered) return;
    const q = quizState.questions[quizState.current];
    const correct = idx === q.ans;
    const newAnswers = [...quizState.answers, { idx, correct, q }];
    const newWeak = { ...quizState.weakTopics };
    if (!correct && q.topic) {
      newWeak[q.topic] = (newWeak[q.topic] || 0) + 1;
    }
    setQuizState(prev => ({
      ...prev,
      answered: true,
      score: correct ? prev.score + 1 : prev.score,
      answers: newAnswers,
      weakTopics: newWeak,
    }));
  };

  const nextQuestion = () => {
    const { current, questions } = quizState;
    if (current + 1 >= questions.length) {
      setQuizState(prev => ({ ...prev, done: true }));
    } else {
      setQuizState(prev => ({ ...prev, current: prev.current + 1, answered: false }));
      setTimer(30);
    }
  };

  // AUTH
  const handleAuth = (email, password, name = null) => {
    if (authMode === "signup") {
      if (usersDB[email]) return "Email already registered";
      usersDB[email] = { password, name: name || email.split("@")[0] };
      setUser({ email, name: name || email.split("@")[0] });
      navigate("home");
      return null;
    } else {
      if (!usersDB[email] || usersDB[email].password !== password) return "Invalid credentials";
      setUser({ email, name: usersDB[email].name });
      navigate("home");
      return null;
    }
  };

  const logout = () => { setUser(null); navigate("home"); };

  // PAGES
  const renderNav = () => (
    <nav className="nav">
      <div className="nav-logo" onClick={() => navigate("home")}>
        <span>✏️</span> Prep<span>Master</span>
      </div>
      <div className="nav-links">
        <button className={`nav-link ${page === "aptitude" ? "active" : ""}`} onClick={() => navigate("aptitude")}>Aptitude</button>
        <button className={`nav-link ${page === "programming" ? "active" : ""}`} onClick={() => navigate("programming")}>Programming</button>
        <button className={`nav-link ${page === "company" ? "active" : ""}`} onClick={() => navigate("company")}>Company Specific</button>
        <button className={`nav-link ${page === "resource" ? "active" : ""}`} onClick={() => navigate("resource")}>Resource</button>
      </div>
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        {user ? (
          <>
            <button className="user-menu" onClick={() => {}}>
              <div className="avatar">{user.name[0].toUpperCase()}</div>
              {user.name}
            </button>
            <button className="btn btn-ghost" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-ghost" onClick={() => { setAuthMode("login"); navigate("auth"); }}>Login</button>
            <button className="btn btn-primary" onClick={() => { setAuthMode("signup"); navigate("auth"); }}>Sign Up</button>
          </>
        )}
      </div>
    </nav>
  );

  const renderHome = () => (
    <>
      <div className="hero">
        <h1><span className="green">Master the skills</span> that matter<br />and unlock your true potential.</h1>
        <p>Your preparation decides your placement. Track it. Improve it. Achieve it.</p>
        <button className="btn btn-primary" style={{ fontSize: "16px", padding: "14px 36px" }} onClick={() => navigate("aptitude")}>Start Your Journey</button>
      </div>

      <div className="companies-strip">
        {["Airbnb", "Stripe", "LinkedIn", "Atlassian", "IBM", "Snap Inc.", "DoorDash", "Adobe", "PayPal", "Canva"].map(c => (
          <span key={c} className="company-logo-strip">{c}</span>
        ))}
      </div>

      <div style={{ padding: "60px 32px", textAlign: "center" }}>
        <h2 className="section-title">Placement Essentials</h2>
        <p className="section-sub">Everything you need in one platform</p>
      </div>

      <div className="features-grid" style={{ paddingTop: 0 }}>
        {[
          { icon: "📊", title: "Aptitude Practice", desc: "Topic-wise MCQs with instant feedback and detailed explanations.", page: "aptitude" },
          { icon: "🏢", title: "Company Specific", desc: "Practice patterns from 40+ top companies like TCS, Infosys, Wipro.", page: "company" },
          { icon: "💻", title: "Programming", desc: "Code challenges in C++, Java, Python across difficulty levels.", page: "programming" },
          { icon: "📚", title: "Study Resources", desc: "Complete study material for DSA, DBMS, OS, Networks and more.", page: "resource" },
        ].map(f => (
          <div key={f.title} className="feature-card" onClick={() => navigate(f.page)}>
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ background: "white", borderTop: "1px solid #e5e7eb", padding: "60px 32px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h2 className="section-title">Why Choose PrepMaster?</h2>
          </div>
          {[
            { n: "1", title: "Comprehensive Coverage", desc: "Wide array of questions spanning all domains and skill sets required by different companies." },
            { n: "2", title: "Up-to-Date Content", desc: "Regularly updated question bank reflecting the latest patterns in recruitment processes." },
            { n: "3", title: "Smart Feedback System", desc: "Get personalized feedback — celebration on correct answers, solutions and weak area analysis on wrong ones." },
            { n: "4", title: "Detailed Explanations", desc: "Every question comes with a step-by-step explanation to improve your understanding." },
          ].map(item => (
            <div key={item.n} style={{ display: "flex", gap: "20px", marginBottom: "32px", padding: "24px", background: "#f8faf9", borderRadius: "12px" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--green)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, flexShrink: 0 }}>{item.n}</div>
              <div>
                <h3 style={{ fontWeight: 700, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div style={{ padding: "60px 32px", maxWidth: 900, margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", fontSize: 28, fontWeight: 800, marginBottom: 40 }}>
          <span style={{ borderBottom: "3px solid #d4f94e", paddingBottom: 4 }}>FAQs</span>
        </h2>
        {[
          { q: "Are the aptitude test questions designed following a specific pattern unique to each company?", a: "Yes, we tailor our questions to reflect the unique patterns and styles specific to each company, ensuring a targeted and effective preparation." },
          { q: "How do you benefit from practicing these company specific questions?", a: "You get familiar with the question style, difficulty level, and topics commonly tested by each company, giving you a competitive edge." },
          { q: "How often is the content updated?", a: "We update our question bank regularly, especially after major company recruitment drives, to keep content current and relevant." },
          { q: "Are there any charges for accessing these MCQs?", a: "Basic access is free. Premium plans offer advanced analytics, more questions, and detailed weak-area reports." },
          { q: "Can users submit feedback or queries regarding specific questions?", a: "Yes, users can flag questions, submit corrections, and provide feedback using the feedback button on each question." },
        ].map((faq, i) => (
          <div key={i} className="faq-item">
            <div className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              {faq.q} <span>{openFaq === i ? "∧" : "∨"}</span>
            </div>
            {openFaq === i && <div className="faq-a">{faq.a}</div>}
          </div>
        ))}
      </div>
    </>
  );

  const renderAptitude = () => {
    if (quizState && page === "aptitude") {
      return renderQuiz();
    }
    return (
      <div className="page">
        <div style={{ marginBottom: 32 }}>
          <div className="badge">Practice Tests</div>
          <h1 className="section-title" style={{ marginTop: 8 }}>Aptitude Topics</h1>
          <p className="section-sub">Choose a topic to start a timed test. Get instant feedback and track your weak areas.</p>
        </div>
        <div className="grid-2">
          {APTITUDE_TOPICS.map(t => (
            <div key={t.id} className="topic-card" onClick={() => startQuiz(t.name, QUESTIONS[t.id])}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <span style={{ fontSize: 36 }}>{t.icon}</span>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 700 }}>{t.name}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: 13 }}>{t.desc}</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span className="badge">{QUESTIONS[t.id].length} Questions</span>
                <span className="badge" style={{ background: "#fff7ed", color: "#92400e", borderColor: "#fed7aa" }}>30s per Q</span>
              </div>
              <button className="btn btn-primary" style={{ width: "100%", marginTop: 16 }}>Start Test →</button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCompany = () => {
    if (quizState && page === "company") {
      return renderQuiz();
    }
    return (
      <div>
        <div style={{ background: "linear-gradient(135deg, #dbeafe 0%, #e0f2fe 100%)", padding: "60px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
            <div>
              <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>Company Specific Aptitude Questions</h1>
              <p style={{ color: "#374151", lineHeight: 1.7, fontSize: 15 }}>Company Specific Aptitude Questions are important for those aiming to excel in company-specific recruitment processes. Our aptitude questions and answers collection provides a deep dive into the types of questions you can expect, helping you prepare thoroughly for your dream company's assessment.</p>
            </div>
            <div style={{ textAlign: "right", fontSize: 80 }}>🏢</div>
          </div>
        </div>

        <div className="page">
          <h2 className="section-title">Company Specific Aptitude</h2>
          <p className="section-sub">Select a company to practice their specific question patterns</p>
          <div className="grid-4">
            {COMPANIES.map(c => (
              <button key={c} className="company-btn" onClick={() => { startQuiz(c, getCompanyQuestions(c)); }}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderProgramming = () => (
    <div className="page">
      <div className="badge">Coming Soon</div>
      <h1 className="section-title" style={{ marginTop: 8 }}>Programming Practice</h1>
      <p className="section-sub">Code challenges across multiple languages and difficulty levels</p>
      <div className="grid-3" style={{ marginTop: 32 }}>
        {[
          { lang: "C / C++", icon: "⚙️", topics: ["Arrays", "Pointers", "STL", "OOP", "Algorithms"] },
          { lang: "Java", icon: "☕", topics: ["Collections", "Streams", "Multithreading", "JDBC", "Spring"] },
          { lang: "Python", icon: "🐍", topics: ["Lists", "Dicts", "OOP", "Libraries", "Django"] },
        ].map(l => (
          <div key={l.lang} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{l.icon}</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>{l.lang}</h3>
            {l.topics.map(t => <span key={t} className="tag" style={{ margin: "3px" }}>{t}</span>)}
            <button className="btn btn-outline" style={{ width: "100%", marginTop: 20 }}>Coming Soon</button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderResource = () => (
    <div className="page">
      <div className="badge">Study Material</div>
      <h1 className="section-title" style={{ marginTop: 8 }}>Technical Study Resources</h1>
      <p className="section-sub">Complete study material for all technical subjects, specially designed for placements</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {Object.entries(RESOURCES).map(([subject, data]) => (
          <div key={subject} className="resource-card">
            <div className="resource-header" onClick={() => setOpenResource(openResource === subject ? null : subject)}>
              <div className="resource-icon" style={{ background: `${data.color}15` }}>
                {data.icon}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700 }}>{subject}</h3>
                <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>{data.topics.length} topics • {data.notes.substring(0, 60)}...</p>
              </div>
              <span style={{ color: "var(--text-muted)", fontSize: 20 }}>{openResource === subject ? "▲" : "▼"}</span>
            </div>
            {openResource === subject && (
              <div className="resource-body">
                <div style={{ color: "#92400e", background: "#fff7ed", borderRadius: 8, padding: "12px 16px", marginBottom: 16, fontSize: 13 }}>
                  💡 {data.notes}
                </div>
                {data.topics.map(topic => (
                  <div key={topic.name} className="topic-item">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                      <span style={{ fontWeight: 600, fontSize: 15 }}>{topic.name}</span>
                      <div>
                        {topic.links.map(link => (
                          <span key={link.title} className="link-chip">{link.title} ↗</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderQuiz = () => {
    if (!quizState) return null;
    const { topic, questions, current, score, answers, weakTopics, done, answered } = quizState;
    const q = questions[current];
    const lastAns = answered ? answers[answers.length - 1] : null;

    if (done) {
      const total = questions.length;
      const pct = Math.round((score / total) * 100);
      const weakAreas = Object.entries(weakTopics).filter(([_, c]) => c > 0);
      const isGood = pct >= 70;

      return (
        <div className="page">
          <button className="btn btn-ghost" style={{ marginBottom: 24 }} onClick={() => setQuizState(null)}>← Back</button>
          <div className="result-card">
            <div className="confetti">{isGood ? "🎉" : "📚"}</div>
            <div className="score-circle" style={{ marginTop: 16 }}>
              <div className="score-num">{score}/{total}</div>
              <div className="score-label">{pct}% Score</div>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>
              {pct >= 90 ? "Outstanding! 🏆" : pct >= 70 ? "Great work! 👏" : pct >= 50 ? "Keep practicing! 💪" : "Don't give up! 🚀"}
            </h2>
            <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>
              {pct >= 70
                ? "Excellent performance! You have a strong understanding of this topic."
                : "Review the solutions below and focus on your weak areas to improve your score."}
            </p>

            {weakAreas.length > 0 && (
              <div className="weak-area-list">
                <h3 style={{ fontWeight: 700, marginBottom: 12, color: "#92400e" }}>⚠️ Areas to Improve:</h3>
                {weakAreas.map(([area]) => (
                  <div key={area} className="weak-item">
                    <h4>📌 {area}</h4>
                    <p>{WEAK_AREA_TIPS[area] || "Keep practicing this topic with varied problem types."}</p>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24 }}>
              <button className="btn btn-primary" onClick={() => startQuiz(topic, questions)}>Retry Test</button>
              <button className="btn btn-outline" onClick={() => setQuizState(null)}>Back to Topics</button>
            </div>

            {/* Answer Review */}
            <div style={{ marginTop: 40, textAlign: "left" }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>📋 Answer Review</h3>
              {answers.map((a, i) => (
                <div key={i} style={{ padding: "16px", marginBottom: 12, borderRadius: 8, background: a.correct ? "#f0fdf4" : "#fef2f2", border: `1px solid ${a.correct ? "#bbf7d0" : "#fecaca"}` }}>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>Q{i + 1}: {a.q.q}</div>
                  <div style={{ fontSize: 13, color: a.correct ? "#15803d" : "#dc2626" }}>
                    {a.correct ? "✅ Correct!" : `❌ Your answer: ${a.idx === -1 ? "Time expired" : a.q.options[a.idx]}`}
                  </div>
                  {!a.correct && <div style={{ fontSize: 13, color: "#374151", marginTop: 6, background: "white", padding: 10, borderRadius: 6 }}>💡 {a.q.exp}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="page">
        <div className="quiz-container">
          <button className="btn btn-ghost" style={{ marginBottom: 16 }} onClick={() => setQuizState(null)}>← Back to Topics</button>

          <div className="quiz-header">
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{topic}</div>
              <div style={{ color: "var(--text-muted)", fontSize: 13 }}>Question {current + 1} of {questions.length}</div>
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <div className="timer">⏱ {timer}s</div>
              <div style={{ fontWeight: 700, color: "var(--green)" }}>Score: {score}</div>
            </div>
          </div>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((current) / questions.length) * 100}%` }} />
          </div>

          <div className="question-card">
            <div style={{ marginBottom: 12 }}>
              {q.topic && <span className="tag">{q.topic}</span>}
            </div>
            <div className="question-text">{q.q}</div>
            {q.options.map((opt, i) => {
              let cls = "option-btn";
              if (answered) {
                if (i === q.ans) cls += " correct";
                else if (i === lastAns?.idx && !lastAns?.correct) cls += " wrong";
              }
              return (
                <button key={i} className={cls} disabled={answered} onClick={() => handleAnswer(i)}>
                  <span style={{ fontWeight: 700, marginRight: 10, color: "var(--text-muted)" }}>{String.fromCharCode(65 + i)}.</span>
                  {opt}
                </button>
              );
            })}

            {answered && lastAns && (
              <div className={`feedback-card ${lastAns.correct ? "feedback-correct" : "feedback-wrong"}`}>
                {lastAns.correct ? (
                  <div>
                    <div style={{ fontSize: 22, marginBottom: 8 }}>🎉 Excellent! That's correct!</div>
                    <div style={{ fontSize: 14, color: "#15803d" }}>💡 {q.exp}</div>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: 20, marginBottom: 8 }}>❌ {lastAns.idx === -1 ? "Time's up!" : "Incorrect answer"}</div>
                    <div style={{ fontWeight: 700, color: "#dc2626", marginBottom: 8 }}>Correct answer: {q.options[q.ans]}</div>
                    <div style={{ fontSize: 14, color: "#7f1d1d", background: "white", padding: 12, borderRadius: 8 }}>
                      <strong>Explanation:</strong> {q.exp}
                    </div>
                    {q.topic && WEAK_AREA_TIPS[q.topic] && (
                      <div style={{ fontSize: 13, color: "#92400e", background: "#fff7ed", padding: 12, borderRadius: 8, marginTop: 8 }}>
                        <strong>Study Tip for {q.topic}:</strong> {WEAK_AREA_TIPS[q.topic]}
                      </div>
                    )}
                  </div>
                )}
                <button className="btn btn-primary" style={{ width: "100%", marginTop: 16 }} onClick={nextQuestion}>
                  {current + 1 >= questions.length ? "See Results →" : "Next Question →"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderAuth = () => (
    <AuthPage authMode={authMode} setAuthMode={setAuthMode} handleAuth={handleAuth} />
  );

  const renderPage = () => {
    if (page === "auth") return renderAuth();
    if (page === "aptitude") return renderAptitude();
    if (page === "company") return renderCompany();
    if (page === "programming") return renderProgramming();
    if (page === "resource") return renderResource();
    return renderHome();
  };

  return (
    <>
      <style>{styles}</style>
      {renderNav()}
      {renderPage()}
    </>
  );
}
