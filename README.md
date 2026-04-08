# 🦷 SmileSense: AI-Powered Smile Analysis

Welcome to **SmileSense**! This tool helps doctors and patients see how a smile looks by using AI to measure things like symmetry and midline.

If you have **zero knowledge** of coding, don't worry! This guide will help you get everything running in a few simple steps.

---

## 🌎 The Big Picture (How it Works)

To make SmileSense work, we need **three different parts** running at the same time. Think of it like this:

1.  🧠 **AI Service (The Brain):** This part "looks" at the photos you upload and understands where the lips and teeth are.
2.  🗄️ **Backend (The Storage):** This part remembers your patients and saves all the analysis data.
3.  💻 **Frontend (The TV Screen):** This is the website you actually see and click on in your browser.

**You must keep all three "turned on" for the website to work!**

---

## 🛠️ Phase 0: Getting Ready (One-Time Setup)

Before we start, make sure you have these three tools installed on your computer. If you don't have them, click the links to download and install them:

1.  **[Node.js](https://nodejs.org/)**: This helps run the "Storage" and the "Screen".
2.  **[Python](https://www.python.org/downloads/)**: This helps the "Brain" think. (When installing, make sure to check the box that says **"Add Python to PATH"**!)
3.  **[PostgreSQL](https://www.postgresql.org/download/)**: This is where the data is actually stored.

---

## 🚦 Phase 1: Running the Code (Step-by-Step)

To run the whole system, you need to open **three separate Terminal windows** (or Command Prompts).

### 🖥️ Window 1: The Brain (AI Service)
1.  Open a new terminal.
2.  Type: `cd ai-service` (This tells the computer to look inside the "Brain" folder).
3.  Type: `python -m venv venv`
    *   **Why?** This creates a private "container" for the Brain so it doesn't get confused by other apps.
4.  Type: `.\venv\Scripts\activate`
    *   **Why?** This "turns on" the private container.
5.  Type: `pip install -r requirements.txt`
    *   **Why?** This downloads all the "knowledge" (libraries) the Brain needs to work.
6.  Type: `python app.py`
    *   **Why?** This starts the AI Brain server.

### 🖥️ Window 2: The Storage (Backend)
1.  Open a **second** new terminal window.
2.  Type: `cd backend`
3.  Type: `npm install`
    *   **Why?** This downloads all the building blocks for the storage server.
4.  **Important:** Make sure you have a file named `.env` in this folder with your database details (like your PostgreSQL password).
5.  Type: `npx prisma generate`
    *   **Why?** This prepares the database to talk to the code.
6.  Type: `npm run dev`
    *   **Why?** This starts the storage server.

### 🖥️ Window 3: The TV Screen (Frontend)
1.  Open a **third** new terminal window.
2.  Type: `cd frontend`
3.  Type: `npm install`
    *   **Why?** This downloads the tools needed to build the website you see.
4.  Type: `npm run dev`
    *   **Why?** This starts the actual website you'll visit.

---

## 🚀 Phase 2: Opening the Website in Chrome

Once you see all three windows running without errors:

1.  Open **Google Chrome**.
2.  In the address bar at the top, type: `http://localhost:5173`
3.  Press **Enter**.

**🎉 Congratulations! Your SmileSense website should now be open and ready to use!**

---

## ❓ Common "Oops!" Questions

*   **"It says 'Command not found'!"**
    *   Make sure you installed Node.js and Python (from Phase 0) and restarted your terminal.
*   **"The database isn't working!"**
    *   Check your `.env` file in the `backend` folder and make sure your PostgreSQL username and password are correct.
*   **"How do I stop everything?"**
    *   Go to each terminal window and press `Ctrl + C` on your keyboard.

---

*Made with ❤️ for the SmileSense Team.*
