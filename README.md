# 🎓 Ramesh Techie - Educational Video Platform

A modern, professional educational video management platform built with Node.js, Express, and Vanilla JavaScript. Features secure admin authentication, dynamic video management, search filtering, categorization, and responsive design.

## ✨ Features

- **🔐 Secure Authentication**: Admin login with bcrypt password hashing
- **📹 Video Management**: Add, edit, delete videos easily
- **🎯 Categories**: Organize videos by categories (Web Development, Programming, Tools, Projects)
- **🔍 Search & Filter**: Real-time search and category filtering
- **📄 Pagination**: Smooth pagination for large video libraries
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **⚡ Modern UI/UX**: Clean, professional design with hover effects and animations
- **💾 Persistent Storage**: Videos stored in JSON (backend) with API integration
- **⏱️ Loading States**: Visual feedback during operations
- **✅ Error Handling**: User-friendly error messages and notifications

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| Backend | Node.js + Express |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Database | JSON files (easily upgradeable to MongoDB/PostgreSQL) |
| Security | bcryptjs for password hashing |
| Sessions | express-session |

## 📁 Project Structure

```
ramesh-techie/
├── server.js                 # Express server & API routes
├── script.js                 # Frontend JavaScript (all functionality)
├── styles.css                # All CSS styles (mobile-first responsive)
├── index.html                # Home page
├── videos.html               # Videos library page
├── admin.html                # Admin panel (protected)
├── login.html                # Login page
├── contact.html              # Contact page
├── package.json              # Node dependencies
├── users.json                # User credentials (auto-generated)
├── videos.json               # Video database
├── README.md                 # This file
└── webdovelopment.txt        # Misc file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14+): [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation Steps

1. **Navigate to project directory**:
   ```bash
   cd ramesh-techie
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 📋 Default Credentials

```
Username: admin
Password: admin123
```

## 🎯 User Guide

### For Visitors
1. **Home Page**: View course overview, timetable, syllabus
2. **Videos Page**: Browse all videos with search and category filters
3. **Contact**: Send feedback or inquiries
4. **Admin Link**: Access admin login

### For Admin
1. **Login**: Enter credentials at `/login.html`
2. **Dashboard**: Add, edit, or delete videos
3. **Categories**: Automatically populated from existing videos
4. **Logout**: Safely end your session

## 📡 API Endpoints

### Public Endpoints
```
GET  /api/videos              # Get all videos with filters
GET  /api/videos/:id          # Get single video
GET  /api/categories          # Get all categories
```

### Protected Endpoints (Requires Login)
```
POST   /api/videos            # Create new video
PUT    /api/videos/:id        # Update video
DELETE /api/videos/:id        # Delete video
```

### Authentication
```
POST   /login                 # Login (returns session)
GET    /logout                # Logout
```

## 🔧 Configuration

### Environment Variables
Edit `server.js` to change:
- **PORT**: Default `3000`
- **Session Secret**: Change `'ramesh-techie-secret-key-2024'` in production
- **File Paths**: Modify data storage locations

### Add New Categories
Categories are automatically generated from videos. When adding a new video with a new category, it's added automatically.

### Upgrade to Database
To use MongoDB or PostgreSQL instead of JSON:
1. Install appropriate driver
2. Replace `loadVideos()` and `saveVideos()` functions in `server.js`
3. Update data structure as needed

## 🎨 Customization

### Change Colors
Edit `:root` variables in `styles.css`:
```css
:root {
  --accent-color: #2563eb;      /* Primary color */
  --accent-hover: #1d4ed8;       /* Hover color */
  --nav-bg: #111827;             /* Navigation background */
  /* ... more variables ... */
}
```

### Change Fonts
Update `@import` in `styles.css`:
```css
@import url("https://fonts.googleapis.com/css2?family=...");
```

### Modify Layout
Adjust grid columns in `.videos-grid`:
```css
.videos-grid {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
```

## 🔒 Security Features

✅ **Password Hashing**: Passwords hashed with bcryptjs (10 salt rounds)
✅ **Session Management**: Secure session-based authentication
✅ **Protected Routes**: Admin endpoints require authentication
✅ **Input Validation**: Server-side validation on all inputs
✅ **CORS Ready**: Can be extended with CORS middleware

**Security Recommendations for Production**:
- [ ] Use HTTPS (set `cookie: { secure: true }`)
- [ ] Change session secret to random string
- [ ] Use environment variables for sensitive data
- [ ] Implement rate limiting on login endpoint
- [ ] Add CSRF protection
- [ ] Deploy to production server (not localhost)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000
# Kill process
kill -9 <PID>
```

### Videos Not Appearing
- Check if `videos.json` exists in project root
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)
- Restart server

### Login Not Working
- Verify credentials (admin / admin123)
- Check if `users.json` exists
- Ensure server is running
- Try incognito mode (clears cookies)

### Styles Not Loading
- Hard refresh browser (Ctrl+F5)
- Check if `styles.css` is in same directory
- Verify file permissions

## 📊 Database Structure

### videos.json
```json
[
  {
    "id": 1,
    "title": "Video Title",
    "description": "Description",
    "category": "Category",
    "url": "https://youtube.com/watch?v=...",
    "thumbnail": "https://img.youtube.com/vi/.../hqdefault.jpg",
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### users.json
```json
{
  "admin": "$2a$10$hashedPasswordString..."
}
```

## 🚀 Performance Optimization

- **Lazy Loading**: Images load on demand (loading="lazy")
- **Pagination**: 12 videos per page reduces load
- **Caching**: Browser caches static assets
- **Minification**: CSS and JS can be minified for production

## 🤝 Contributing

To add features:
1. Create new branch: `git checkout -b feature/name`
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📝 Future Enhancements

- [ ] MongoDB integration
- [ ] Video upload (file storage)
- [ ] User accounts and profiles
- [ ] Comments and ratings
- [ ] Email notifications
- [ ] Dark/Light theme toggle
- [ ] API documentation (Swagger)
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 👨‍💻 Author

**Ramesh Techie** - Educational Content Creator

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact through the Contact page
- Check existing documentation

---

**Made with ❤️ for educational purposes**

Last Updated: April 24, 2024</content>
<parameter name="filePath">c:\Users\58\Documents\ramesh-techie\README.md