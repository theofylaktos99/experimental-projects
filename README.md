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

## 🎯 Purpose & Learning Goals

These projects represent different stages of full-stack development learning:

1. **Frontend Fundamentals** (bending-spoon)
   - Mastering vanilla JavaScript
   - Advanced CSS animations
   - Browser APIs and events
   - User interaction optimization

2. **Backend & Full-Stack** (gym-app)
   - Server-side application development
   - Database design and ORM usage
   - Authentication & authorization
   - Deployment and DevOps
   - Building production-ready systems

---

## 📖 Project Documentation

Each project includes comprehensive documentation:

### Bending Spoon
- [README.md](bending-spoon/README.md) - Detailed project description (Greek)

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
| Gym App | Python | Flask | PostgreSQL/SQLite | Docker / Render.com |

---

## 🚀 Quick Navigation

- **Want to learn vanilla JavaScript?** → Start with `bending-spoon/`
- **Want to learn full-stack development?** → Start with `gym-app/`
- **Want to deploy to cloud?** → See `gym-app/RENDER_DEPLOY.md`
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
1. Navigate to `gym-app/`
2. Follow QUICKSTART.md
3. Study the Flask routes
4. Explore database models
5. Modify the SaaS features

### Pathway 3: Full-Stack
1. Start with bending-spoon (frontend thinking)
2. Then move to gym-app (backend thinking)
3. Connect both concepts
4. Build your own full-stack project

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
