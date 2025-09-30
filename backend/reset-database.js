import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./db.sqlite", (err) => {
  if (err) console.error("Error connecting to database:", err.message);
  else console.log("Connected to SQLite database.");
});

db.serialize(() => {
  db.run("DROP TABLE IF EXISTS questions");
  db.run(`
    CREATE TABLE questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT,
      options TEXT,
      correct_answer TEXT
    )
  `);

  const stmt = db.prepare(
    "INSERT INTO questions (question, options, correct_answer) VALUES (?, ?, ?)"
  );

  stmt.run(
    "What is the capital of France?",
    JSON.stringify(["Berlin", "Madrid", "Paris", "Rome"]),
    "Paris"
  );
  stmt.run(
    "Which language runs in a web browser?",
    JSON.stringify(["Python", "Java", "C++", "JavaScript"]),
    "JavaScript"
  );
  stmt.run(
    "Who is the founder of Microsoft?",
    JSON.stringify([
      "Steve Jobs",
      "Bill Gates",
      "Elon Musk",
      "Mark Zuckerberg",
    ]),
    "Bill Gates"
  );
  stmt.run(
    "What does CSS stand for?",
    JSON.stringify([
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets",
    ]),
    "Cascading Style Sheets"
  );
  stmt.run(
    "Which planet is known as the Red Planet?",
    JSON.stringify(["Earth", "Mars", "Jupiter", "Saturn"]),
    "Mars"
  );
  stmt.run("What is 5 + 7?", JSON.stringify(["10", "11", "12", "13"]), "12");
  stmt.run(
    "Which company developed the iPhone?",
    JSON.stringify(["Microsoft", "Apple", "Google", "Samsung"]),
    "Apple"
  );
  stmt.run(
    "Which gas do plants absorb from the atmosphere?",
    JSON.stringify(["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"]),
    "Carbon Dioxide"
  );
  stmt.run(
    "What year did World War II end?",
    JSON.stringify(["1945", "1939", "1918", "1965"]),
    "1945"
  );
  stmt.run(
    "Who wrote 'Hamlet'?",
    JSON.stringify([
      "Charles Dickens",
      "William Shakespeare",
      "Jane Austen",
      "Mark Twain",
    ]),
    "William Shakespeare"
  );

  stmt.finalize();
});

export default db;
