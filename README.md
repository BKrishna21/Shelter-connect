# 🏠 Shelter.Connect
### Smart Shelter Discovery and Emergency Accommodation Management Platform

Shelter.Connect is a full-stack web platform designed to bridge the gap between individuals seeking temporary shelter and organizations providing accommodation during emergencies, disasters, or humanitarian crises.

The platform enables organizations to publish shelter listings with real-time availability, location, and capacity, while allowing seekers to discover nearby shelters, send connection requests, and track request status through an intuitive interface.

The current MVP focuses on role-based shelter management, interactive map visualization, secure authentication, and request-based communication using a MERN architecture.

---

# 📌 Overview

During natural disasters and emergency situations, locating safe and available shelters quickly can be challenging. Existing solutions often lack centralized management, real-time availability, and efficient communication between providers and individuals in need.

Shelter.Connect provides an intelligent platform capable of:

- Secure authentication for seekers and organizations
- Shelter listing and management
- Interactive map-based shelter discovery
- Real-time shelter availability
- Connection request management
- Role-based dashboards
- Geographic location visualization

The platform combines location-based services with modern web technologies to simplify emergency shelter management.

---

# ❗ Problem Statement

Emergency shelter management is often decentralized and relies on manual coordination, making it difficult for affected individuals to find safe accommodation quickly.

This often leads to:

- Difficulty locating nearby shelters
- Lack of real-time shelter availability
- Inefficient communication between seekers and providers
- Manual request handling
- Poor resource utilization during emergencies

Shelter.Connect addresses these challenges by providing a centralized platform for shelter discovery and management.

---

# ✨ Features

## Seeker Features

- User Registration & Login
- Secure JWT Authentication
- Browse Available Shelters
- Interactive Map View
- Shelter Search
- Send Connection Requests
- Track Request Status

---

## Organization Features

- Organization Registration
- Shelter Management Dashboard
- Create Shelter Listings
- Update Shelter Details
- Delete Shelter Listings
- Manage Shelter Availability
- View Incoming Requests
- Accept or Reject Connection Requests

---

## Shelter Management

- Shelter Capacity Management
- Shelter Rules
- Address Geocoding
- Real-time Availability
- Geographic Coordinates
- Location Visualization

---

# 🛠 Technology Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Leaflet
- Leaflet

---

## Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Bcrypt.js
- Cookie Parser
- CORS

---

## Mapping & Geolocation

- OpenStreetMap
- Leaflet
- React Leaflet
- Nominatim Geocoding API

---

# 🏗 System Architecture

```
                  Seeker / Organization
                           │
                           ▼
                 React Frontend (Vite)
                           │
          ┌────────────────┼─────────────────┐
          │                │                 │
          ▼                ▼                 ▼
  Authentication     Shelter APIs     Map Services
          │                │                 │
          └────────────────┼─────────────────┘
                           ▼
                   Express REST API
                           │
                           ▼
                      MongoDB Atlas
```

---

# 🔄 Project Workflow

## Organization Workflow

1. Organization registers and logs in.
2. Creates a shelter listing.
3. Enters shelter details.
4. Address is geocoded into coordinates.
5. Shelter is published.
6. Incoming connection requests are received.
7. Organization accepts or rejects requests.

---

## Seeker Workflow

1. User registers and logs in.
2. Views available shelters.
3. Explores shelters on an interactive map.
4. Reviews shelter details.
5. Sends a connection request.
6. Tracks request status.
7. Receives acceptance or rejection.

---

# 🌍 Mapping & Geolocation

Shelter.Connect integrates OpenStreetMap and Leaflet to visualize shelter locations.

## Location Features

- Interactive map visualization
- Automatic address geocoding
- Latitude & longitude generation
- Shelter markers
- Geographic shelter discovery

---

# 📂 Project Structure

```
Shelter.Connect
│
├── ShelterConnect/
│   ├── React + Vite
│   ├── Components
│   ├── Pages
│   └── Dashboard
│
├── backend/
│   ├── Controllers
│   ├── Models
│   ├── Routes
│   ├── Middleware
│   └── Database
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/your-username/Shelter.Connect.git

cd Shelter.Connect
```

---

## Backend

```bash
cd backend

npm install
```

---

## Frontend

```bash
cd ShelterConnect

npm install
```

---

# 🔐 Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET=YOUR_SECRET_KEY

CLIENT_ORIGIN=http://localhost:5173
```

---

# ▶ Running the Project

## Backend

```bash
cd backend

npm run dev
```

Runs on

```
http://localhost:5000
```

---

## Frontend

```bash
cd ShelterConnect

npm run dev
```

Runs on

```
http://localhost:5173
```

---

# 📡 API Endpoints

## Authentication

```
POST /api/auth/register

POST /api/auth/login

GET /api/auth/me
```

---

## Shelter Management

```
POST   /api/shelters

GET    /api/shelters/my

PUT    /api/shelters/:id

DELETE /api/shelters/:id
```

---

## Shelter Discovery

```
GET /api/seeker/listings
```

---

## Connection Requests

```
POST /api/seeker/connect

GET /api/seeker/request-status/:shelterId

GET /api/shelters/requests/incoming

POST /api/shelters/requests/:requestId/accept

POST /api/shelters/requests/:requestId/reject
```

---

## Organizations

```
GET /api/organisations
```

---

# 💾 Database Schema

## User

```javascript
{
    name,
    email,
    password,
    role,
    organisationName,
    location,
    contact,
    lat,
    lng
}
```

---

## Shelter

```javascript
{
    provider,
    title,
    description,

    location:{
        address,
        lat,
        lng
    },

    capacity,
    rules,
    availability,
    createdAt
}
```

---

## Connection Request

```javascript
{
    seeker,
    shelter,
    message,
    status,
    respondedAt
}
```

---

# 🚀 Future Scope

The current MVP demonstrates role-based shelter management and location-based shelter discovery.

Future versions aim to include:

- Real-time GPS Navigation
- Emergency SOS Alerts
- Live Chat Between Seekers & Organizations
- Push Notifications
- AI-Based Shelter Recommendation
- Resource Inventory Tracking
- Government Disaster Relief Integration
- Mobile Application
- Cloud Deployment

---

# 👨‍💻 Author

**Bal Krishna**

Information Science Engineering Student

Passionate about Full Stack Development and Scalable Web Systems.

---

## ⭐ If you found this project useful, consider giving it a star!
