Project Title: LeetCode Progress Dashboard
Project Overview
A full-stack web application designed to track and visualize real-time competitive programming progress. The system addresses browser-level security restrictions by implementing a backend proxy to interface with the LeetCode GraphQL API.

Technical Specifications

Frontend: HTML5, CSS3 (Modern SaaS UI), JavaScript (ES6+), Chart.js

Backend: Node.js, Express.js, Axios.

API: GraphQL (LeetCode API)

Key Challenges & Solutions

CORS Policy Resolution: Identified and resolved Cross-Origin Resource Sharing (CORS) errors by building a Node.js intermediary server. This architecture shifted the API request from the client-side to the server-side, ensuring successful data retrieval.

Data Transformation: Developed logic to parse complex GraphQL JSON responses into structured data for visualization.

Dynamic UI Rendering: Integrated Chart.js to provide users with a visual breakdown of problem difficulty ratios (Easy/Medium/Hard).

Resume Integration
LeetPulse API Dashboard | Node.js, JavaScript, Express

Architected a Node.js and Express backend proxy to securely interface with the LeetCode GraphQL API, bypassing CORS restrictions to manage real-time data fetching.

Developed a responsive frontend dashboard using JavaScript and Chart.js to visualize problem-solving metrics and automated recent submission tracking.

Setup and Deployment Instructions
1. Dependency Installation
Navigate to the project directory in the command prompt and execute:
npm init -y
npm install express axios cors

2. Server Execution
Start the backend service by running:
node server.js
The terminal must remain open to maintain the API bridge.

3. Frontend Access
Launch index.html via a browser. Input a valid username to trigger the asynchronous data retrieval and visualization sequence.