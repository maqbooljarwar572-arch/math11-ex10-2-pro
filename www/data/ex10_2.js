// ============================================================================
// Class 11 Math — Exercise 10.2 Pro Interactive Data (All 7 Questions / 20 Parts)
// Path in GitHub repo: www/data/ex10_2.js
// Includes: 20 Question-Parts | 60 Micro-Steps | 15 Speed Quiz MCQs | Formula Bank
// ============================================================================

const EX_10_2 = {
  "id": "ex10_2",
  "chapter": "Chapter 10: Trigonometric Identities",
  "title": "Exercise 10.2",
  "subtitle": "Allied Angles & Identities — Pro Practice (All 7 Questions / 20 Parts)",
  "formulas": [
    {
      "category": "Allied Angles",
      "name": "General Allied Angles Formula",
      "formula": "$90^\\circ n \\pm \\theta$, where $n = 0, \\pm 1, \\pm 2, \\pm 3, \\dots$"
    },
    {
      "category": "Complementary (90° − θ)",
      "name": "Co-ratio Identities (1st Quadrant — All +)",
      "formula": "$\\sin(90^\\circ-\\theta)=\\cos\\theta,\\ \\cos(90^\\circ-\\theta)=\\sin\\theta,\\ \\tan(90^\\circ-\\theta)=\\cot\\theta,\\ \\cot(90^\\circ-\\theta)=\\tan\\theta,\\ \\sec(90^\\circ-\\theta)=\\operatorname{cosec}\\theta,\\ \\operatorname{cosec}(90^\\circ-\\theta)=\\sec\\theta$"
    },
    {
      "category": "Supplementary (180° − θ)",
      "name": "2nd Quadrant Rules (Only sin, cosec +)",
      "formula": "$\\sin(180^\\circ-\\theta)=\\sin\\theta,\\quad \\cos(180^\\circ-\\theta)=-\\cos\\theta,\\quad \\tan(180^\\circ-\\theta)=-\\tan\\theta$"
    },
    {
      "category": "Full Rotation & Negative Angles",
      "name": "Periodicity & Odd/Even Rules",
      "formula": "$\\sin(360^\\circ k \\pm \\theta)=\\pm\\sin\\theta,\\quad \\tan(2\\pi k+\\theta)=\\tan\\theta,\\quad \\operatorname{cosec}(-\\theta)=-\\operatorname{cosec}\\theta,\\quad \\cos(-\\theta)=\\cos\\theta$"
    },
    {
      "category": "Pythagorean & Reciprocal",
      "name": "Core Identities",
      "formula": "$\\sin^2\\theta+\\cos^2\\theta=1,\\quad \\frac{1}{\\sec\\theta}=\\cos\\theta,\\quad \\frac{1}{\\operatorname{cosec}\\theta}=\\sin\\theta,\\quad \\cot\\theta=\\frac{1}{\\tan\\theta}$"
    },
    {
      "category": "Compound Angles",
      "name": "Sum & Difference Formulas",
      "formula": "$\\cos(\\alpha-\\beta)=\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta,\\quad \\tan(\\alpha\\pm\\beta)=\\frac{\\tan\\alpha\\pm\\tan\\beta}{1\\mp\\tan\\alpha\\tan\\beta}$"
    },
    {
      "category": "r sin(θ + φ) Form",
      "name": "Harmonic Combination Formula",
      "formula": "$a\\sin\\theta+b\\cos\\theta=r\\sin(\\theta+\\phi)$, where $r=\\sqrt{a^2+b^2}$, $\\cos\\phi=\\frac{a}{r}$, $\\sin\\phi=\\frac{b}{r}$"
    },
    {
      "category": "Standard Exact Values",
      "name": "Must-Memorize Values",
      "formula": "$\\sin 30^\\circ=\\frac{1}{2},\\ \\tan 30^\\circ=\\frac{1}{\\sqrt{3}},\\ \\sin 45^\\circ=\\cos 45^\\circ=\\frac{1}{\\sqrt{2}},\\ \\tan 45^\\circ=1,\\ \\cos 90^\\circ=0,\\ \\cos 180^\\circ=-1$"
    }
  ],
  "speedQuiz": [
    {
      "q": "$\\sin(90^\\circ - \\theta)$ kis ke barabar hota hai?",
      "options": [
        "$\\cos\\theta$",
        "$-\\cos\\theta$",
        "$\\sin\\theta$",
        "$-\\sin\\theta$"
      ],
      "correct": 0
    },
    {
      "q": "$\\cos(180^\\circ - \\theta)$ ki sahi value kya hai?",
      "options": [
        "$\\cos\\theta$",
        "$-\\cos\\theta$",
        "$\\sin\\theta$",
        "$-\\sin\\theta$"
      ],
      "correct": 1
    },
    {
      "q": "$\\sin 675^\\circ$ ki exact value kya hoti hai?",
      "options": [
        "$\\frac{1}{\\sqrt{2}}$",
        "$-\\frac{1}{2}$",
        "$-\\frac{1}{\\sqrt{2}}$",
        "$-\\frac{\\sqrt{3}}{2}$"
      ],
      "correct": 2
    },
    {
      "q": "$\\tan\\left(\\frac{25\\pi}{6}\\right)$ kis ke equal hai?",
      "options": [
        "$\\sqrt{3}$",
        "$-\\frac{1}{\\sqrt{3}}$",
        "$1$",
        "$\\frac{1}{\\sqrt{3}}$"
      ],
      "correct": 3
    },
    {
      "q": "$\\operatorname{cosec}(2130^\\circ)$ ki value kya hogi?",
      "options": [
        "$-2$",
        "$2$",
        "$-\\frac{1}{2}$",
        "$-\\sqrt{2}$"
      ],
      "correct": 0
    },
    {
      "q": "$\\frac{\\sec 55^\\circ}{\\operatorname{cosec} 35^\\circ}$ ki value kya hai?",
      "options": [
        "$0$",
        "$1$",
        "$2$",
        "$-1$"
      ],
      "correct": 1
    },
    {
      "q": "$\\cos 1^\\circ + \\cos 2^\\circ + \\dots + \\cos 180^\\circ = ?$",
      "options": [
        "$1$",
        "$0$",
        "$-1$",
        "$180$"
      ],
      "correct": 2
    },
    {
      "q": "$\\tan 1^\\circ \\cdot \\tan 2^\\circ \\cdots \\tan 89^\\circ = ?$",
      "options": [
        "$-1$",
        "$0$",
        "$\\infty$",
        "$1$"
      ],
      "correct": 3
    },
    {
      "q": "Agar $15\\sin\\theta + 8\\cos\\theta = r\\sin(\\theta+\\phi)$ ho, to $r$ ki value kya hogi?",
      "options": [
        "$17$",
        "$23$",
        "$13$",
        "$\\sqrt{23}$"
      ],
      "correct": 0
    },
    {
      "q": "$\\tan(45^\\circ+\\theta)\\tan(45^\\circ-\\theta)$ kis ke barabar hai?",
      "options": [
        "$0$",
        "$1$",
        "$-1$",
        "$\\tan^2\\theta$"
      ],
      "correct": 1
    },
    {
      "q": "Agar $A+B+C=180^\\circ$ ho, to $\\cos\\left(\\frac{B+C}{2}\\right) = ?$",
      "options": [
        "$\\cos\\frac{A}{2}$",
        "$-\\sin\\frac{A}{2}$",
        "$\\sin\\frac{A}{2}$",
        "$\\tan\\frac{A}{2}$"
      ],
      "correct": 2
    },
    {
      "q": "$\\sin^2 2^\\circ + \\sin^2 88^\\circ$ ki value kya hoti hai?",
      "options": [
        "$0$",
        "$2$",
        "$\\frac{1}{2}$",
        "$1$"
      ],
      "correct": 3
    },
    {
      "q": "Allied angles ka general formula kya hai?",
      "options": [
        "$90^\\circ n \\pm \\theta$",
        "$180^\\circ n + \\theta$",
        "$45^\\circ n \\pm \\theta$",
        "$360^\\circ \\pm n\\theta$"
      ],
      "correct": 0
    },
    {
      "q": "$\\cot(90^\\circ - \\alpha)$ kis ke equal hota hai?",
      "options": [
        "$-\\tan\\alpha$",
        "$\\tan\\alpha$",
        "$\\cot\\alpha$",
        "$\\sec\\alpha$"
      ],
      "correct": 1
    },
    {
      "q": "Agar $A+B+C=180^\\circ$, to $\\tan A + \\tan B + \\tan C = ?$",
      "options": [
        "$0$",
        "$1$",
        "$\\tan A\\tan B\\tan C$",
        "$-\\tan A\\tan B\\tan C$"
      ],
      "correct": 2
    }
  ],
  "questions": [
    {
      "id": "q1_1",
      "number": "Q.1 (i)",
      "title": "Question 1 — Part (i)",
      "category": "allied",
      "difficulty": "Easy",
      "topic": "Allied Angles Formula",
      "problem": "Generate all allied angles if $\\theta = 60^\\circ$.",
      "easyTrick": "Bas formula $90^\\circ n \\pm \\theta$ mein $n = 0, \\pm 1, \\pm 2$ put karte jayein aur $\\pm$ pairs ko tarteeb (increasing order) se likh dein!",
      "finalAnswer": "$\\pm 30^\\circ,\\ \\pm 60^\\circ,\\ \\pm 120^\\circ,\\ \\pm 150^\\circ,\\ \\pm 240^\\circ,\\ \\dots$",
      "steps": [
        {
          "stepTitle": "Step 1: Allied Angles ka Formula likhein",
          "prompt": "Angle $\\theta = 60^\\circ$ ke allied angles maloom karne ka sahi formula kya hoga?",
          "hint": "Allied angles hamesha $90^\\circ$ ke integer multiple ($n$) mein $\\theta$ jama ya minus karke bante hain.",
          "options": [
            "$90^\\circ n \\pm 60^\\circ$, where $n = 0, \\pm 1, \\pm 2, \\dots$",
            "$180^\\circ n \\pm 60^\\circ$, where $n = 0, \\pm 1, \\pm 2, \\dots$",
            "$60^\\circ n \\pm 90^\\circ$, where $n = 0, \\pm 1, \\pm 2, \\dots$",
            "$360^\\circ n + 60^\\circ$, where $n = 0, 1, 2, \\dots$"
          ],
          "correct": 0,
          "wrongFeedback": "Allied angles ka general formula $90^\\circ n \\pm \\theta$ hota hai, isliye $\\theta = 60^\\circ$ rakhne par $90^\\circ n \\pm 60^\\circ$ banega.",
          "solvedLine": "$\\text{Allied angles} = 90^\\circ n \\pm 60^\\circ\\quad (n = 0, \\pm 1, \\pm 2, \\dots)$"
        },
        {
          "stepTitle": "Step 2: $n = 0$ aur $n = \\pm 1$ put karein",
          "prompt": "$n = 0$ aur $n = \\pm 1$ rakhne par kaunse angles hasil honge?",
          "hint": "$n=0 \\implies \\pm 60^\\circ$; $n=1 \\implies 90^\\circ \\pm 60^\\circ = 30^\\circ, 150^\\circ$; aur $n=-1$ inke negative dega.",
          "options": [
            "$\\pm 60^\\circ,\\ \\pm 90^\\circ,\\ \\pm 150^\\circ$",
            "$\\pm 60^\\circ,\\ \\pm 30^\\circ,\\ \\pm 150^\\circ$",
            "$\\pm 30^\\circ,\\ \\pm 120^\\circ,\\ \\pm 150^\\circ$",
            "$30^\\circ,\\ 60^\\circ,\\ 150^\\circ$ (sirf positive)"
          ],
          "correct": 1,
          "wrongFeedback": "$n=0$ se $\\pm 60^\\circ$, aur $n=\\pm 1$ se $90^\\circ - 60^\\circ = 30^\\circ$, $90^\\circ + 60^\\circ = 150^\\circ$ aur unke negatives ($-30^\\circ, -150^\\circ$) milte hain.",
          "solvedLine": "$n=0 \\Rightarrow \\pm 60^\\circ;\\quad n=\\pm 1 \\Rightarrow \\pm 30^\\circ,\\ \\pm 150^\\circ$"
        },
        {
          "stepTitle": "Step 3: $n = \\pm 2$ put karein aur Tarteeb dein",
          "prompt": "$n = \\pm 2$ ($180^\\circ \\pm 60^\\circ$) shamil karke saare angles ko barhti tarteeb mein likhein:",
          "hint": "$180^\\circ - 60^\\circ = 120^\\circ$ aur $180^\\circ + 60^\\circ = 240^\\circ$. Sab ko chhote se bade order mein rakhein.",
          "options": [
            "$\\pm 30^\\circ,\\ \\pm 60^\\circ,\\ \\pm 90^\\circ,\\ \\pm 120^\\circ,\\ \\pm 150^\\circ,\\ \\dots$",
            "$\\pm 60^\\circ,\\ \\pm 120^\\circ,\\ \\pm 180^\\circ,\\ \\pm 240^\\circ,\\ \\dots$",
            "$\\pm 30^\\circ,\\ \\pm 60^\\circ,\\ \\pm 120^\\circ,\\ \\pm 150^\\circ,\\ \\pm 240^\\circ,\\ \\dots$",
            "$\\pm 30^\\circ,\\ \\pm 60^\\circ,\\ \\pm 120^\\circ,\\ \\pm 210^\\circ,\\ \\pm 240^\\circ,\\ \\dots$"
          ],
          "correct": 2,
          "wrongFeedback": "$n=\\pm 2$ se $\\pm 120^\\circ$ aur $\\pm 240^\\circ$ milte hain. Sab ko tarteeb dene par $\\pm 30^\\circ, \\pm 60^\\circ, \\pm 120^\\circ, \\pm 150^\\circ, \\pm 240^\\circ, \\dots$ banta hai.",
          "solvedLine": "$\\text{Allied angles of } 60^\\circ: \\pm 30^\\circ,\\ \\pm 60^\\circ,\\ \\pm 120^\\circ,\\ \\pm 150^\\circ,\\ \\pm 240^\\circ,\\ \\dots$"
        }
      ]
    },
    {
      "id": "q1_2",
      "number": "Q.1 (ii)",
      "title": "Question 1 — Part (ii)",
      "category": "allied",
      "difficulty": "Easy",
      "topic": "Allied Angles Formula",
      "problem": "Generate all allied angles if $\\theta = 50^\\circ$.",
      "easyTrick": "Bilkul Part (i) ki tarah $90^\\circ n \\pm 50^\\circ$ mein $n = 0, \\pm 1, \\pm 2$ lagayein!",
      "finalAnswer": "$\\pm 40^\\circ,\\ \\pm 50^\\circ,\\ \\pm 130^\\circ,\\ \\pm 140^\\circ,\\ \\pm 230^\\circ,\\ \\dots$",
      "steps": [
        {
          "stepTitle": "Step 1: Formula mein $\\theta = 50^\\circ$ put karein",
          "prompt": "$90^\\circ n \\pm 50^\\circ$ mein $n = 0$ aur $n = \\pm 1$ rakhne par kya values milengi?",
          "hint": "$n=0 \\implies \\pm 50^\\circ$; $n=1 \\implies 90^\\circ - 50^\\circ = 40^\\circ$ aur $90^\\circ + 50^\\circ = 140^\\circ$.",
          "options": [
            "$\\pm 50^\\circ,\\ \\pm 30^\\circ,\\ \\pm 140^\\circ$",
            "$\\pm 50^\\circ,\\ \\pm 40^\\circ,\\ \\pm 130^\\circ$",
            "$\\pm 50^\\circ,\\ \\pm 40^\\circ,\\ \\pm 140^\\circ$",
            "$\\pm 50^\\circ,\\ \\pm 40^\\circ,\\ \\pm 150^\\circ$"
          ],
          "correct": 2,
          "wrongFeedback": "Check karein: $90^\\circ - 50^\\circ = 40^\\circ$ aur $90^\\circ + 50^\\circ = 140^\\circ$.",
          "solvedLine": "$n=0 \\Rightarrow \\pm 50^\\circ;\\quad n=\\pm 1 \\Rightarrow \\pm 40^\\circ,\\ \\pm 140^\\circ$"
        },
        {
          "stepTitle": "Step 2: $n = \\pm 2$ calculate karein",
          "prompt": "Ab $n = \\pm 2$ ($180^\\circ \\pm 50^\\circ$ aur $-180^\\circ \\pm 50^\\circ$) se kaunse pairs milenge?",
          "hint": "$180^\\circ - 50^\\circ = 130^\\circ$ aur $180^\\circ + 50^\\circ = 230^\\circ$.",
          "options": [
            "$\\pm 120^\\circ,\\ \\pm 230^\\circ$",
            "$\\pm 130^\\circ,\\ \\pm 230^\\circ$",
            "$\\pm 130^\\circ,\\ \\pm 220^\\circ$",
            "$\\pm 140^\\circ,\\ \\pm 230^\\circ$"
          ],
          "correct": 1,
          "wrongFeedback": "$180^\\circ - 50^\\circ = 130^\\circ$ aur $180^\\circ + 50^\\circ = 230^\\circ$ (dono $\\pm$ pairs mein).",
          "solvedLine": "$n=\\pm 2 \\Rightarrow \\pm 130^\\circ,\\ \\pm 230^\\circ$"
        },
        {
          "stepTitle": "Step 3: Increasing Order mein Final Sequence likhein",
          "prompt": "Saare angles ko tarteeb se likhne par sahi sequence kaunsi hogi?",
          "hint": "$40, 50, 130, 140, 230$ — har ek ke sath $\\pm$ lagayein.",
          "options": [
            "$\\pm 50^\\circ,\\ \\pm 40^\\circ,\\ \\pm 140^\\circ,\\ \\pm 130^\\circ,\\ \\pm 230^\\circ,\\ \\dots$",
            "$\\pm 40^\\circ,\\ \\pm 50^\\circ,\\ \\pm 120^\\circ,\\ \\pm 140^\\circ,\\ \\pm 230^\\circ,\\ \\dots$",
            "$\\pm 40^\\circ,\\ \\pm 50^\\circ,\\ \\pm 130^\\circ,\\ \\pm 140^\\circ,\\ \\pm 220^\\circ,\\ \\dots$",
            "$\\pm 40^\\circ,\\ \\pm 50^\\circ,\\ \\pm 130^\\circ,\\ \\pm 140^\\circ,\\ \\pm 230^\\circ,\\ \\dots$"
          ],
          "correct": 3,
          "wrongFeedback": "Chhote se bade order mein: $\\pm 40^\\circ, \\pm 50^\\circ, \\pm 130^\\circ, \\pm 140^\\circ, \\pm 230^\\circ, \\dots$",
          "solvedLine": "$\\text{Allied angles of } 50^\\circ: \\pm 40^\\circ,\\ \\pm 50^\\circ,\\ \\pm 130^\\circ,\\ \\pm 140^\\circ,\\ \\pm 230^\\circ,\\ \\dots$"
        }
      ]
    },
    {
      "id": "q2_1",
      "number": "Q.2 (i)",
      "title": "Question 2 — Part (i)",
      "category": "proof",
      "difficulty": "Easy",
      "topic": "Complementary Angles Proof",
      "problem": "Show that $\\frac{\\sin(90^\\circ - \\theta)}{\\operatorname{cosec}(90^\\circ - \\theta)} + \\frac{\\cos(90^\\circ - \\theta)}{\\sec(90^\\circ - \\theta)} = 1$.",
      "easyTrick": "Pehle chaaron $(90^\\circ - \\theta)$ terms ko co-ratios mein badal dein, phir reciprocal laga kar $\\cos^2\\theta + \\sin^2\\theta = 1$ bana dein!",
      "finalAnswer": "$\\text{Hence Proved: } \\text{L.H.S.} = \\text{R.H.S.} = 1$",
      "steps": [
        {
          "stepTitle": "Step 1: $(90^\\circ - \\theta)$ Co-ratio Rules lagayein",
          "prompt": "L.H.S. mein $(90^\\circ - \\theta)$ rules lagane se kya banega?",
          "hint": "$\\sin(90^\\circ-\\theta)=\\cos\\theta$, $\\operatorname{cosec}(90^\\circ-\\theta)=\\sec\\theta$, $\\cos(90^\\circ-\\theta)=\\sin\\theta$, $\\sec(90^\\circ-\\theta)=\\operatorname{cosec}\\theta$.",
          "options": [
            "$\\frac{\\cos\\theta}{\\sec\\theta} + \\frac{\\sin\\theta}{\\operatorname{cosec}\\theta}$",
            "$\\frac{\\cos\\theta}{\\operatorname{cosec}\\theta} + \\frac{\\sin\\theta}{\\sec\\theta}$",
            "$\\frac{-\\cos\\theta}{\\sec\\theta} + \\frac{\\sin\\theta}{\\operatorname{cosec}\\theta}$",
            "$\\frac{\\sin\\theta}{\\sec\\theta} + \\frac{\\cos\\theta}{\\operatorname{cosec}\\theta}$"
          ],
          "correct": 0,
          "wrongFeedback": "1st quadrant ($90^\\circ-\\theta$) mein sab positive hote hain aur ratio co-ratio mein badalta hai ($\\sin\\leftrightarrow\\cos$, $\\sec\\leftrightarrow\\operatorname{cosec}$).",
          "solvedLine": "$\\text{L.H.S.} = \\frac{\\cos\\theta}{\\sec\\theta} + \\frac{\\sin\\theta}{\\operatorname{cosec}\\theta}$"
        },
        {
          "stepTitle": "Step 2: Reciprocal Identities istemal karein",
          "prompt": "$\\frac{1}{\\sec\\theta} = \\cos\\theta$ aur $\\frac{1}{\\operatorname{cosec}\\theta} = \\sin\\theta$ lagane se kya hasil hoga?",
          "hint": "$\\cos\\theta \\cdot \\cos\\theta + \\sin\\theta \\cdot \\sin\\theta$ ban jayega.",
          "options": [
            "$\\cos\\theta + \\sin\\theta$",
            "$\\cos^2\\theta + \\sin^2\\theta$",
            "$\\cos^2\\theta - \\sin^2\\theta$",
            "$2\\sin\\theta\\cos\\theta$"
          ],
          "correct": 1,
          "wrongFeedback": "Denominator ka $\\sec\\theta$ upar ja kar $\\cos\\theta$ se multiply hoga ($\\cos^2\\theta$), aur $\\operatorname{cosec}\\theta$ upar ja kar $\\sin^2\\theta$ banayega.",
          "solvedLine": "$\\text{L.H.S.} = \\cos\\theta\\cdot\\cos\\theta + \\sin\\theta\\cdot\\sin\\theta = \\cos^2\\theta + \\sin^2\\theta$"
        },
        {
          "stepTitle": "Step 3: Pythagorean Identity se Proof Mukammal karein",
          "prompt": "$\\cos^2\\theta + \\sin^2\\theta$ kis identity se R.H.S. ke barabar hoga?",
          "hint": "Fundamental identity: $\\sin^2\\theta + \\cos^2\\theta = 1$.",
          "options": [
            "$\\cos^2\\theta + \\sin^2\\theta = 0$",
            "$\\cos^2\\theta + \\sin^2\\theta = 2$",
            "$\\cos^2\\theta + \\sin^2\\theta = 1 = \\text{R.H.S.}$",
            "$\\cos^2\\theta + \\sin^2\\theta = \\cos 2\\theta$"
          ],
          "correct": 2,
          "wrongFeedback": "Fundamental trigonometric identity ke mutabiq $\\sin^2\\theta + \\cos^2\\theta = 1$.",
          "solvedLine": "$\\text{L.H.S.} = 1 = \\text{R.H.S. (Proved)}$"
        }
      ]
    },
    {
      "id": "q2_2",
      "number": "Q.2 (ii)",
      "title": "Question 2 — Part (ii)",
      "category": "proof",
      "difficulty": "Easy",
      "topic": "Complementary Angles Pairing",
      "problem": "Show that $\\sin^2 2^\\circ + \\sin^2 3^\\circ + \\sin^2 87^\\circ + \\sin^2 88^\\circ = 2$.",
      "easyTrick": "Dekhein kaunse angles mil kar $90^\\circ$ banate hain: $2^\\circ + 88^\\circ = 90^\\circ$ aur $3^\\circ + 87^\\circ = 90^\\circ$! Bade angles ko $90^\\circ - \\theta$ likh dein.",
      "finalAnswer": "$\\text{Hence Proved: } \\text{L.H.S.} = \\text{R.H.S.} = 2$",
      "steps": [
        {
          "stepTitle": "Step 1: Bade Angles ko $90^\\circ - \\theta$ ki shakal mein likhein",
          "prompt": "$87^\\circ$ aur $88^\\circ$ ko $90^\\circ$ ke difference mein kaise likhenge?",
          "hint": "$90^\\circ - 3^\\circ = 87^\\circ$ aur $90^\\circ - 2^\\circ = 88^\\circ$.",
          "options": [
            "$\\sin^2(90^\\circ - 2^\\circ)$ aur $\\sin^2(90^\\circ - 3^\\circ)$",
            "$\\sin^2(90^\\circ - 3^\\circ)$ aur $\\sin^2(90^\\circ - 2^\\circ)$",
            "$\\sin^2(180^\\circ - 3^\\circ)$ aur $\\sin^2(180^\\circ - 2^\\circ)$",
            "$\\cos^2(90^\\circ - 3^\\circ)$ aur $\\cos^2(90^\\circ - 2^\\circ)$"
          ],
          "correct": 1,
          "wrongFeedback": "$87^\\circ = 90^\\circ - 3^\\circ$ aur $88^\\circ = 90^\\circ - 2^\\circ$ hota hai.",
          "solvedLine": "$\\text{L.H.S.} = \\sin^2 2^\\circ + \\sin^2 3^\\circ + \\sin^2(90^\\circ-3^\\circ) + \\sin^2(90^\\circ-2^\\circ)$"
        },
        {
          "stepTitle": "Step 2: $\\sin(90^\\circ - \\theta) = \\cos\\theta$ lagayein aur Pairs banayein",
          "prompt": "$\\sin(90^\\circ-\\theta) = \\cos\\theta$ lagane aur matching angles ke pairs banane par kya milega?",
          "hint": "$2^\\circ$ wale terms ko ek bracket mein aur $3^\\circ$ wale terms ko doosre bracket mein rakhein.",
          "options": [
            "$(\\sin^2 2^\\circ + \\cos^2 2^\\circ) + (\\sin^2 3^\\circ + \\cos^2 3^\\circ)$",
            "$(\\sin^2 2^\\circ + \\sin^2 3^\\circ) + (\\cos^2 2^\\circ - \\cos^2 3^\\circ)$",
            "$(\\sin^2 2^\\circ - \\cos^2 2^\\circ) + (\\sin^2 3^\\circ - \\cos^2 3^\\circ)$",
            "$(\\cos^2 2^\\circ + \\cos^2 3^\\circ)$"
          ],
          "correct": 0,
          "wrongFeedback": "$\\sin^2(90^\\circ-3^\\circ) = \\cos^2 3^\\circ$ aur $\\sin^2(90^\\circ-2^\\circ) = \\cos^2 2^\\circ$ ban jayega.",
          "solvedLine": "$\\text{L.H.S.} = (\\sin^2 2^\\circ + \\cos^2 2^\\circ) + (\\sin^2 3^\\circ + \\cos^2 3^\\circ)$"
        },
        {
          "stepTitle": "Step 3: $\\sin^2\\theta + \\cos^2\\theta = 1$ put karein",
          "prompt": "Dono brackets ki values lagane par final result kya aayega?",
          "hint": "Pehla bracket $= 1$ aur doosra bracket $= 1$.",
          "options": [
            "$1 \\times 1 = 1$",
            "$1 - 1 = 0$",
            "$2 + 2 = 4$",
            "$1 + 1 = 2 = \\text{R.H.S.}$"
          ],
          "correct": 3,
          "wrongFeedback": "Har pair $\\sin^2\\theta + \\cos^2\\theta = 1$ deta hai, isliye $1 + 1 = 2$.",
          "solvedLine": "$\\text{L.H.S.} = 1 + 1 = 2 = \\text{R.H.S. (Proved)}$"
        }
      ]
    },
    {
      "id": "q3_1",
      "number": "Q.3 (i)",
      "title": "Question 3 — Part (i)",
      "category": "evaluate",
      "difficulty": "Easy",
      "topic": "Large Angle Reduction (Degrees)",
      "problem": "Evaluate without using calculator: $\\sin 675^\\circ$.",
      "easyTrick": "Dekhein $675^\\circ$ kis $360^\\circ$ ke multiple ke sab se qareeb hai: $2 \\times 360^\\circ = 720^\\circ$! Bas $720^\\circ - 45^\\circ$ likh dein.",
      "finalAnswer": "$\\sin 675^\\circ = -\\frac{1}{\\sqrt{2}}$",
      "steps": [
        {
          "stepTitle": "Step 1: $360^\\circ$ ke Multiple mein torein",
          "prompt": "$675^\\circ$ ko $360^\\circ$ ke qareebi multiple ($720^\\circ$) ki shakal mein kaise likhenge?",
          "hint": "$720^\\circ - 675^\\circ = 45^\\circ$, aur $720^\\circ = 2(360^\\circ)$.",
          "options": [
            "$\\sin(2 \\times 360^\\circ + 45^\\circ)$",
            "$\\sin(2 \\times 360^\\circ - 45^\\circ)$",
            "$\\sin(360^\\circ + 45^\\circ)$",
            "$\\sin(2 \\times 360^\\circ - 30^\\circ)$"
          ],
          "correct": 1,
          "wrongFeedback": "$2 \\times 360^\\circ = 720^\\circ$, aur $720^\\circ - 45^\\circ = 675^\\circ$ hota hai.",
          "solvedLine": "$\\sin 675^\\circ = \\sin(2 \\times 360^\\circ - 45^\\circ)$"
        },
        {
          "stepTitle": "Step 2: Complete Rotations ($360^\\circ$) hata dein",
          "prompt": "Full circles hatane aur $\\sin(-\\theta) = -\\sin\\theta$ lagane se kya bachega?",
          "hint": "$\\sin(2\\times 360^\\circ - 45^\\circ) = \\sin(-45^\\circ) = -\\sin 45^\\circ$ (4th quadrant mein $\\sin$ negative hota hai).",
          "options": [
            "$+\\sin 45^\\circ$",
            "$-\\cos 45^\\circ$ (galat reduction)",
            "$-\\sin 45^\\circ$",
            "$+\\cos 45^\\circ$"
          ],
          "correct": 2,
          "wrongFeedback": "$360^\\circ$ hatane par $\\sin(-45^\\circ)$ bachta hai, aur $\\sin(-\\theta) = -\\sin\\theta$.",
          "solvedLine": "$= \\sin(-45^\\circ) = -\\sin 45^\\circ$"
        },
        {
          "stepTitle": "Step 3: Standard Exact Value put karein",
          "prompt": "$\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$ rakhne par final answer kya hoga?",
          "hint": "Bahar ka minus sign lagana mat bhoolein!",
          "options": [
            "$-\\frac{1}{\\sqrt{2}}$",
            "$\\frac{1}{\\sqrt{2}}$",
            "$-\\frac{1}{2}$",
            "$-\\frac{\\sqrt{3}}{2}$"
          ],
          "correct": 0,
          "wrongFeedback": "$\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$, isliye $-\\sin 45^\\circ = -\\frac{1}{\\sqrt{2}}$.",
          "solvedLine": "$\\sin 675^\\circ = -\\frac{1}{\\sqrt{2}}$"
        }
      ]
    },
    {
      "id": "q3_2",
      "number": "Q.3 (ii)",
      "title": "Question 3 — Part (ii)",
      "category": "evaluate",
      "difficulty": "Easy",
      "topic": "Large Angle Reduction (Radians)",
      "problem": "Evaluate without using calculator: $\\tan\\left(\\frac{25\\pi}{6}\\right)$.",
      "easyTrick": "$25$ ko $6$ ke qareebi multiple mein torein: $25 = 24 + 1$, jisse $\\frac{24\\pi}{6} = 4\\pi = 2(2\\pi)$ foran alag ho jayega!",
      "finalAnswer": "$\\tan\\left(\\frac{25\\pi}{6}\\right) = \\frac{1}{\\sqrt{3}}$",
      "steps": [
        {
          "stepTitle": "Step 1: Fraction ko $2\\pi$ ke Multiple mein torein",
          "prompt": "$\\frac{25\\pi}{6}$ ko simplify karke kaise split karenge?",
          "hint": "$\\frac{25\\pi}{6} = \\frac{24\\pi + \\pi}{6} = 4\\pi + \\frac{\\pi}{6} = 2(2\\pi) + \\frac{\\pi}{6}$.",
          "options": [
            "$2(2\\pi) - \\frac{\\pi}{6}$",
            "$4(2\\pi) + \\frac{\\pi}{6}$",
            "$2(2\\pi) + \\frac{\\pi}{3}$",
            "$2(2\\pi) + \\frac{\\pi}{6}$"
          ],
          "correct": 3,
          "wrongFeedback": "$24 \\div 6 = 4$, to $4\\pi = 2(2\\pi)$ aur remainder $+\\frac{\\pi}{6}$ bachta hai.",
          "solvedLine": "$\\frac{25\\pi}{6} = \\frac{24\\pi + \\pi}{6} = 4\\pi + \\frac{\\pi}{6} = 2(2\\pi) + \\frac{\\pi}{6}$"
        },
        {
          "stepTitle": "Step 2: Full Rotations ($2\\pi$) drop karein",
          "prompt": "$\\tan\\left(2(2\\pi) + \\frac{\\pi}{6}\\right)$ kis ke barabar hoga?",
          "hint": "Periodicity rule: $\\tan(2\\pi k + \\theta) = \\tan\\theta$.",
          "options": [
            "$\\tan\\left(\\frac{\\pi}{6}\\right)$",
            "$-\\tan\\left(\\frac{\\pi}{6}\\right)$",
            "$\\cot\\left(\\frac{\\pi}{6}\\right)$",
            "$\\tan\\left(\\frac{\\pi}{3}\\right)$"
          ],
          "correct": 0,
          "wrongFeedback": "Full rotations ($2(2\\pi)$) drop karne par 1st quadrant angle $+\\frac{\\pi}{6}$ bachta hai.",
          "solvedLine": "$\\tan\\left(\\frac{25\\pi}{6}\\right) = \\tan\\left(\\frac{\\pi}{6}\\right) = \\tan 30^\\circ$"
        },
        {
          "stepTitle": "Step 3: Exact Value put karein",
          "prompt": "$\\tan\\left(\\frac{\\pi}{6}\\right) = \\tan 30^\\circ$ ki exact value kya hai?",
          "hint": "$\\tan 30^\\circ = \\frac{\\sin 30^\\circ}{\\cos 30^\\circ} = \\frac{1/2}{\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}}$.",
          "options": [
            "$\\sqrt{3}$",
            "$\\frac{1}{\\sqrt{3}}$",
            "$1$",
            "$-\\frac{1}{\\sqrt{3}}$"
          ],
          "correct": 1,
          "wrongFeedback": "Yaad rakhein: $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$ hota hai (jabke $\\tan 60^\\circ = \\sqrt{3}$ hota hai).",
          "solvedLine": "$\\tan\\left(\\frac{25\\pi}{6}\\right) = \\frac{1}{\\sqrt{3}}$"
        }
      ]
    },
    {
      "id": "q3_3",
      "number": "Q.3 (iii)",
      "title": "Question 3 — Part (iii)",
      "category": "evaluate",
      "difficulty": "Medium",
      "topic": "Large Angle Reduction (Degrees)",
      "problem": "Evaluate without using calculator: $\\operatorname{cosec}(2130^\\circ)$.",
      "easyTrick": "$360^\\circ$ ka table dekhein: $6 \\times 360^\\circ = 2160^\\circ$, aur $2130^\\circ = 2160^\\circ - 30^\\circ$!",
      "finalAnswer": "$\\operatorname{cosec}(2130^\\circ) = -2$",
      "steps": [
        {
          "stepTitle": "Step 1: $360^\\circ$ ka Qareebi Multiple dhoondein",
          "prompt": "$2130^\\circ$ ko $360^\\circ$ ke multiple mein kaise likhenge?",
          "hint": "$6 \\times 360^\\circ = 2160^\\circ$, aur $2160^\\circ - 2130^\\circ = 30^\\circ$.",
          "options": [
            "$6(360^\\circ) + 30^\\circ$",
            "$5(360^\\circ) - 30^\\circ$",
            "$6(360^\\circ) - 30^\\circ$",
            "$6(360^\\circ) - 60^\\circ$"
          ],
          "correct": 2,
          "wrongFeedback": "$6 \\times 360^\\circ = 2160^\\circ$, isliye $2130^\\circ = 6(360^\\circ) - 30^\\circ$.",
          "solvedLine": "$\\operatorname{cosec}(2130^\\circ) = \\operatorname{cosec}(6 \\times 360^\\circ - 30^\\circ)$"
        },
        {
          "stepTitle": "Step 2: Complete Rotations aur Negative Sign rule lagayein",
          "prompt": "$6 \\times 360^\\circ$ drop karne ke baad $\\operatorname{cosec}(-30^\\circ)$ kis ke equal hoga?",
          "hint": "$\\operatorname{cosec}(-\\theta) = -\\operatorname{cosec}\\theta$ (4th quadrant mein $\\sin$ aur $\\operatorname{cosec}$ negative hote hain).",
          "options": [
            "$+\\operatorname{cosec} 30^\\circ$",
            "$-\\sec 30^\\circ$",
            "$-\\sin 30^\\circ$",
            "$-\\operatorname{cosec} 30^\\circ$"
          ],
          "correct": 3,
          "wrongFeedback": "$\\operatorname{cosec}(-\\theta) = -\\operatorname{cosec}\\theta$ hota hai.",
          "solvedLine": "$= \\operatorname{cosec}(-30^\\circ) = -\\operatorname{cosec} 30^\\circ$"
        },
        {
          "stepTitle": "Step 3: Exact Value maloom karein",
          "prompt": "Chunke $\\sin 30^\\circ = \\frac{1}{2}$, to $-\\operatorname{cosec} 30^\\circ$ ki value kya hogi?",
          "hint": "$\\operatorname{cosec} 30^\\circ = \\frac{1}{\\sin 30^\\circ} = 2$, aur sath minus sign lagayein.",
          "options": [
            "$-2$",
            "$2$",
            "$-\\frac{1}{2}$",
            "$-\\frac{2}{\\sqrt{3}}$"
          ],
          "correct": 0,
          "wrongFeedback": "$\\operatorname{cosec} 30^\\circ = \\frac{1}{1/2} = 2$, isliye $-\\operatorname{cosec} 30^\\circ = -2$.",
          "solvedLine": "$\\operatorname{cosec}(2130^\\circ) = -2$"
        }
      ]
    },
    {
      "id": "q3_4",
      "number": "Q.3 (iv)",
      "title": "Question 3 — Part (iv)",
      "category": "evaluate",
      "difficulty": "Easy",
      "topic": "Complementary Angles Evaluation",
      "problem": "Evaluate without using calculator: $\\frac{\\sec 55^\\circ}{\\operatorname{cosec} 35^\\circ} + \\frac{\\sin 48^\\circ}{\\cos 42^\\circ}$.",
      "easyTrick": "Dekhein $55^\\circ + 35^\\circ = 90^\\circ$ aur $48^\\circ + 42^\\circ = 90^\\circ$! Sirf upar wale (numerators) ko $90^\\circ - \\theta$ mein badal dein.",
      "finalAnswer": "$\\frac{\\sec 55^\\circ}{\\operatorname{cosec} 35^\\circ} + \\frac{\\sin 48^\\circ}{\\cos 42^\\circ} = 2$",
      "steps": [
        {
          "stepTitle": "Step 1: Numerators ko $90^\\circ - \\theta$ mein likhein",
          "prompt": "$55^\\circ$ aur $48^\\circ$ ko neeche wale angles ki shakal mein kaise rewrite karenge?",
          "hint": "$55^\\circ = 90^\\circ - 35^\\circ$ aur $48^\\circ = 90^\\circ - 42^\\circ$.",
          "options": [
            "$\\frac{\\sec(90^\\circ - 35^\\circ)}{\\operatorname{cosec} 35^\\circ} + \\frac{\\sin(90^\\circ - 42^\\circ)}{\\cos 42^\\circ}$",
            "$\\frac{\\sec(90^\\circ - 55^\\circ)}{\\operatorname{cosec} 35^\\circ} + \\frac{\\sin(90^\\circ - 48^\\circ)}{\\cos 42^\\circ}$",
            "$\\frac{\\sec(180^\\circ - 35^\\circ)}{\\operatorname{cosec} 35^\\circ} + \\frac{\\sin(180^\\circ - 42^\\circ)}{\\cos 42^\\circ}$",
            "$\\frac{\\operatorname{cosec}(90^\\circ - 35^\\circ)}{\\operatorname{cosec} 35^\\circ} + \\frac{\\cos(90^\\circ - 42^\\circ)}{\\cos 42^\\circ}$"
          ],
          "correct": 0,
          "wrongFeedback": "$55^\\circ = 90^\\circ - 35^\\circ$ aur $48^\\circ = 90^\\circ - 42^\\circ$ likhein (function abhi change nahi hoga).",
          "solvedLine": "$= \\frac{\\sec(90^\\circ - 35^\\circ)}{\\operatorname{cosec} 35^\\circ} + \\frac{\\sin(90^\\circ - 42^\\circ)}{\\cos 42^\\circ}$"
        },
        {
          "stepTitle": "Step 2: Co-ratio Rules lagayein",
          "prompt": "$\\sec(90^\\circ-\\theta)=\\operatorname{cosec}\\theta$ aur $\\sin(90^\\circ-\\theta)=\\cos\\theta$ lagane se kya banega?",
          "hint": "Upar aur neeche bilkul same terms ban jayengi!",
          "options": [
            "$\\frac{\\cos 35^\\circ}{\\operatorname{cosec} 35^\\circ} + \\frac{\\cos 42^\\circ}{\\cos 42^\\circ}$",
            "$\\frac{\\operatorname{cosec} 35^\\circ}{\\operatorname{cosec} 35^\\circ} + \\frac{\\cos 42^\\circ}{\\cos 42^\\circ}$",
            "$\\frac{-\\operatorname{cosec} 35^\\circ}{\\operatorname{cosec} 35^\\circ} + \\frac{\\cos 42^\\circ}{\\cos 42^\\circ}$",
            "$\\frac{\\operatorname{cosec} 35^\\circ}{\\operatorname{cosec} 35^\\circ} - \\frac{\\cos 42^\\circ}{\\cos 42^\\circ}$"
          ],
          "correct": 1,
          "wrongFeedback": "$\\sec(90^\\circ-35^\\circ) = \\operatorname{cosec} 35^\\circ$ aur $\\sin(90^\\circ-42^\\circ) = \\cos 42^\\circ$.",
          "solvedLine": "$= \\frac{\\operatorname{cosec} 35^\\circ}{\\operatorname{cosec} 35^\\circ} + \\frac{\\cos 42^\\circ}{\\cos 42^\\circ}$"
        },
        {
          "stepTitle": "Step 3: Cancel aur Add karein",
          "prompt": "Identical terms cancel karne par final value kya milegi?",
          "hint": "$1 + 1 = 2$.",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$-2$"
          ],
          "correct": 2,
          "wrongFeedback": "Dono fractions cancel ho kar $1$ aur $1$ dete hain, so $1 + 1 = 2$.",
          "solvedLine": "$= 1 + 1 = 2$"
        }
      ]
    },
    {
      "id": "q3_5",
      "number": "Q.3 (v)",
      "title": "Question 3 — Part (v)",
      "category": "evaluate",
      "difficulty": "Medium",
      "topic": "Complementary Angles + Exact Value",
      "problem": "Evaluate without using calculator: $2\\frac{\\sin 56^\\circ}{\\cos 34^\\circ} - \\frac{\\cot 37^\\circ}{\\tan 53^\\circ} - \\sqrt{2}\\sin 45^\\circ$.",
      "easyTrick": "$56^\\circ + 34^\\circ = 90^\\circ$, $37^\\circ + 53^\\circ = 90^\\circ$, aur $\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$ se $\\sqrt{2}$ foran cancel ho jata hai!",
      "finalAnswer": "$2\\frac{\\sin 56^\\circ}{\\cos 34^\\circ} - \\frac{\\cot 37^\\circ}{\\tan 53^\\circ} - \\sqrt{2}\\sin 45^\\circ = 0$",
      "steps": [
        {
          "stepTitle": "Step 1: Complementary Pairs aur $\\sin 45^\\circ$ put karein",
          "prompt": "$56^\\circ = 90^\\circ-34^\\circ$, $37^\\circ = 90^\\circ-53^\\circ$ aur $\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$ rakhne se kya banega?",
          "hint": "Teesre term mein $\\sqrt{2} \\cdot \\frac{1}{\\sqrt{2}} = 1$ ho jayega.",
          "options": [
            "$2\\frac{\\sin(90^\\circ-34^\\circ)}{\\cos 34^\\circ} - \\frac{\\cot(90^\\circ-53^\\circ)}{\\tan 53^\\circ} - \\sqrt{2}\\left(\\frac{1}{\\sqrt{2}}\\right)$",
            "$2\\frac{\\sin(90^\\circ-34^\\circ)}{\\cos 34^\\circ} - \\frac{\\cot(90^\\circ-53^\\circ)}{\\tan 53^\\circ} - \\sqrt{2}\\left(\\frac{1}{2}\\right)$",
            "$2\\frac{\\sin(90^\\circ-56^\\circ)}{\\cos 34^\\circ} - \\frac{\\cot(90^\\circ-37^\\circ)}{\\tan 53^\\circ} - 1$",
            "$2\\frac{\\sin(90^\\circ-34^\\circ)}{\\cos 34^\\circ} + \\frac{\\cot(90^\\circ-53^\\circ)}{\\tan 53^\\circ} - 1$"
          ],
          "correct": 0,
          "wrongFeedback": "$\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$ hota hai, aur $56^\\circ = 90^\\circ-34^\\circ$, $37^\\circ = 90^\\circ-53^\\circ$.",
          "solvedLine": "$= 2\\frac{\\sin(90^\\circ-34^\\circ)}{\\cos 34^\\circ} - \\frac{\\cot(90^\\circ-53^\\circ)}{\\tan 53^\\circ} - \\sqrt{2}\\left(\\frac{1}{\\sqrt{2}}\\right)$"
        },
        {
          "stepTitle": "Step 2: Co-ratio Rules lagayein",
          "prompt": "$\\sin(90^\\circ-34^\\circ)=\\cos 34^\\circ$ aur $\\cot(90^\\circ-53^\\circ)=\\tan 53^\\circ$ lagane par kya milega?",
          "hint": "Har fraction cancel ho kar $1$ ban jayega.",
          "options": [
            "$2(1) + 1 - 1$",
            "$2(1) - 1 - 1$",
            "$2(1) - 1 - \\sqrt{2}$",
            "$1 - 1 - 1$"
          ],
          "correct": 1,
          "wrongFeedback": "Pehla term $2(1)$, doosra $-1$, aur teesra $-\\sqrt{2}\\cdot\\frac{1}{\\sqrt{2}} = -1$ banega.",
          "solvedLine": "$= 2\\frac{\\cos 34^\\circ}{\\cos 34^\\circ} - \\frac{\\tan 53^\\circ}{\\tan 53^\\circ} - 1 = 2(1) - 1 - 1$"
        },
        {
          "stepTitle": "Step 3: Final Calculation karein",
          "prompt": "$2 - 1 - 1$ ka final answer kya hoga?",
          "hint": "$2 - 2 = 0$.",
          "options": [
            "$2$",
            "$1$",
            "$-1$",
            "$0$"
          ],
          "correct": 3,
          "wrongFeedback": "$2 - 1 - 1 = 2 - 2 = 0$.",
          "solvedLine": "$= 2 - 2 = 0$"
        }
      ]
    },
    {
      "id": "q3_6",
      "number": "Q.3 (vi)",
      "title": "Question 3 — Part (vi)",
      "category": "evaluate",
      "difficulty": "Exam Favorite",
      "topic": "Supplementary Series Cancellation",
      "problem": "Evaluate without using calculator: $\\cos 1^\\circ + \\cos 2^\\circ + \\cos 3^\\circ + \\dots + \\cos 180^\\circ$.",
      "easyTrick": "$1^\\circ$ ko $179^\\circ$ ke sath, $2^\\circ$ ko $178^\\circ$ ke sath pair banayein (jin ka sum $180^\\circ$ ho). Har pair kat kar $0$ ban jayega—sirf $\\cos 90^\\circ$ aur $\\cos 180^\\circ$ bachenge!",
      "finalAnswer": "$\\cos 1^\\circ + \\cos 2^\\circ + \\dots + \\cos 180^\\circ = -1$",
      "bookNote": "Textbook Printing Swap Note (p. 413): Book ke answer key mein ghalti se Part (vi) aur Part (vii) ke answers aapas mein swap print ho gaye hain. Mathematically Part (vi) ka 100% sahi jawab $-1$ hai.",
      "steps": [
        {
          "stepTitle": "Step 1: $180^\\circ$ banane wale Pairs aur bache hue Terms pehchanein",
          "prompt": "$1^\\circ$ se $89^\\circ$ ko $179^\\circ$ se $91^\\circ$ ke sath pair karne ke baad kaunse do terms akele bachenge?",
          "hint": "$90^\\circ$ bilkul beech mein hai aur $180^\\circ$ sab se akhir mein (kyunke $0^\\circ$ series mein nahi hai).",
          "options": [
            "Sirf $\\cos 90^\\circ$",
            "$\\cos 90^\\circ$ aur $\\cos 180^\\circ$",
            "$\\cos 45^\\circ$ aur $\\cos 180^\\circ$",
            "Koi term akela nahi bachta"
          ],
          "correct": 1,
          "wrongFeedback": "$1^\\circ+179^\\circ=180^\\circ$ se $89^\\circ+91^\\circ=180^\\circ$ tak 89 pairs bante hain; $\\cos 90^\\circ$ aur $\\cos 180^\\circ$ akele bachte hain.",
          "solvedLine": "$= (\\cos 1^\\circ + \\cos 179^\\circ) + \\dots + (\\cos 89^\\circ + \\cos 91^\\circ) + \\cos 90^\\circ + \\cos 180^\\circ$"
        },
        {
          "stepTitle": "Step 2: Supplementary Rule $\\cos(180^\\circ - \\theta) = -\\cos\\theta$ lagayein",
          "prompt": "Har pair $(\\cos\\theta + \\cos(180^\\circ-\\theta))$ simplify ho kar kya ban jayega?",
          "hint": "$\\cos 179^\\circ = \\cos(180^\\circ - 1^\\circ) = -\\cos 1^\\circ$, to $\\cos 1^\\circ - \\cos 1^\\circ = 0$.",
          "options": [
            "$2\\cos\\theta$",
            "$1$",
            "$0$",
            "$-1$"
          ],
          "correct": 2,
          "wrongFeedback": "$\\cos(180^\\circ-\\theta) = -\\cos\\theta$, isliye har pair $\\cos\\theta - \\cos\\theta = 0$ ho jata hai.",
          "solvedLine": "$= (\\cos 1^\\circ - \\cos 1^\\circ) + \\dots + (\\cos 89^\\circ - \\cos 89^\\circ) + \\cos 90^\\circ + \\cos 180^\\circ$"
        },
        {
          "stepTitle": "Step 3: $\\cos 90^\\circ$ aur $\\cos 180^\\circ$ ki Values put karein",
          "prompt": "$\\cos 90^\\circ = 0$ aur $\\cos 180^\\circ = -1$ put karne par final sum kya hoga?",
          "hint": "$0 + 0 + \\dots + 0 + 0 + (-1) = -1$.",
          "options": [
            "$-1$",
            "$+1$",
            "$0$",
            "$-2$"
          ],
          "correct": 0,
          "wrongFeedback": "$\\cos 90^\\circ = 0$ aur $\\cos 180^\\circ = -1$, isliye final jawab $-1$ aata hai.",
          "solvedLine": "$= 0 + 0 + (-1) = -1$"
        }
      ]
    },
    {
      "id": "q3_7",
      "number": "Q.3 (vii)",
      "title": "Question 3 — Part (vii)",
      "category": "evaluate",
      "difficulty": "Exam Favorite",
      "topic": "Complementary Product Cancellation",
      "problem": "Evaluate without using calculator: $\\tan 1^\\circ \\cdot \\tan 2^\\circ \\cdot \\tan 3^\\circ \\cdots \\tan 89^\\circ$.",
      "easyTrick": "$1^\\circ$ ko $89^\\circ$ ke sath, $2^\\circ$ ko $88^\\circ$ ke sath pair karein (sum $= 90^\\circ$). Har pair $\\tan\\theta\\cdot\\cot\\theta = 1$ banega aur beech mein $\\tan 45^\\circ = 1$!",
      "finalAnswer": "$\\tan 1^\\circ \\cdot \\tan 2^\\circ \\cdots \\tan 89^\\circ = 1$",
      "bookNote": "Textbook Printing Swap Note (p. 413): $1^\\circ$ se $89^\\circ$ tak saare angles 1st quadrant mein hain (sab positive), so unka product kabhi $-1$ nahi ho sakta! Book mein Part (vi) aur (vii) swap print hue hain; sahi jawab $+1$ hai.",
      "steps": [
        {
          "stepTitle": "Step 1: $90^\\circ$ banane wale Pairs aur Middle Term pehchanein",
          "prompt": "$(1^\\circ, 89^\\circ), (2^\\circ, 88^\\circ), \\dots, (44^\\circ, 46^\\circ)$ ke pairs banane par beech mein kaunsa akela term bachega?",
          "hint": "$44^\\circ$ aur $46^\\circ$ ke bilkul darmiyan $45^\\circ$ aata hai.",
          "options": [
            "$\\tan 90^\\circ$",
            "$\\tan 45^\\circ$",
            "$\\tan 30^\\circ$",
            "Koi term akela nahi bachta"
          ],
          "correct": 1,
          "wrongFeedback": "44 pairs ($1^\\circ$–$44^\\circ$ aur $46^\\circ$–$89^\\circ$) ke beech mein $\\tan 45^\\circ$ akela bachta hai.",
          "solvedLine": "$= (\\tan 1^\\circ \\tan 89^\\circ)(\\tan 2^\\circ \\tan 88^\\circ)\\cdots(\\tan 44^\\circ \\tan 46^\\circ)\\cdot\\tan 45^\\circ$"
        },
        {
          "stepTitle": "Step 2: $\\tan(90^\\circ - \\theta) = \\cot\\theta = \\frac{1}{\\tan\\theta}$ lagayein",
          "prompt": "Har pair $(\\tan\\theta \\cdot \\tan(90^\\circ - \\theta))$ simplify ho kar kis ke barabar hoga?",
          "hint": "$\\tan 89^\\circ = \\tan(90^\\circ - 1^\\circ) = \\cot 1^\\circ = \\frac{1}{\\tan 1^\\circ}$.",
          "options": [
            "$0$",
            "$-1$",
            "$\\tan^2\\theta$",
            "$1$"
          ],
          "correct": 3,
          "wrongFeedback": "$\\tan\\theta \\cdot \\frac{1}{\\tan\\theta} = 1$, isliye har pair kat kar $1$ ban jata hai.",
          "solvedLine": "$= \\left(\\tan 1^\\circ \\cdot \\frac{1}{\\tan 1^\\circ}\\right)\\cdots\\left(\\tan 44^\\circ \\cdot \\frac{1}{\\tan 44^\\circ}\\right)\\cdot\\tan 45^\\circ$"
        },
        {
          "stepTitle": "Step 3: $\\tan 45^\\circ = 1$ put karke Multiply karein",
          "prompt": "$1 \\times 1 \\times \\dots \\times 1 \\times \\tan 45^\\circ$ ka final jawab kya hoga?",
          "hint": "$\\tan 45^\\circ = 1$, aur $1$ ko kitni hi baar multiply karein $1$ hi rehta hai.",
          "options": [
            "$1$",
            "$-1$",
            "$0$",
            "$45$"
          ],
          "correct": 0,
          "wrongFeedback": "Saare terms positive hain aur har pair $= 1$, sath $\\tan 45^\\circ = 1$, isliye product $= 1$.",
          "solvedLine": "$= 1 \\times 1 \\times \\dots \\times 1 \\times 1 = 1$"
        }
      ]
    },
    {
      "id": "q4_1",
      "number": "Q.4 (i)",
      "title": "Question 4 — Part (i)",
      "category": "proof",
      "difficulty": "Easy",
      "topic": "Compound Angle Proof (cos)",
      "problem": "Show that $\\cos(45^\\circ - \\theta) = \\frac{1}{\\sqrt{2}}(\\cos\\theta + \\sin\\theta)$.",
      "easyTrick": "Bas $\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$ kholein (yaad rakhein $\\cos$ mein sign ulta hota hai: minus ke liye plus!).",
      "finalAnswer": "$\\text{Hence Proved: } \\cos(45^\\circ - \\theta) = \\frac{1}{\\sqrt{2}}(\\cos\\theta + \\sin\\theta)$",
      "steps": [
        {
          "stepTitle": "Step 1: $\\cos(\\alpha - \\beta)$ Formula kholein",
          "prompt": "L.H.S. $= \\cos(45^\\circ - \\theta)$ ko compound angle formula se expand karein:",
          "hint": "Formula: $\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$.",
          "options": [
            "$\\cos 45^\\circ\\cos\\theta - \\sin 45^\\circ\\sin\\theta$",
            "$\\cos 45^\\circ\\cos\\theta + \\sin 45^\\circ\\sin\\theta$",
            "$\\sin 45^\\circ\\cos\\theta + \\cos 45^\\circ\\sin\\theta$",
            "$\\cos 45^\\circ - \\cos\\theta$"
          ],
          "correct": 1,
          "wrongFeedback": "$\\cos(\\alpha - \\beta)$ mein dono $\\cos$ sath, dono $\\sin$ sath, aur beech mein PLUS ($+$) sign aata hai.",
          "solvedLine": "$\\text{L.H.S.} = \\cos 45^\\circ\\cos\\theta + \\sin 45^\\circ\\sin\\theta$"
        },
        {
          "stepTitle": "Step 2: $\\cos 45^\\circ$ aur $\\sin 45^\\circ$ ki Values put karein",
          "prompt": "$\\cos 45^\\circ = \\frac{1}{\\sqrt{2}}$ aur $\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$ rakh kar common nikalein:",
          "hint": "Dono terms mein $\\frac{1}{\\sqrt{2}}$ maujood hai—usay bracket se bahar le lein!",
          "options": [
            "$\\frac{1}{2}(\\cos\\theta + \\sin\\theta)$",
            "$\\frac{1}{\\sqrt{2}}(\\cos\\theta - \\sin\\theta)$",
            "$\\frac{1}{\\sqrt{2}}(\\cos\\theta + \\sin\\theta) = \\text{R.H.S.}$",
            "$\\sqrt{2}(\\cos\\theta + \\sin\\theta)$"
          ],
          "correct": 2,
          "wrongFeedback": "$\\frac{1}{\\sqrt{2}}\\cos\\theta + \\frac{1}{\\sqrt{2}}\\sin\\theta = \\frac{1}{\\sqrt{2}}(\\cos\\theta + \\sin\\theta)$.",
          "solvedLine": "$\\text{L.H.S.} = \\frac{1}{\\sqrt{2}}\\cos\\theta + \\frac{1}{\\sqrt{2}}\\sin\\theta = \\frac{1}{\\sqrt{2}}(\\cos\\theta + \\sin\\theta) = \\text{R.H.S.}$"
        }
      ]
    },
    {
      "id": "q4_2",
      "number": "Q.4 (ii)",
      "title": "Question 4 — Part (ii)",
      "category": "proof",
      "difficulty": "Medium",
      "topic": "Compound Angle Proof (tan)",
      "problem": "Show that $\\tan(45^\\circ + \\theta)\\tan(45^\\circ - \\theta) = 1$.",
      "easyTrick": "Dono par $\\tan(\\alpha \\pm \\beta)$ lagayein aur $\\tan 45^\\circ = 1$ put kar dein—dono fractions ek doosre ke bilkul ulte (reciprocals) ban kar kat jayenge!",
      "finalAnswer": "$\\text{Hence Proved: } \\tan(45^\\circ + \\theta)\\tan(45^\\circ - \\theta) = 1$",
      "steps": [
        {
          "stepTitle": "Step 1: $\\tan(45^\\circ + \\theta)$ aur $\\tan(45^\\circ - \\theta)$ expand karein",
          "prompt": "$\\tan(\\alpha\\pm\\beta) = \\frac{\\tan\\alpha\\pm\\tan\\beta}{1\\mp\\tan\\alpha\\tan\\beta}$ lagane se L.H.S. kya banega?",
          "hint": "Plus wale mein upar $+$ neeche $-$, aur minus wale mein upar $-$ neeche $+$.",
          "options": [
            "$\\frac{\\tan 45^\\circ + \\tan\\theta}{1 - \\tan 45^\\circ\\tan\\theta} \\cdot \\frac{\\tan 45^\\circ - \\tan\\theta}{1 + \\tan 45^\\circ\\tan\\theta}$",
            "$\\frac{\\tan 45^\\circ + \\tan\\theta}{1 + \\tan 45^\\circ\\tan\\theta} \\cdot \\frac{\\tan 45^\\circ - \\tan\\theta}{1 - \\tan 45^\\circ\\tan\\theta}$",
            "$(\\tan 45^\\circ + \\tan\\theta)(\\tan 45^\\circ - \\tan\\theta)$",
            "$\\frac{\\tan 45^\\circ + \\tan\\theta}{1 - \\tan\\theta} \\cdot \\frac{\\tan 45^\\circ - \\tan\\theta}{1 - \\tan\\theta}$"
          ],
          "correct": 0,
          "wrongFeedback": "$\\tan(\\alpha+\\beta)$ ke denominator mein $1-\\tan\\alpha\\tan\\beta$, aur $\\tan(\\alpha-\\beta)$ ke denominator mein $1+\\tan\\alpha\\tan\\beta$ hota hai.",
          "solvedLine": "$\\text{L.H.S.} = \\frac{\\tan 45^\\circ + \\tan\\theta}{1 - \\tan 45^\\circ\\tan\\theta} \\cdot \\frac{\\tan 45^\\circ - \\tan\\theta}{1 + \\tan 45^\\circ\\tan\\theta}$"
        },
        {
          "stepTitle": "Step 2: $\\tan 45^\\circ = 1$ put karein",
          "prompt": "Har $\\tan 45^\\circ$ ki jagah $1$ lagane se kya bachega?",
          "hint": "$1\\cdot\\tan\\theta = \\tan\\theta$ hota hai.",
          "options": [
            "$\\frac{1 + \\tan\\theta}{1 + \\tan\\theta} \\cdot \\frac{1 - \\tan\\theta}{1 - \\tan\\theta}$",
            "$\\frac{1 + \\tan\\theta}{1 - \\tan\\theta} \\cdot \\frac{1 - \\tan\\theta}{1 + \\tan\\theta}$",
            "$\\frac{1 + \\tan\\theta}{1 - \\tan\\theta} + \\frac{1 - \\tan\\theta}{1 + \\tan\\theta}$",
            "$\\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}$"
          ],
          "correct": 1,
          "wrongFeedback": "$\\tan 45^\\circ = 1$ rakhne par $\\frac{1+\\tan\\theta}{1-\\tan\\theta} \\cdot \\frac{1-\\tan\\theta}{1+\\tan\\theta}$ banta hai.",
          "solvedLine": "$\\text{L.H.S.} = \\frac{1 + \\tan\\theta}{1 - \\tan\\theta} \\cdot \\frac{1 - \\tan\\theta}{1 + \\tan\\theta}$"
        },
        {
          "stepTitle": "Step 3: Cross-Cancel karein",
          "prompt": "$(1+\\tan\\theta)$ aur $(1-\\tan\\theta)$ cancel karne par final result kya hoga?",
          "hint": "Sab kuch aapas mein cancel ho kar $1$ dega.",
          "options": [
            "$0$",
            "$-1$",
            "$1 = \\text{R.H.S.}$",
            "$\\tan^2\\theta$"
          ],
          "correct": 2,
          "wrongFeedback": "Numerator aur denominator bilkul same factors hain jo kat kar $1$ dete hain.",
          "solvedLine": "$\\text{L.H.S.} = 1 = \\text{R.H.S. (Proved)}$"
        }
      ]
    },
    {
      "id": "q5_1",
      "number": "Q.5 (i)",
      "title": "Question 5 — Part (i)",
      "category": "rsin",
      "difficulty": "Exam Favorite",
      "topic": "Express as $r\\sin(\\theta+\\phi)$",
      "problem": "Express $15\\sin\\theta + 8\\cos\\theta$ in the form $r\\sin(\\theta + \\phi)$ where $\\theta, \\phi$ are in the 1st quadrant.",
      "easyTrick": "$a\\sin\\theta + b\\cos\\theta$ ke liye hamesha $a = r\\cos\\phi$ aur $b = r\\sin\\phi$ lein, phir $r = \\sqrt{a^2 + b^2}$ nikalein!",
      "finalAnswer": "$17\\sin(\\theta+\\phi)$, where $\\cos\\phi = \\frac{15}{17}$ and $\\sin\\phi = \\frac{8}{17}$",
      "steps": [
        {
          "stepTitle": "Step 1: $r\\cos\\phi$ aur $r\\sin\\phi$ Let karein",
          "prompt": "$15\\sin\\theta + 8\\cos\\theta$ ko $r\\sin(\\theta+\\phi)$ banane ke liye sahi substitution kya hogi?",
          "hint": "$\\sin\\theta$ ke sath wale ($15$) ko $r\\cos\\phi$ aur $\\cos\\theta$ ke sath wale ($8$) ko $r\\sin\\phi$ lein taake $\\sin\\theta\\cos\\phi + \\cos\\theta\\sin\\phi$ bane.",
          "options": [
            "$15 = r\\cos\\phi$ and $8 = r\\sin\\phi$",
            "$15 = r\\sin\\phi$ and $8 = r\\cos\\phi$",
            "$15 = r\\tan\\phi$ and $8 = r\\cot\\phi$",
            "$15 = \\cos\\phi$ and $8 = \\sin\\phi$"
          ],
          "correct": 0,
          "wrongFeedback": "$\\sin(\\theta+\\phi) = \\sin\\theta\\cos\\phi + \\cos\\theta\\sin\\phi$ banane ke liye $\\sin\\theta$ ka coefficient $r\\cos\\phi$ aur $\\cos\\theta$ ka coefficient $r\\sin\\phi$ let kiya jata hai.",
          "solvedLine": "$\\text{Let } 15 = r\\cos\\phi\\ \\text{...(1)} \\quad \\text{and} \\quad 8 = r\\sin\\phi\\ \\text{...(2)}$"
        },
        {
          "stepTitle": "Step 2: Square & Add karke $r$ maloom karein",
          "prompt": "Eq. (1) aur (2) ko square karke add karne par ($15^2 + 8^2 = r^2$) $r$ ki value kya aayegi?",
          "hint": "$15^2 = 225$, $8^2 = 64$, so $r^2 = 225 + 64 = 289$.",
          "options": [
            "$r = 23$",
            "$r = 13$",
            "$r = 19$",
            "$r = 17$"
          ],
          "correct": 3,
          "wrongFeedback": "$15^2 + 8^2 = 225 + 64 = 289$, aur $\\sqrt{289} = 17$ (1st quadrant mein positive).",
          "solvedLine": "$r^2(\\cos^2\\phi+\\sin^2\\phi) = 225+64 = 289 \\implies r = 17$"
        },
        {
          "stepTitle": "Step 3: $\\cos\\phi$, $\\sin\\phi$ aur Final Form likhein",
          "prompt": "$r = 17$ rakhne par $\\cos\\phi$, $\\sin\\phi$ aur final expression kya banega?",
          "hint": "Eq. (1) se $\\cos\\phi = \\frac{15}{17}$, Eq. (2) se $\\sin\\phi = \\frac{8}{17}$, aur expression $17\\sin(\\theta+\\phi)$.",
          "options": [
            "$17\\sin(\\theta+\\phi)$ where $\\cos\\phi = \\frac{8}{17},\\ \\sin\\phi = \\frac{15}{17}$",
            "$17\\sin(\\theta+\\phi)$ where $\\cos\\phi = \\frac{15}{17},\\ \\sin\\phi = \\frac{8}{17}$",
            "$17\\cos(\\theta+\\phi)$ where $\\cos\\phi = \\frac{15}{17},\\ \\sin\\phi = \\frac{8}{17}$",
            "$289\\sin(\\theta+\\phi)$ where $\\cos\\phi = \\frac{15}{17},\\ \\sin\\phi = \\frac{8}{17}$"
          ],
          "correct": 1,
          "wrongFeedback": "$\\cos\\phi = \\frac{15}{17}$, $\\sin\\phi = \\frac{8}{17}$, aur $r\\sin(\\theta+\\phi) = 17\\sin(\\theta+\\phi)$.",
          "solvedLine": "$15\\sin\\theta + 8\\cos\\theta = 17\\sin(\\theta+\\phi);\\ \\cos\\phi=\\frac{15}{17},\\ \\sin\\phi=\\frac{8}{17}$"
        }
      ]
    },
    {
      "id": "q5_2",
      "number": "Q.5 (ii)",
      "title": "Question 5 — Part (ii)",
      "category": "rsin",
      "difficulty": "Medium",
      "topic": "Express as $r\\sin(\\theta+\\phi)$",
      "problem": "Express $\\frac{\\sqrt{3}}{2}\\sin\\theta + \\frac{1}{2}\\cos\\theta$ in the form $r\\sin(\\theta + \\phi)$ where $\\theta, \\phi$ are in the 1st quadrant.",
      "easyTrick": "Yahan $\\left(\\frac{\\sqrt{3}}{2}\\right)^2 + \\left(\\frac{1}{2}\\right)^2 = \\frac{3}{4} + \\frac{1}{4} = 1$, to $r = 1$ bilkul aasani se nikal aata hai!",
      "finalAnswer": "$\\sin(\\theta+\\phi)$, where $\\cos\\phi = \\frac{\\sqrt{3}}{2}$ and $\\sin\\phi = \\frac{1}{2}$",
      "steps": [
        {
          "stepTitle": "Step 1: Substitutions Let karein",
          "prompt": "$\\frac{\\sqrt{3}}{2}\\sin\\theta + \\frac{1}{2}\\cos\\theta$ ke liye sahi substitutions kya hongi?",
          "hint": "$a = \\frac{\\sqrt{3}}{2} = r\\cos\\phi$ aur $b = \\frac{1}{2} = r\\sin\\phi$.",
          "options": [
            "$\\frac{\\sqrt{3}}{2} = r\\sin\\phi$ and $\\frac{1}{2} = r\\cos\\phi$",
            "$\\frac{\\sqrt{3}}{2} = r\\cos\\phi$ and $\\frac{1}{2} = r\\sin\\phi$",
            "$\\sqrt{3} = r\\cos\\phi$ and $1 = r\\sin\\phi$",
            "$\\frac{3}{2} = r\\cos\\phi$ and $\\frac{1}{2} = r\\sin\\phi$"
          ],
          "correct": 1,
          "wrongFeedback": "$\\sin\\theta$ ka coefficient $\\frac{\\sqrt{3}}{2} = r\\cos\\phi$ aur $\\cos\\theta$ ka coefficient $\\frac{1}{2} = r\\sin\\phi$.",
          "solvedLine": "$\\text{Let } \\frac{\\sqrt{3}}{2} = r\\cos\\phi \\quad \\text{and} \\quad \\frac{1}{2} = r\\sin\\phi$"
        },
        {
          "stepTitle": "Step 2: Square & Add karke $r$ nikalein",
          "prompt": "$\\left(\\frac{\\sqrt{3}}{2}\\right)^2 + \\left(\\frac{1}{2}\\right)^2 = r^2$ solve karne par $r$ kya milega?",
          "hint": "$\\frac{3}{4} + \\frac{1}{4} = \\frac{4}{4} = 1$.",
          "options": [
            "$r = 2$",
            "$r = \\frac{1}{2}$",
            "$r = 1$",
            "$r = \\sqrt{2}$"
          ],
          "correct": 2,
          "wrongFeedback": "$\\frac{3}{4} + \\frac{1}{4} = 1 \\implies r^2 = 1 \\implies r = 1$.",
          "solvedLine": "$r^2 = \\frac{3}{4} + \\frac{1}{4} = 1 \\implies r = 1$"
        },
        {
          "stepTitle": "Step 3: Final Form likhein",
          "prompt": "$r = 1$ rakhne par final answer kya hoga?",
          "hint": "$1\\cdot\\sin(\\theta+\\phi) = \\sin(\\theta+\\phi)$, aur $\\cos\\phi = \\frac{\\sqrt{3}}{2}$, $\\sin\\phi = \\frac{1}{2}$.",
          "options": [
            "$\\sin(\\theta+\\phi)$ where $\\cos\\phi = \\frac{\\sqrt{3}}{2},\\ \\sin\\phi = \\frac{1}{2}$",
            "$2\\sin(\\theta+\\phi)$ where $\\cos\\phi = \\frac{\\sqrt{3}}{2},\\ \\sin\\phi = \\frac{1}{2}$",
            "$\\sin(\\theta+\\phi)$ where $\\cos\\phi = \\frac{1}{2},\\ \\sin\\phi = \\frac{\\sqrt{3}}{2}$",
            "$\\cos(\\theta+\\phi)$ where $\\cos\\phi = \\frac{\\sqrt{3}}{2},\\ \\sin\\phi = \\frac{1}{2}$"
          ],
          "correct": 0,
          "wrongFeedback": "$r = 1$ hone ki wajah se final form $\\sin(\\theta+\\phi)$ hogi jahan $\\cos\\phi = \\frac{\\sqrt{3}}{2}$ aur $\\sin\\phi = \\frac{1}{2}$.",
          "solvedLine": "$\\frac{\\sqrt{3}}{2}\\sin\\theta + \\frac{1}{2}\\cos\\theta = \\sin(\\theta+\\phi);\\ \\cos\\phi=\\frac{\\sqrt{3}}{2},\\ \\sin\\phi=\\frac{1}{2}$"
        }
      ]
    },
    {
      "id": "q5_3",
      "number": "Q.5 (iii)",
      "title": "Question 5 — Part (iii)",
      "category": "rsin",
      "difficulty": "Easy",
      "topic": "Express as $r\\sin(\\theta+\\phi)$",
      "problem": "Express $\\sin\\theta + \\cos\\theta$ in the form $r\\sin(\\theta + \\phi)$ where $\\theta, \\phi$ are in the 1st quadrant.",
      "easyTrick": "Yahan dono coefficients $1$ hain ($1\\cdot\\sin\\theta + 1\\cdot\\cos\\theta$), isliye $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$!",
      "finalAnswer": "$\\sqrt{2}\\sin(\\theta+\\phi)$, where $\\cos\\phi = \\frac{1}{\\sqrt{2}}$ and $\\sin\\phi = \\frac{1}{\\sqrt{2}}$",
      "steps": [
        {
          "stepTitle": "Step 1: Coefficients pehchanein aur $r$ nikalein",
          "prompt": "$1 = r\\cos\\phi$ aur $1 = r\\sin\\phi$ ko square & add karne par $r$ ki value kya hogi?",
          "hint": "$1^2 + 1^2 = 2 \\implies r^2 = 2$.",
          "options": [
            "$r = 2$",
            "$r = 1$",
            "$r = \\frac{1}{\\sqrt{2}}$",
            "$r = \\sqrt{2}$"
          ],
          "correct": 3,
          "wrongFeedback": "$r^2 = 1^2 + 1^2 = 2$, isliye $r = \\sqrt{2}$.",
          "solvedLine": "$\\text{Let } 1=r\\cos\\phi,\\ 1=r\\sin\\phi \\implies r^2 = 1+1 = 2 \\implies r = \\sqrt{2}$"
        },
        {
          "stepTitle": "Step 2: $\\cos\\phi$, $\\sin\\phi$ aur Final Expression likhein",
          "prompt": "$r = \\sqrt{2}$ put karne par sahi final answer kaunsa hai?",
          "hint": "$\\cos\\phi = \\frac{1}{\\sqrt{2}}$, $\\sin\\phi = \\frac{1}{\\sqrt{2}}$, aur $r\\sin(\\theta+\\phi) = \\sqrt{2}\\sin(\\theta+\\phi)$.",
          "options": [
            "$2\\sin(\\theta+\\phi)$ where $\\cos\\phi = \\frac{1}{\\sqrt{2}},\\ \\sin\\phi = \\frac{1}{\\sqrt{2}}$",
            "$\\sqrt{2}\\sin(\\theta+\\phi)$ where $\\cos\\phi = \\frac{1}{\\sqrt{2}},\\ \\sin\\phi = \\frac{1}{\\sqrt{2}}$",
            "$\\frac{1}{\\sqrt{2}}\\sin(\\theta+\\phi)$ where $\\cos\\phi = \\frac{1}{\\sqrt{2}},\\ \\sin\\phi = \\frac{1}{\\sqrt{2}}$",
            "$\\sqrt{2}\\sin(\\theta-\\phi)$ where $\\cos\\phi = \\frac{1}{\\sqrt{2}},\\ \\sin\\phi = \\frac{1}{\\sqrt{2}}$"
          ],
          "correct": 1,
          "wrongFeedback": "$r = \\sqrt{2}$ aage rahega aur $\\cos\\phi = \\sin\\phi = \\frac{1}{\\sqrt{2}}$.",
          "solvedLine": "$\\sin\\theta + \\cos\\theta = \\sqrt{2}\\sin(\\theta+\\phi);\\ \\cos\\phi=\\frac{1}{\\sqrt{2}},\\ \\sin\\phi=\\frac{1}{\\sqrt{2}}$"
        }
      ]
    },
    {
      "id": "q6",
      "number": "Q.6",
      "title": "Question 6",
      "category": "proof",
      "difficulty": "Easy",
      "topic": "Complementary Angles Proof",
      "problem": "Prove that $\\frac{\\tan\\alpha}{\\cot(90^\\circ - \\alpha)} + \\frac{\\cos(90^\\circ - \\alpha)}{\\sin\\alpha} = 2$.",
      "easyTrick": "Sirf 2 rules lagayein: $\\cot(90^\\circ - \\alpha) = \\tan\\alpha$ aur $\\cos(90^\\circ - \\alpha) = \\sin\\alpha$. Dono fractions $1 + 1 = 2$ ban jayenge!",
      "finalAnswer": "$\\text{Hence Proved: } \\frac{\\tan\\alpha}{\\cot(90^\\circ - \\alpha)} + \\frac{\\cos(90^\\circ - \\alpha)}{\\sin\\alpha} = 2$",
      "steps": [
        {
          "stepTitle": "Step 1: $(90^\\circ - \\alpha)$ Co-ratio Rules lagayein",
          "prompt": "$\\cot(90^\\circ - \\alpha)$ aur $\\cos(90^\\circ - \\alpha)$ ki values put karne par L.H.S. kya banega?",
          "hint": "$\\cot(90^\\circ - \\alpha) = \\tan\\alpha$ aur $\\cos(90^\\circ - \\alpha) = \\sin\\alpha$.",
          "options": [
            "$\\frac{\\tan\\alpha}{\\tan\\alpha} + \\frac{\\sin\\alpha}{\\sin\\alpha}$",
            "$\\frac{\\tan\\alpha}{-\\tan\\alpha} + \\frac{\\sin\\alpha}{\\sin\\alpha}$",
            "$\\frac{\\tan\\alpha}{\\cot\\alpha} + \\frac{\\cos\\alpha}{\\sin\\alpha}$",
            "$\\frac{\\tan\\alpha}{\\tan\\alpha} - \\frac{\\sin\\alpha}{\\sin\\alpha}$"
          ],
          "correct": 0,
          "wrongFeedback": "1st quadrant mein dono positive co-ratios dete hain: $\\cot(90^\\circ-\\alpha)=\\tan\\alpha$ aur $\\cos(90^\\circ-\\alpha)=\\sin\\alpha$.",
          "solvedLine": "$\\text{L.H.S.} = \\frac{\\tan\\alpha}{\\tan\\alpha} + \\frac{\\sin\\alpha}{\\sin\\alpha}$"
        },
        {
          "stepTitle": "Step 2: Cancel aur Add karein",
          "prompt": "Dono fractions cancel karke add karne se kya sabit hoga?",
          "hint": "$1 + 1 = 2 = \\text{R.H.S.}$",
          "options": [
            "$1 - 1 = 0$",
            "$1 \\times 1 = 1$",
            "$1 + 1 = 2 = \\text{R.H.S.}$",
            "$2\\tan\\alpha$"
          ],
          "correct": 2,
          "wrongFeedback": "$\\frac{\\tan\\alpha}{\\tan\\alpha} = 1$ aur $\\frac{\\sin\\alpha}{\\sin\\alpha} = 1$, to $1 + 1 = 2$.",
          "solvedLine": "$\\text{L.H.S.} = 1 + 1 = 2 = \\text{R.H.S. (Proved)}$"
        }
      ]
    },
    {
      "id": "q7_1",
      "number": "Q.7 (i)",
      "title": "Question 7 — Part (i)",
      "category": "proof",
      "difficulty": "Exam Favorite",
      "topic": "Triangle Identity ($A+B+C=180^\\circ$)",
      "problem": "If $A + B + C = 180^\\circ$, prove that $\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$.",
      "easyTrick": "Shuruat $A + B = 180^\\circ - C$ se karein, dono taraf $\\tan$ lein, $\\tan(180^\\circ - C) = -\\tan C$ lagayein aur cross-multiply kar dein!",
      "finalAnswer": "$\\text{Hence Proved: } \\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$",
      "steps": [
        {
          "stepTitle": "Step 1: $C$ ko Right Side le jayein aur $\\tan$ lein",
          "prompt": "$A + B + C = 180^\\circ$ se $A + B = 180^\\circ - C$ bana kar dono taraf $\\tan$ lene par kya milega?",
          "hint": "$\\tan(A + B) = \\tan(180^\\circ - C)$.",
          "options": [
            "$\\tan A + \\tan B = \\tan(180^\\circ - C)$",
            "$\\tan(A + B) = \\tan(180^\\circ - C)$",
            "$\\tan(A + B) = \\tan(180^\\circ + C)$",
            "$\\tan(A - B) = \\tan(180^\\circ - C)$"
          ],
          "correct": 1,
          "wrongFeedback": "Pehle $A+B = 180^\\circ - C$ banayein, phir dono poori sides par $\\tan$ lagayein: $\\tan(A+B) = \\tan(180^\\circ - C)$.",
          "solvedLine": "$A + B = 180^\\circ - C \\implies \\tan(A + B) = \\tan(180^\\circ - C)$"
        },
        {
          "stepTitle": "Step 2: Dono Sides Expand karein",
          "prompt": "L.H.S. par $\\tan(A+B)$ formula aur R.H.S. par $\\tan(180^\\circ - C)$ rule lagayein:",
          "hint": "2nd quadrant mein $\\tan(180^\\circ - C) = -\\tan C$ (minus sign zaroor aayega!).",
          "options": [
            "$\\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = +\\tan C$",
            "$\\frac{\\tan A + \\tan B}{1 + \\tan A\\tan B} = -\\tan C$",
            "$\\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = -\\tan C$",
            "$\\frac{\\tan A - \\tan B}{1 + \\tan A\\tan B} = -\\tan C$"
          ],
          "correct": 2,
          "wrongFeedback": "$\\tan(A+B) = \\frac{\\tan A+\\tan B}{1-\\tan A\\tan B}$ aur $\\tan(180^\\circ-C) = -\\tan C$.",
          "solvedLine": "$\\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = -\\tan C$"
        },
        {
          "stepTitle": "Step 3: Cross-Multiply karein",
          "prompt": "Denominator $(1 - \\tan A\\tan B)$ ko $-\\tan C$ se multiply karke brackets kholein:",
          "hint": "$-\\tan C(1 - \\tan A\\tan B) = -\\tan C + \\tan A\\tan B\\tan C$ (minus $\\times$ minus = plus!).",
          "options": [
            "$\\tan A + \\tan B = -\\tan C + \\tan A\\tan B\\tan C$",
            "$\\tan A + \\tan B = -\\tan C - \\tan A\\tan B\\tan C$",
            "$\\tan A + \\tan B = \\tan C - \\tan A\\tan B\\tan C$",
            "$\\tan A + \\tan B = 1 - \\tan A\\tan B\\tan C$"
          ],
          "correct": 0,
          "wrongFeedback": "Sign check karein: $(-\\tan C)(-\\tan A\\tan B) = +\\tan A\\tan B\\tan C$.",
          "solvedLine": "$\\tan A + \\tan B = -\\tan C + \\tan A\\tan B\\tan C$"
        },
        {
          "stepTitle": "Step 4: $-\\tan C$ ko Left Side shift karein",
          "prompt": "$-\\tan C$ ko L.H.S. par lane se final identity kya banegi?",
          "hint": "$-\\tan C$ left side aa kar $+\\tan C$ ho jayega.",
          "options": [
            "$\\tan A + \\tan B - \\tan C = \\tan A\\tan B\\tan C$",
            "$\\tan A + \\tan B + \\tan C = -\\tan A\\tan B\\tan C$",
            "$\\tan A + \\tan B + \\tan C = 1$",
            "$\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$"
          ],
          "correct": 3,
          "wrongFeedback": "$-\\tan C$ side change karke $+\\tan C$ ban jata hai.",
          "solvedLine": "$\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C\\ \\text{(Proved)}$"
        }
      ]
    },
    {
      "id": "q7_2",
      "number": "Q.7 (ii)",
      "title": "Question 7 — Part (ii)",
      "category": "proof",
      "difficulty": "Easy",
      "topic": "Half-Angle Triangle Identity",
      "problem": "If $A + B + C = 180^\\circ$, prove that $\\cos\\left(\\frac{B + C}{2}\\right) = \\sin\\left(\\frac{A}{2}\\right)$.",
      "easyTrick": "Sirf 3 lines ka proof hai: $B+C = 180^\\circ - A$ likhein, $2$ se divide karein, aur dono taraf $\\cos$ le lein!",
      "finalAnswer": "$\\text{Hence Proved: } \\cos\\left(\\frac{B + C}{2}\\right) = \\sin\\left(\\frac{A}{2}\\right)$",
      "steps": [
        {
          "stepTitle": "Step 1: $B+C$ alag karein aur $2$ se Divide karein",
          "prompt": "$B + C = 180^\\circ - A$ ko dono taraf $2$ se divide karne par kya milega?",
          "hint": "$\\frac{180^\\circ - A}{2} = \\frac{180^\\circ}{2} - \\frac{A}{2} = 90^\\circ - \\frac{A}{2}$.",
          "options": [
            "$\\frac{B+C}{2} = 90^\\circ - \\frac{A}{2}$",
            "$\\frac{B+C}{2} = 180^\\circ - \\frac{A}{2}$",
            "$\\frac{B+C}{2} = 90^\\circ + \\frac{A}{2}$",
            "$\\frac{B+C}{2} = 90^\\circ - A$"
          ],
          "correct": 0,
          "wrongFeedback": "Dono terms ($180^\\circ$ aur $A$) $2$ se divide hongi: $\\frac{B+C}{2} = 90^\\circ - \\frac{A}{2}$.",
          "solvedLine": "$B + C = 180^\\circ - A \\implies \\frac{B+C}{2} = 90^\\circ - \\frac{A}{2}$"
        },
        {
          "stepTitle": "Step 2: Dono taraf $\\cos$ lein aur $(90^\\circ - \\theta)$ Rule lagayein",
          "prompt": "$\\cos\\left(\\frac{B+C}{2}\\right) = \\cos\\left(90^\\circ - \\frac{A}{2}\\right)$ mein right side kis ke barabar hogi?",
          "hint": "Complementary rule: $\\cos(90^\\circ - \\theta) = \\sin\\theta$.",
          "options": [
            "$-\\sin\\left(\\frac{A}{2}\\right)$",
            "$\\sin\\left(\\frac{A}{2}\\right)$",
            "$\\cos\\left(\\frac{A}{2}\\right)$",
            "$\\sin A$"
          ],
          "correct": 1,
          "wrongFeedback": "$\\cos(90^\\circ - \\frac{A}{2}) = +\\sin(\\frac{A}{2})$ (1st quadrant mein positive).",
          "solvedLine": "$\\cos\\left(\\frac{B+C}{2}\\right) = \\cos\\left(90^\\circ - \\frac{A}{2}\\right) = \\sin\\left(\\frac{A}{2}\\right)\\ \\text{(Proved)}$"
        }
      ]
    },
    {
      "id": "q7_3",
      "number": "Q.7 (iii)",
      "title": "Question 7 — Part (iii)",
      "category": "proof",
      "difficulty": "Exam Favorite",
      "topic": "Half-Angle Triangle Identity (tan)",
      "problem": "If $A + B + C = 180^\\circ$, prove that $\\tan\\frac{A}{2}\\tan\\frac{B}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} + \\tan\\frac{C}{2}\\tan\\frac{A}{2} = 1$.",
      "easyTrick": "Pehle $\\frac{A}{2} + \\frac{B}{2} = 90^\\circ - \\frac{C}{2}$ banayein, dono taraf $\\tan$ lein, right side $\\cot\\frac{C}{2} = \\frac{1}{\\tan(C/2)}$ likhein aur cross-multiply kar dein!",
      "finalAnswer": "$\\text{Hence Proved: } \\tan\\frac{A}{2}\\tan\\frac{B}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} + \\tan\\frac{C}{2}\\tan\\frac{A}{2} = 1$",
      "steps": [
        {
          "stepTitle": "Step 1: $2$ se Divide karein aur $\\tan$ lein",
          "prompt": "$A+B = 180^\\circ - C$ ko $2$ se divide karke dono taraf $\\tan$ lene par kya equation banegi?",
          "hint": "$\\frac{A}{2} + \\frac{B}{2} = 90^\\circ - \\frac{C}{2}$.",
          "options": [
            "$\\tan\\left(\\frac{A}{2} + \\frac{B}{2}\\right) = \\tan\\left(180^\\circ - \\frac{C}{2}\\right)$",
            "$\\tan\\left(\\frac{A}{2} + \\frac{B}{2}\\right) = \\tan\\left(90^\\circ + \\frac{C}{2}\\right)$",
            "$\\tan\\left(\\frac{A}{2} + \\frac{B}{2}\\right) = \\tan\\left(90^\\circ - \\frac{C}{2}\\right)$",
            "$\\tan\\frac{A}{2} + \\tan\\frac{B}{2} = \\tan\\left(90^\\circ - \\frac{C}{2}\\right)$"
          ],
          "correct": 2,
          "wrongFeedback": "$\\frac{180^\\circ - C}{2} = 90^\\circ - \\frac{C}{2}$, aur $\\tan$ poori side par lagta hai.",
          "solvedLine": "$\\frac{A}{2} + \\frac{B}{2} = 90^\\circ - \\frac{C}{2} \\implies \\tan\\left(\\frac{A}{2} + \\frac{B}{2}\\right) = \\tan\\left(90^\\circ - \\frac{C}{2}\\right)$"
        },
        {
          "stepTitle": "Step 2: L.H.S. Expand aur R.H.S. ko $\\frac{1}{\\tan(C/2)}$ mein badlein",
          "prompt": "$\\tan\\left(90^\\circ - \\frac{C}{2}\\right) = \\cot\\frac{C}{2} = \\frac{1}{\\tan(C/2)}$ rakhne par kya equation banegi?",
          "hint": "L.H.S. par $\\tan(\\alpha+\\beta)$ formula aur R.H.S. par $\\frac{1}{\\tan(C/2)}$.",
          "options": [
            "$\\frac{\\tan\\frac{A}{2} + \\tan\\frac{B}{2}}{1 - \\tan\\frac{A}{2}\\tan\\frac{B}{2}} = \\frac{1}{\\tan\\frac{C}{2}}$",
            "$\\frac{\\tan\\frac{A}{2} + \\tan\\frac{B}{2}}{1 + \\tan\\frac{A}{2}\\tan\\frac{B}{2}} = \\frac{1}{\\tan\\frac{C}{2}}$",
            "$\\frac{\\tan\\frac{A}{2} + \\tan\\frac{B}{2}}{1 - \\tan\\frac{A}{2}\\tan\\frac{B}{2}} = -\\tan\\frac{C}{2}$",
            "$\\frac{\\tan\\frac{A}{2} - \\tan\\frac{B}{2}}{1 + \\tan\\frac{A}{2}\\tan\\frac{B}{2}} = \\frac{1}{\\tan\\frac{C}{2}}$"
          ],
          "correct": 0,
          "wrongFeedback": "$\\tan(90^\\circ-\\frac{C}{2}) = \\cot\\frac{C}{2} = \\frac{1}{\\tan\\frac{C}{2}}$ aur L.H.S. mein denominator $1-\\tan\\frac{A}{2}\\tan\\frac{B}{2}$.",
          "solvedLine": "$\\frac{\\tan\\frac{A}{2} + \\tan\\frac{B}{2}}{1 - \\tan\\frac{A}{2}\\tan\\frac{B}{2}} = \\frac{1}{\\tan\\frac{C}{2}}$"
        },
        {
          "stepTitle": "Step 3: Cross-Multiply karein",
          "prompt": "Cross-multiply karke brackets kholne par kya hasil hoga?",
          "hint": "$\\tan\\frac{C}{2}\\left(\\tan\\frac{A}{2} + \\tan\\frac{B}{2}\\right) = 1 - \\tan\\frac{A}{2}\\tan\\frac{B}{2}$.",
          "options": [
            "$\\tan\\frac{C}{2}\\tan\\frac{A}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} = 1 + \\tan\\frac{A}{2}\\tan\\frac{B}{2}$",
            "$\\tan\\frac{C}{2}\\tan\\frac{A}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} = 1 - \\tan\\frac{A}{2}\\tan\\frac{B}{2}$",
            "$\\tan\\frac{A}{2} + \\tan\\frac{B}{2} = \\tan\\frac{C}{2} - \\tan\\frac{A}{2}\\tan\\frac{B}{2}$",
            "$\\tan\\frac{A}{2}\\tan\\frac{B}{2}\\tan\\frac{C}{2} = 1$"
          ],
          "correct": 1,
          "wrongFeedback": "Right side par $1 \\times (1 - \\tan\\frac{A}{2}\\tan\\frac{B}{2})$ rahega aur left side par $\\tan\\frac{C}{2}$ dono se multiply hoga.",
          "solvedLine": "$\\tan\\frac{C}{2}\\tan\\frac{A}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} = 1 - \\tan\\frac{A}{2}\\tan\\frac{B}{2}$"
        },
        {
          "stepTitle": "Step 4: $-\\tan\\frac{A}{2}\\tan\\frac{B}{2}$ ko Left Side layein",
          "prompt": "$-\\tan\\frac{A}{2}\\tan\\frac{B}{2}$ ko L.H.S. par shift karke tarteeb dene se kya sabit hoga?",
          "hint": "Minus wala term left side par aa kar plus ho jayega aur right side par sirf $1$ bachega!",
          "options": [
            "$\\tan\\frac{A}{2}\\tan\\frac{B}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} + \\tan\\frac{C}{2}\\tan\\frac{A}{2} = 0$",
            "$\\tan\\frac{A}{2} + \\tan\\frac{B}{2} + \\tan\\frac{C}{2} = 1$",
            "$\\tan\\frac{A}{2}\\tan\\frac{B}{2} - \\tan\\frac{B}{2}\\tan\\frac{C}{2} + \\tan\\frac{C}{2}\\tan\\frac{A}{2} = 1$",
            "$\\tan\\frac{A}{2}\\tan\\frac{B}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} + \\tan\\frac{C}{2}\\tan\\frac{A}{2} = 1$"
          ],
          "correct": 3,
          "wrongFeedback": "Left side par teeno product terms jama ho jayenge aur right side par $1$ bachega.",
          "solvedLine": "$\\tan\\frac{A}{2}\\tan\\frac{B}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} + \\tan\\frac{C}{2}\\tan\\frac{A}{2} = 1\\ \\text{(Proved)}$"
        }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.EX_10_2 = EX_10_2;
}
