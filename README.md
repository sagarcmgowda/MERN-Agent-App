# 📂 MERN Agent App: Task Distribution System

This application is a Full-Stack MERN (MongoDB, Express, React, Node.js) solution designed for a Manager (Admin) to efficiently upload CSV lists of tasks and distribute them automatically and fairly among designated Agent users using a round-robin algorithm.

## 🚀 Key Features

* **Role-Based Authentication:** Manager (Admin) and Agent user roles.
* **CSV Upload & Parsing:** Handles CSV file uploads using Multer and streams for processing.
* **Round-Robin Distribution:** Tasks are automatically assigned equally among all active Agents.
* **Robust Error Handling:** Includes database validation, data cleaning (`.trim()`), and clear server/client error messages.
* **Admin Dashboard:** For managing agents and uploading lists.
* **Agent Dashboard:** Agents see only the tasks assigned to them.

---

## 🛠️ Project Structure

The project follows a standard MERN stack organization:
## 💻 Setup and Installation

Follow these steps to get the application running locally.

### 1. Prerequisites

You must have the following installed on your system:

* **Node.js** (v18 or higher recommended)
* **MongoDB** (running locally or a connection string from MongoDB Atlas)

### 2. Backend Setup (Server)

1.  **Navigate to the server directory:**
    ```bash
    cd mern-agent-app/server
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Configure Environment Variables:**
    Create a file named **`.env`** in the `server/` directory and add your configuration (example provided):

    ```dotenv
    # MongoDB connection URL
    MONGO_URI=mongodb://127.0.0.1:27017/mern_agent_app

    # Express server port
    PORT=5000

    # JWT Secret for authentication
    JWT_SECRET=your_strong_secret_key
    ```
4.  **Create the `uploads` folder:**
    Manually create an empty folder named **`uploads`** inside the `server/` directory.

### 3. Frontend Setup (Client)

1.  **Navigate to the client directory:**
    ```bash
    cd ../client
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```

---

## ▶️ Execution Workflow

### Step 1: Configure and Create the Initial Admin Account

You must set the Manager (Admin) credentials directly within the setup script before running it for the first time.

1.  **Open the file** `server/createAdmin.js`.
2.  **CHANGE THE CREDENTIALS** (email and password) within the script to your secure Manager Email and Password.
3.  **Save the file.**
4.  **Stop the running server** if active (`Ctrl + C`).
5.  **Run the script** to insert the configured Admin user into the database:
    ```bash
    cd mern-agent-app/server
    node createAdmin.js
    ```
6.  Note the **Email and Password** you just set—these are your Admin login details.

### Step 2: Start the Application

1.  **Start the Backend (Server):**
    ```bash
    cd mern-agent-app/server
    npm start
    ```
    *(Wait for "MongoDB connected")*
2.  **Start the Frontend (Client):**
    ```bash
    cd mern-agent-app/client
    npm start
    ```
    *(Application will open at http://localhost:3000)*

### Step 3: Login and Setup

1.  **Log in as Admin:** Use the **custom Email and Password** you set in `createAdmin.js` to log into the application.
2.  **Manage Agents:** Navigate to the Agent Management section to create multiple Agent users (`role: "agent"`) (e.g., rohan, prajwal, muruli, sagar). **You must have agents for task distribution to work.**

### Step 4: Upload and Distribute Tasks

1.  Go to the **"Upload Lists"** section.
2.  Ensure your CSV file (`task.csv`) uses these exact headers and values:
    * **Headers:** `ClientName,ContactNumber,Priority,Status,Notes`
    * **Priority Values:** Must be exactly `Low`, `Medium`, or `High`.
    * **Status Values:** Must be exactly `New`, `Pending`, `Completed`, or `Closed`.
3.  Click **"Choose File"** and select your CSV.
4.  Click **"Upload & Distribute"**.

A successful distribution will display the message: **"File uploaded and lists distributed successfully!"**

