INCIDENT MANAGEMENT SYSTEM — LAB REPORT
Student Name: Komal 
Course: Systems Design
Assignment: Lab 3
Project Title: Incident Management Web Application
Submission Type: Technical Report with Flowcharts
________________________________________
1. Introduction
The purpose of this project is to design and implement a web-based Incident Management System that allows users to create, view, update, and manage incident records. The system demonstrates full-stack development using a frontend framework, backend API, and structured data flow. The goal of this lab was to understand client-server architecture, REST APIs, routing, and data handling.
________________________________________
2. System Overview
The system allows users to:
• View all incidents
• Create new incidents
• Mark incidents as resolved
• Upload incidents using CSV file
• View incident details individually
The application follows a modern web architecture pattern where frontend and backend are separated but communicate using HTTP requests.
________________________________________
3. Technologies Used
Component	Technology
Frontend	Next.js (React Framework)
Backend	Node.js + Express
Communication	REST API
Language	TypeScript + JavaScript
Testing	Postman
Version Control	Git + GitHub
________________________________________
4. System Architecture
The system follows a 3-layer architecture:
User → Frontend (Next.js UI)
     → Backend (Express API)
     → Data Storage (Memory)
Explanation
•	User interacts with browser interface.
•	Frontend sends API requests.
•	Backend processes logic.
•	Backend returns JSON response.
•	Frontend updates UI.
This structure ensures modular design and scalability.
________________________________________
5. Functional Modules
5.1 View Incidents
Displays all stored incidents in card format showing:
•	Title
•	Description
•	Status
________________________________________
5.2 Create Incident
Users can enter incident details via form.
The data is sent to backend and stored.
________________________________________
5.3 Resolve Incident
User clicks Mark as Resolved button → system updates status using PATCH API.
________________________________________
5.4 Upload CSV
User uploads a CSV file containing incident data.
Backend parses file and stores incidents automatically.
________________________________________
5.5 View Single Incident
Each incident has a unique route:
/incident/:id
The system fetches that specific incident and displays details.
________________________________________
6. API Endpoints
Method	Endpoint	Description
GET	/incidents	Fetch all incidents
GET	/incidents/:id	Fetch single incident
POST	/incidents	Create incident
PATCH	/incidents/:id	Update status
POST	/upload	Upload CSV
________________________________________
7. Flowcharts
________________________________________
Flowchart — View Incidents
User opens homepage
        ↓
Frontend sends GET request
        ↓
Backend receives request
        ↓
Backend returns incident list
        ↓
Frontend displays cards
________________________________________
Flowchart — Create Incident
User fills form
        ↓
Clicks submit
        ↓
POST request sent
        ↓
Server saves incident
        ↓
Success response returned
        ↓
UI updates list
________________________________________
Flowchart — Resolve Incident
User clicks resolve button
        ↓
PATCH request sent
        ↓
Server updates status
        ↓
Server returns updated data
        ↓
UI refreshes incident
________________________________________
Flowchart — Upload CSV
User selects CSV file
        ↓
Frontend sends file
        ↓
Backend parses file
        ↓
Incidents stored
        ↓
Success message shown
________________________________________
8. Testing Strategy
The API endpoints were tested using Postman to verify:
•	Correct responses
•	Status updates
•	File upload functionality
•	Data retrieval
Each endpoint returned valid JSON responses confirming proper server logic.
________________________________________
9. Challenges Faced
During development, several challenges occurred:
• Routing errors in dynamic pages
• API connection issues
• Git repository conflicts
• Handling file uploads
Each issue was solved through debugging, testing requests, and validating API responses.
________________________________________
10. Learning Outcomes
This project helped in understanding:
•	Full-stack application structure
•	API communication
•	Client-server interaction
•	Routing in modern frameworks
•	Version control workflow
________________________________________
11. Conclusion
The Incident Management System successfully demonstrates a complete working full-stack application. It allows users to create, manage, and resolve incidents through a clean user interface connected to a backend API. The project proves understanding of system design concepts, modular architecture, and real-world development workflow.
________________________________________
12. GitHub Repository
Project Code Link:
https://github.com/komalhumber/incident-app
________________________________________

