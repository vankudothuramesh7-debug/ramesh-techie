# 🚀 QUICK START GUIDE

## Installation & Running (3 Steps)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Server
```bash
npm start
```

### Step 3: Open in Browser
```
http://localhost:3000
```

---

## 📝 Demo Credentials

```
Username: admin
Password: admin123
```

---

## 📍 Navigation Guide

| Page | URL | Purpose |
|------|-----|---------|
| Home | `http://localhost:3000/` | Overview & syllabus |
| Videos | `http://localhost:3000/videos.html` | Browse all videos |
| Contact | `http://localhost:3000/contact.html` | Contact form |
| Login | `http://localhost:3000/login.html` | Admin login |
| Admin | `http://localhost:3000/admin.html` | Manage videos (protected) |

---

## ✨ Key Features

### For All Users
- 📹 Browse educational videos
- 🔍 Search videos by title/content
- 📂 Filter by category
- 📄 View paginated results
- 💬 Contact the instructor

### For Admin Only
- ➕ Add new videos
- ✏️ Edit existing videos
- 🗑️ Delete videos
- 🏷️ Organize by categories
- 🔐 Secure login/logout

---

## 🎯 Step-by-Step Admin Usage

### Adding a Video
1. Go to `/login.html`
2. Login with admin credentials
3. Fill in video details:
   - **Title**: Video name
   - **Category**: Select from dropdown
   - **Description**: Brief description
   - **YouTube URL**: Full YouTube link
   - **Thumbnail**: (Optional - auto-extracted)
4. Click "Save Video"
5. See success notification

### Editing a Video
1. Find video in "Your Videos" list
2. Click "✏️ Edit" button
3. Modify fields as needed
4. Click "Save Video"

### Deleting a Video
1. Find video in list
2. Click "🗑️ Delete" button
3. Confirm deletion
4. Done!

---

## 🎨 Customization Quick Tips

### Change Logo/Site Name
- Edit `index.html` (find "Ramesh Techie" text)
- Update in other HTML files too

### Change Colors
- Edit `styles.css` top section:
  ```css
  --accent-color: #2563eb;      /* Primary blue */
  --accent-hover: #1d4ed8;       /* Darker blue */
  ```

### Change Admin Password
- Edit `users.json` (delete and restart server to reset)

### Add More Videos
- Use admin panel or add to `videos.json` manually

---

## 🔒 Important Security Notes

⚠️ **For Local Use**:
- Current setup is for development/learning
- Default credentials are public

⚠️ **Before Going Live**:
- [ ] Change admin password
- [ ] Change session secret in `server.js`
- [ ] Use HTTPS
- [ ] Move to production server
- [ ] Set up proper database
- [ ] Enable security headers

---

## 🐛 Quick Troubleshooting

### Videos not showing?
```bash
# Restart server
npm start
# Hard refresh browser (Ctrl+Shift+Delete)
```

### Login fails?
- Username: `admin`
- Password: `admin123`
- Check if `users.json` exists

### Port already in use?
```bash
# Change PORT in server.js or use different port:
PORT=3001 npm start
```

---

## 📊 File Locations

```
ramesh-techie/
├── server.js           ← Backend/API
├── script.js           ← All frontend logic
├── styles.css          ← Design/styling
├── videos.json         ← Video database
├── users.json          ← Login credentials
├── *.html              ← Pages
└── README.md           ← Full documentation
```

---

## 🌐 Available Routes

```
GET  /                    → Home page
GET  /videos.html         → Videos page
GET  /contact.html        → Contact page
GET  /login.html          → Login page
GET  /admin.html          → Admin panel (protected)
GET  /logout              → Logout & clear session
POST /login               → API: Login
GET  /api/videos          → API: Get videos
POST /api/videos          → API: Add video (protected)
PUT  /api/videos/:id      → API: Update video (protected)
DELETE /api/videos/:id    → API: Delete video (protected)
GET  /api/categories      → API: Get categories
```

---

## 💡 Pro Tips

1. **Search Tips**: Search works on title and description
2. **Categories**: Auto-created when adding videos
3. **Thumbnails**: Auto-extracted from YouTube if not provided
4. **Pagination**: 12 videos per page
5. **Responsive**: Fully works on mobile, tablet, desktop

---

## 📱 Mobile Friendly

The site works perfectly on:
- ✅ iPhone & Android phones
- ✅ Tablets (iPad, Android tablets)
- ✅ Desktop computers

---

## 🎓 Learning Path

1. Understand the project structure
2. Test all features as a user
3. Test as admin (add/edit/delete)
4. Try search and filters
5. Check responsive design (resize window)
6. Review code structure
7. Customize colors/branding
8. Deploy to production

---

## 📞 Need Help?

Check these files:
- `README.md` - Full documentation
- `IMPROVEMENTS.md` - Complete changes summary
- Browser console (F12) - Error messages
- Server terminal - Debug logs

---

## ✅ Verification Checklist

After running `npm start`, verify:
- [ ] Home page loads at `http://localhost:3000`
- [ ] Videos page shows 6 default videos
- [ ] Search works (type "HTML")
- [ ] Category filter works
- [ ] Login page accessible
- [ ] Admin login works with admin/admin123
- [ ] Can add new video in admin
- [ ] Can edit video
- [ ] Can delete video
- [ ] Logout button works
- [ ] All pages are responsive

---

## 🎉 You're All Set!

Your professional educational video platform is ready. Enjoy! 🚀

**Questions or Issues?** Check README.md or IMPROVEMENTS.md for detailed info.