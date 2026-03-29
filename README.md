# 🔬 Experimental Projects

A collection of experimental and learning projects showcasing different web technologies, architectures, and development approaches.

## 📚 Projects

### 1. 🎭 Bending Spoon
**Interactive Frontend Learning Project**

An interactive HTML/CSS/JavaScript animation component demonstrating:
- Pure vanilla JavaScript (no frameworks or build tools)
- Advanced CSS animation techniques using transforms
- Responsive design (desktop, tablet, mobile)
- Interactive event handling (mouse, keyboard, touch)
- Smooth performance optimization

**Tech Stack:** HTML5 • CSS3 • JavaScript (Vanilla)

**Interactive Controls:**
- Mouse movement: Bends spoon left/right
- Click: Dramatic spoon bending effect
- Keyboard arrows: Fine-tune spoon position
- Spacebar: Reset animation
- Touch support: Full mobile responsiveness

**Getting Started:**
```bash
cd bending-spoon
# Open index.html in a web browser
```

**Learn From This Project:**
- CSS animation principles (transforms, transitions, keyframes)
- DOM manipulation with vanilla JavaScript
- Event listener patterns
- Responsive design without frameworks
- Performance considerations for smooth animations

---

### 2. 💪 Gym App
**Full-Stack SaaS Application**

A production-ready multi-tenant gym management platform demonstrating:
- **MVC Architecture**: Clean separation of concerns
- **Multi-tenant SaaS Design**: Support for unlimited gym owners
- **Database Integration**: PostgreSQL/SQLite with SQLAlchemy ORM
- **Modern Python Backend**: Flask web framework
- **Database Migrations**: Alembic for version control
- **Docker Support**: Containerization for consistent deployment
- **Cloud Deployment**: Render.com integration with one-click deployment

**Tech Stack:** Python • Flask • SQLAlchemy • PostgreSQL • Docker • Docker Compose

**Core Features:**
- User authentication and role-based access
- Multi-tenant data isolation
- Gym management dashboard
- Member booking system
- API endpoints for gym operations
- Seed data for testing
- Comprehensive documentation

**Getting Started:**
```bash
cd gym-app

# Option 1: Local Python Virtual Environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python run.py

# Option 2: Docker
docker-compose up

# Option 3: Deploy to Render (5 minutes)
# See RENDER_DEPLOY.md for instructions
```

**Learn From This Project:**
- Flask framework fundamentals
- Database design and relationships
- Authentication and security patterns
- Multi-tenant architecture
- Docker containerization
- Cloud deployment workflows
- API design principles
- SaaS best practices

---

### 3. 🏰 Underdogs Platform
**Full-Stack Medieval Castle Portal**

A creative full-stack application demonstrating:
- **React + TypeScript Frontend**: Modern SPA with component architecture
- **FastAPI Backend**: High-performance Python async web framework
- **JWT Authentication**: Secure user registration and login system
- **Responsive Design**: Works seamlessly on all devices
- **Production Deployment**: Live on Netlify (frontend) and Render (backend)

**Tech Stack:** React 19 • TypeScript • Tailwind CSS • FastAPI • SQLAlchemy • JWT

**Core Features:**
- Medieval castle gate portal interface
- User authentication system
- Real-time dashboard
- Task management
- Team collaboration tools
- API documentation with Swagger UI

**Live Demo:**
- Frontend: https://famous-moonbeam-1630fd.netlify.app
- Backend API: https://underdogs-platform.onrender.com
- API Docs: https://underdogs-platform.onrender.com/docs

**Getting Started:**
```bash
# Backend
cd underdogs-platform/backend
pip install -r requirements.txt
python main.py

# Frontend
cd underdogs-platform/frontend
npm install
npm start
```

**Learn From This Project:**
- FastAPI framework fundamentals
- React component architecture with TypeScript
- JWT-based authentication
- Frontend-backend integration
- Deployment to Netlify and Render
- Responsive web design
- API documentation best practices
- Early-stage project evolution

**Note:** This project was created during the developer's third month of programming (40-50 hours total). It showcases rapid prototyping and creative problem-solving in building a complete full-stack application.

---

## 🎯 Purpose & Learning Goals

These projects represent different stages of full-stack development learning:

1. **Frontend Fundamentals** (bending-spoon)
   - Mastering vanilla JavaScript
   - Advanced CSS animations
   - Browser APIs and events
   - User interaction optimization

2. **Backend & Full-Stack (Early)** (underdogs-platform)
   - FastAPI framework introduction
   - Frontend-backend integration
   - JWT authentication
   - Rapid prototyping and creative design
   - Deployment workflows
   - This project demonstrates learning velocity: complete full-stack in ~40-50 hours

3. **Backend & Full-Stack (Advanced)** (gym-app)
   - Server-side application development
   - Database design and ORM usage
   - Multi-tenant architecture concepts
   - Authentication & authorization patterns
   - Advanced deployment and DevOps
   - Building production-ready SaaS systems

---

## 📖 Project Documentation

Each project includes comprehensive documentation:

### Bending Spoon
- [README.md](bending-spoon/README.md) - Detailed project description (Greek)

### Underdogs Platform
- [README.md](underdogs-platform/README.md) - Project overview
- [DEVELOPER_ASSESSMENT.md](underdogs-platform/DEVELOPER_ASSESSMENT.md) - Development notes
- [PROJECT_ANALYSIS.md](underdogs-platform/PROJECT_ANALYSIS.md) - Technical analysis

### Gym App
- [README.md](gym-app/README.md) - Quick overview
- [QUICKSTART.md](gym-app/QUICKSTART.md) - 5-minute setup guide
- [ARCHITECTURE.md](gym-app/ARCHITECTURE.md) - System design
- [RENDER_DEPLOY.md](gym-app/RENDER_DEPLOY.md) - Cloud deployment
- [MIGRATION_GUIDE.md](gym-app/MIGRATION_GUIDE.md) - Upgrade instructions
- [DOCUMENTATION.md](gym-app/DOCUMENTATION.md) - Complete API docs

---

## 🛠️ Technologies Overview

| Project | Language | Framework | Database | Deployment |
|---------|----------|-----------|----------|-----------|
| Bending Spoon | JavaScript | None (Vanilla) | — | Static HTML |
| Underdogs Platform | Python/JavaScript | FastAPI/React | SQLite | Render.com / Netlify |
| Gym App | Python | Flask | PostgreSQL/SQLite | Docker / Render.com |

---

## 🚀 Quick Navigation

- **Want to learn vanilla JavaScript?** → Start with `bending-spoon/`
- **Want to learn FastAPI + React?** → Start with `underdogs-platform/`
- **Want to learn full-stack SaaS?** → Start with `gym-app/`
- **Want to deploy to Netlify/Render?** → See `underdogs-platform/` or `gym-app/RENDER_DEPLOY.md`
- **Want Docker experience?** → See `gym-app/docker-compose.yml`

---

## 📝 Development Notes

### Directory Structure
```
experimental-projects/
├── bending-spoon/           # Frontend animation learning
│   ├── index.html          # Main interactive component
│   ├── ultra.html          # Enhanced version
│   ├── script.js           # Interactive logic
│   ├── style.css           # Styling
│   ├── self-reflection/    # Related projects
│   └── README.md           # Project documentation
│
├── underdogs-platform/      # Full-stack medieval portal
│   ├── backend/            # FastAPI application
│   │   ├── main.py        # Backend entry point
│   │   ├── models.py      # Database models
│   │   └── requirements.txt
│   ├── frontend/           # React application
│   ├── seed.py            # Sample data
│   └── README.md          # Project documentation
│
├── gym-app/                # Backend SaaS learning
│   ├── app/                # Application code
│   │   ├── models/        # Database models
│   │   ├── routes/        # API endpoints
│   │   ├── templates/     # HTML templates
│   │   ├── static/        # CSS and assets
│   │   └── utils/         # Helper functions
│   ├── config/            # Configuration
│   ├── requirements.txt    # Python dependencies
│   ├── docker-compose.yml # Multi-container setup
│   └── README.md          # Project documentation
│
└── README.md               # This file
```

---

## 🎓 Learning Pathways

### Pathway 1: Frontend Only
1. Explore `bending-spoon/`
2. Read the HTML/CSS/JS code
3. Modify the animation
4. Understand responsive design
5. Implement your own interactive component

### Pathway 2: Backend Only
1. Choose `underdogs-platform/backend/` (FastAPI) or `gym-app/` (Flask)
2. Follow the QUICKSTART documentation
3. Study the API code
4. Explore database models
5. Modify the features

### Pathway 3: Full-Stack Early Stage
1. Start with `underdogs-platform/`
2. See how FastAPI and React integrate
3. Understand rapid prototyping
4. Deploy to Netlify/Render
5. Learn from creative problem-solving

### Pathway 4: Full-Stack Production
1. Progress from `underdogs-platform/` to `gym-app/`
2. Learn advanced database design
3. Understand multi-tenant architecture
4. Study Docker and containerization
5. Explore production deployment patterns

### Pathway 5: Complete Journey
1. Start with bending-spoon (frontend fundamentals)
2. Move to underdogs-platform (first full-stack experience)
3. Advance to gym-app (production-ready systems)
4. Build your own project applying all learned concepts

---

## 🔗 Related Projects

These experimental projects are part of a larger portfolio:
- [myDataInvoiceApp](https://github.com/theofylaktos99/myDataInvoiceApp) - Invoice management system
- [first-development](https://github.com/theofylaktos99/first-development) - Portfolio showcase

---

## 📄 License

These experimental projects contain mixed licenses. Each subdirectory may have its own license:
- Check `bending-spoon/` for its licensing
- Check `gym-app/` for its licensing

---

## 👨‍💻 Author

Built as learning projects while exploring different web technologies and development approaches.

---

**Last Updated:** March 2026  
**Status:** Experimental & Educational  
**Maintained:** No (Archive of learning journey)
