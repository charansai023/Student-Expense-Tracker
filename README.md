<img width="930" height="430" alt="Screenshot 2026-05-10 102119" src="https://github.com/user-attachments/assets/037c9c9f-cdbf-46bb-912c-289ca4ced22b" />

Student Expense Tracker

A full-stack expense tracking web application built for students to manage daily expenses like food, coffee, travel, and more.

Users can:

1.Add daily expenses
2.View all expenses
3.Delete expenses

Track spending in a simple and clean interface
🚀 Tech Stack
Frontend
React
Axios
HTML/CSS
Backend
Node.js
Express.js
Database
MongoDB
Mongoose
📌 Features
1.Add new expenses
2.View all expense records
3.Delete expenses
4.REST API integration
5.MongoDB database storage
Responsive and simple UI

📂 Project Structure
<img width="826" height="428" alt="image" src="https://github.com/user-attachments/assets/b8fded2c-3cd3-4af7-90bb-392ac598df4a" />


⚙️ Installation & Setup
1️⃣ Clone Repository
git clone <your-repository-url>
cd student-expense-tracker
2️⃣ Backend Setup
cd backend
npm install
Create .env file
MONGO_URI=your_mongodb_connection_string
Start Backend Server
npm run dev

Server runs on:

http://localhost:5000
3️⃣ Frontend Setup

Open another terminal:

cd frontend
npm install
npm start

Frontend runs on:

http://localhost:3000

🔗 API Endpoints
Add Expense
POST /expenses
Get All Expenses
GET /expenses
Delete Expense
DELETE /expenses/:id

🗃️ Expense Schema
{
  amount: Number,
  category: String,
  date: Date,
  note: String
}

📸 Future Improvements
Monthly expense reports
Charts and analytics
Edit expense feature
Responsive modern UI

👨‍💻 Author
Developed by Charan Sai Challa

📄 License
This project is open-source and available under the MIT License.
