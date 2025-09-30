# Online Quiz Application

**Live Demo:** [Quiz Web App](https://quiz-web-app-blond.vercel.app/)


An interactive **quiz web application** built with **React.js, Tailwind CSS, Express.js, and SQLite**.  
This project demonstrates a complete quiz-taking flow — start a quiz, answer questions, navigate, auto-submit with a timer, and view detailed results.  


##  Screenshots  

**Start Page** – Welcome screen to begin quiz

<img width="1914" height="917" alt="Welcome Screen" src="https://github.com/user-attachments/assets/08c3c1fd-753f-4094-a9f9-265bdb66e139" />



**Quiz Page** – One question at a time with multiple-choice options

<img width="1907" height="877" alt="Questions Screen" src="https://github.com/user-attachments/assets/f908d238-beba-4ec7-9d19-95306ca36fe4" />


**Result Page** – Score summary, correct/incorrect answers

<img width="1893" height="879" alt="Result screen" src="https://github.com/user-attachments/assets/ab6a5988-45d2-41cf-ad43-0ee740a11f97" />


## Project Goal  

To build a **full-stack quiz application** that allows users to:  

- Start and attempt quizzes with multiple-choice questions  
- Navigate between questions smoothly  
- Submit answers and view their score  
- See detailed results with correct and incorrect answers  
- Experience a timer-based quiz that auto-submits on timeout  

##  Features  

###  Backend (Node.js + Express + SQLite)  
- `/api/questions` → Returns quiz questions (without correct answers)  
- `/api/submit` → Accepts user answers, calculates score, returns summary  
- SQLite database for questions, options, and correct answers  
- Modular folder structure with routes, controllers, and services  

###  Frontend (React + Tailwind CSS)  
- **Start Page** → Begin the quiz  
- **Quiz Page** → One question at a time  
- **Navigation** → Next/Previous buttons  
- **Submit Button** → Available on last question  
- **Result Page** → Shows score, attempted questions, pass/fail, correct/incorrect answers  
- Fully **responsive** for mobile, tablet, and desktop  

##  Bonus Features  

- **Timer (120 sec)** → Auto-submit on timeout  
- **Detailed Results** → Shows right/wrong answers  
- **Restart Quiz** → Option to retake quiz  
- **Local State Management** → Using React hooks (`useState`, `useEffect`)  
- **Clean Modular Code** → Separate frontend & backend folders  


##  Tech Stack  

- **Frontend:** React.js, Tailwind CSS  
- **Backend:** Node.js, Express.js  
- **Database:** SQLite  
- **Language:** JavaScript (ES Modules)  
- **Tools:** Vite, npm, Postman, Jest  

## Folder Structure

```
online-quiz-app/
│
├── quiz-backend/              # Backend (Node + Express + SQLite)
│   ├── index.js               # Server entry point
│   ├── database.sqlite        # SQLite database
│   ├── routes/                # API routes
│   ├── controllers/           # Request handling logic
│   ├── services/              # Business logic
│   ├── tests/                 # Backend test cases
│   ├── package.json           # Dependencies
│
├── quiz-frontend/             # Frontend (React + Tailwind)
│   ├── public/                # Static assets
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # QuizStart, Quiz, Result
│   │   ├── App.js             # Root component
│   │   ├── index.js           # React entry point
│   ├── package.json           # Dependencies
│
└── README.md                  # Project documentation
```


## Installation & Setup  

### 1️ Clone Repository

bash 
git clone https://github.com/Ruchika-6004/online-quiz-app.git
cd online-quiz-app

### 2️ Setup Backend

bash
cd quiz-backend
npm install
node index.js

 Runs on: `http://localhost:5000`

### 3️ Setup Frontend

bash
cd quiz-frontend
npm install
npm start
 Runs on: `http://localhost:3000`

### 4️ Run Backend Tests
bash
cd quiz-backend
npm test

##  Conclusion

A clean, responsive, and functional **quiz application** demonstrating:

* **Frontend state management** with React
* **API integration** with backend services
* **Database usage** with SQLite
* **Bonus features** like timer, restart, and detailed results


## ⭐ Found this project useful?

If you found this project useful, don’t forget to **star the repo**!
 
**Check out my other projects:** [GitHub](https://github.com/Ruchika-6004)
 
**Connect with me:** [LinkedIn](https://www.linkedin.com/in/ruchika-81113332a/)
 
**Try the Live Demo:**  [Quiz Web App](https://quiz-web-app-blond.vercel.app/)
 
Thank you for visiting!
Happy coding! 💻
