# Safe & Strong Society

A comprehensive social-impact portal combining **Women Safety**, **Youth Empowerment**, and **Child Labour Prevention** initiatives.

## 🎯 Project Overview

This platform provides:
- **Women Safety**: Report harassment/unsafe areas, access emergency helplines, safety tips
- **Youth Empowerment**: Volunteer registration, skill development resources, mental health support
- **Child Labour Prevention**: Report child labour cases, access child protection helplines and NGOs

## 🛠️ Tech Stack

### Frontend
- **React** (Vite)
- **Tailwind CSS** - Modern styling
- **Framer Motion** - Smooth animations
- **React Particles** - Dynamic animated backgrounds
- **React Router** - Navigation

### Backend
- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose**
- **REST API** architecture

## 📁 Project Structure

```
final_project/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
├── server/          # Node.js backend
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
├── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory:
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## 📋 Features

### 1. Home Page
- Dynamic animated background with particles
- Hero section with call-to-action
- Three main sections: Women Safety, Youth Zone, Child Labour
- "How You Can Help" guide

### 2. Women Safety
- Emergency helpline numbers (1091, 181, 112)
- Safety tips and resources
- Report harassment/unsafe area form
- View recent reports

### 3. Youth Empowerment
- Mental health helplines (KIRAN, Tele-MANAS)
- Skill development resources
- Volunteer registration form
- View active volunteers

### 4. Child Labour Prevention
- Childline 1098 helpline
- Information about child rights
- Report child labour form
- Real NGO information (BBA, CRY, Childline India Foundation)

### 5. Resources Page
- Comprehensive list of all helplines
- Real NGO contacts and information
- Organized by category

### 6. Admin Dashboard
- View all reports (Women Safety)
- View all volunteers
- View all child labour reports
- Search and filter functionality

## 🔌 API Endpoints

### Reports (Women Safety)
- `POST /api/reports` - Submit a report
- `GET /api/reports` - Get all reports

### Volunteers
- `POST /api/volunteers` - Register as volunteer
- `GET /api/volunteers` - Get all volunteers

### Child Labour Reports
- `POST /api/child-reports` - Submit child labour report
- `GET /api/child-reports` - Get all child labour reports

## 📝 Environment Variables

### Server (.env)
```
MONGODB_URI=mongodb://localhost:27017/safe-strong-society
PORT=5000
```

### Client (.env)
```
VITE_API_URL=http://localhost:5000
```

## 🎨 Design Features

- **Modern UI**: Glassmorphism effects, smooth gradients
- **Animations**: Framer Motion for page transitions and interactions
- **Dynamic Background**: Particle animation on home page
- **Responsive**: Fully responsive design for mobile, tablet, and desktop
- **Accessibility**: Clear typography and color contrast

## 📞 Real Helpline Numbers (India)

All helpline numbers and NGO information in this project are **REAL** and verified:

- **Women Helpline (Police)**: 1091
- **Women Domestic Abuse Helpline**: 181
- **National Emergency**: 112
- **CHILDLINE**: 1098
- **KIRAN Mental Health**: 1800-599-0019
- **Tele-MANAS**: 14416 / 1800-891-4416

## 🤝 Contributing

This is a college assignment project. For improvements or suggestions, please contact the project maintainer.

## 📄 License

This project is created for educational purposes.

---

**Note**: Ensure MongoDB is running before starting the backend server. For MongoDB Atlas, use the connection string provided in your Atlas dashboard.



