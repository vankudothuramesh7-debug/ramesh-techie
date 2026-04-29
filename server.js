const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// ============ MIDDLEWARE ============
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
  secret: 'ramesh-techie-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

app.use(express.static(path.join(__dirname)));

// ============ FILE PATHS ============
const usersFile = path.join(__dirname, 'users.json');
const videosFile = path.join(__dirname, 'videos.json');

// ============ DATABASE FUNCTIONS ============
function loadUsers() {
  if (fs.existsSync(usersFile)) {
    return JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  }
  return {};
}

function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

function loadVideos() {
  if (fs.existsSync(videosFile)) {
    return JSON.parse(fs.readFileSync(videosFile, 'utf8'));
  }
  return [];
}

function saveVideos(videos) {
  fs.writeFileSync(videosFile, JSON.stringify(videos, null, 2));
}

// ============ INITIALIZE DATA ============
const users = loadUsers();
if (!users.admin) {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  users.admin = hashedPassword;
  saveUsers(users);
  console.log('✅ Default admin created: admin / admin123');
}

let videos = loadVideos();
if (videos.length === 0) {
  videos = [
    { id: 1, title: "HTML Complete Guide", description: "Master HTML basics including structure, forms, and semantic elements.", category: "Web Development", url: "https://www.youtube.com/watch?v=UB1O30fR-EE", thumbnail: "https://img.youtube.com/vi/UB1O30fR-EE/hqdefault.jpg", createdAt: new Date().toISOString() },
    { id: 2, title: "CSS Crash Course", description: "Build clean layouts using modern CSS, Flexbox, and responsive design.", category: "Web Development", url: "https://www.youtube.com/watch?v=yfoY53QXEnI", thumbnail: "https://img.youtube.com/vi/yfoY53QXEnI/hqdefault.jpg", createdAt: new Date().toISOString() },
    { id: 3, title: "JavaScript Tutorial for Beginners", description: "Understand variables, functions, and DOM basics with easy examples.", category: "Programming", url: "https://www.youtube.com/watch?v=W6NZfCO5SIk", thumbnail: "https://img.youtube.com/vi/W6NZfCO5SIk/hqdefault.jpg", createdAt: new Date().toISOString() },
    { id: 4, title: "Responsive Web Design", description: "Learn how to make websites look great on desktop, tablet, and mobile.", category: "Web Development", url: "https://www.youtube.com/watch?v=srvUrASNj0s", thumbnail: "https://img.youtube.com/vi/srvUrASNj0s/hqdefault.jpg", createdAt: new Date().toISOString() },
    { id: 5, title: "Git and GitHub for Beginners", description: "Start using version control and collaborate with teams using GitHub.", category: "Tools & Version Control", url: "https://www.youtube.com/watch?v=RGOj5yH7evk", thumbnail: "https://img.youtube.com/vi/RGOj5yH7evk/hqdefault.jpg", createdAt: new Date().toISOString() },
    { id: 6, title: "Build a Real-World Project", description: "Apply your skills by creating a practical project from scratch.", category: "Projects", url: "https://www.youtube.com/watch?v=3PHXvlpOkf4", thumbnail: "https://img.youtube.com/vi/3PHXvlpOkf4/hqdefault.jpg", createdAt: new Date().toISOString() }
  ];
  saveVideos(videos);
  console.log('✅ Default videos created');
}

// ============ AUTHENTICATION MIDDLEWARE ============
function requireAuth(req, res, next) {
  if (req.session.loggedIn) {
    return next();
  }
  res.redirect('/login.html');
}

// ============ ROUTES - PAGES ============
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/login.html', (req, res) => res.sendFile(path.join(__dirname, 'login.html')));
app.get('/videos.html', (req, res) => res.sendFile(path.join(__dirname, 'videos.html')));
app.get('/admin.html', requireAuth, (req, res) => res.sendFile(path.join(__dirname, 'admin.html')));

// ============ ROUTES - AUTHENTICATION ============
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const users = loadUsers();
  const hashedPassword = users[username];

  if (hashedPassword && bcrypt.compareSync(password, hashedPassword)) {
    req.session.loggedIn = true;
    req.session.username = username;
    res.json({ success: true, message: 'Login successful', redirectUrl: '/admin.html' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid username or password' });
  }
});

app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error('Session error:', err);
    res.redirect('/login.html');
  });
});

// ============ ROUTES - API: GET VIDEOS ============
app.get('/api/videos', (req, res) => {
  try {
    const videos = loadVideos();
    const { category, search, page, limit } = req.query;
    
    let filtered = category 
      ? videos.filter(v => v.category.toLowerCase() === category.toLowerCase())
      : videos;
    
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(v => 
        v.title.toLowerCase().includes(searchLower) ||
        v.description.toLowerCase().includes(searchLower)
      );
    }
    
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    const pageNum = parseInt(page) || 1;
    const pageSize = parseInt(limit) || 12;
    const total = filtered.length;
    const startIdx = (pageNum - 1) * pageSize;
    const paginatedVideos = filtered.slice(startIdx, startIdx + pageSize);
    
    res.json({
      success: true,
      videos: paginatedVideos,
      pagination: { total, page: pageNum, limit: pageSize, pages: Math.ceil(total / pageSize) }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching videos', error: error.message });
  }
});

app.get('/api/videos/:id', (req, res) => {
  try {
    const videos = loadVideos();
    const video = videos.find(v => v.id === parseInt(req.params.id));
    if (!video) return res.status(404).json({ success: false, message: 'Video not found' });
    res.json({ success: true, video });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching video', error: error.message });
  }
});

app.get('/api/categories', (req, res) => {
  try {
    const videos = loadVideos();
    const categories = [...new Set(videos.map(v => v.category))].sort();
    res.json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching categories', error: error.message });
  }
});

// ============ ROUTES - API: CRUD VIDEOS ============
app.post('/api/videos', requireAuth, (req, res) => {
  try {
    const { title, description, category, url, thumbnail } = req.body;
    if (!title || !description || !category || !url) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    const videos = loadVideos();
    const newId = videos.length > 0 ? Math.max(...videos.map(v => v.id)) + 1 : 1;
    const newVideo = { id: newId, title, description, category, url, thumbnail: thumbnail || getYouTubeThumbnail(url), createdAt: new Date().toISOString() };
    videos.push(newVideo);
    saveVideos(videos);
    res.status(201).json({ success: true, message: 'Video added successfully', video: newVideo });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error adding video', error: error.message });
  }
});

app.put('/api/videos/:id', requireAuth, (req, res) => {
  try {
    const { title, description, category, url, thumbnail } = req.body;
    const videoId = parseInt(req.params.id);
    const videos = loadVideos();
    const videoIndex = videos.findIndex(v => v.id === videoId);
    if (videoIndex === -1) return res.status(404).json({ success: false, message: 'Video not found' });
    videos[videoIndex] = {
      ...videos[videoIndex],
      title: title || videos[videoIndex].title,
      description: description || videos[videoIndex].description,
      category: category || videos[videoIndex].category,
      url: url || videos[videoIndex].url,
      thumbnail: thumbnail || getYouTubeThumbnail(url) || videos[videoIndex].thumbnail
    };
    saveVideos(videos);
    res.json({ success: true, message: 'Video updated successfully', video: videos[videoIndex] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating video', error: error.message });
  }
});

app.delete('/api/videos/:id', requireAuth, (req, res) => {
  try {
    const videoId = parseInt(req.params.id);
    const videos = loadVideos();
    const videoIndex = videos.findIndex(v => v.id === videoId);
    if (videoIndex === -1) return res.status(404).json({ success: false, message: 'Video not found' });
    videos.splice(videoIndex, 1);
    saveVideos(videos);
    res.json({ success: true, message: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting video', error: error.message });
  }
});

// ============ HELPER FUNCTIONS ============
function getYouTubeThumbnail(url) {
  const match = url.match(/[?&]v=([^#\&\?]*)/);
  return match ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : '';
}

// ============ START SERVER ============
app.listen(PORT, () => {
  console.log(`\n🚀 Ramesh Techie Server Running`);
  console.log(`📍 http://localhost:${PORT}`);
  console.log(`\n📋 Default Credentials:\n   Username: admin\n   Password: admin123\n`);
});