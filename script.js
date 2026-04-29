document.addEventListener("DOMContentLoaded", () => {
  // ============ NAVIGATION ============
  const siteNav = document.querySelector(".site-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelectorAll(".nav-links .nav-link");

  if (siteNav && navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const isLocalFile = location.protocol === 'file:';
  const localVideosKey = 'rameshTechieVideos';
  const localTimetableKey = 'rameshTechieTimetable';
  const localSyllabusKey = 'rameshTechieSyllabus';
  let useLocalVideoData = isLocalFile || Boolean(localStorage.getItem(localVideosKey));
  const localAdminUser = { username: 'admin', password: 'admin123' };
  const defaultCategories = ['Web Development', 'JavaScript', 'Project and Career', 'AI Video'];
  const defaultLocalVideos = [
    {
      id: 1,
      title: 'HTML Complete Guide',
      description: 'Master HTML basics including structure, forms, and semantic elements.',
      category: 'Web Development',
      url: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
      thumbnail: 'https://img.youtube.com/vi/UB1O30fR-EE/hqdefault.jpg'
    },
    {
      id: 2,
      title: 'CSS Crash Course',
      description: 'Build clean layouts using modern CSS, Flexbox, and responsive design.',
      category: 'Web Development',
      url: 'https://www.youtube.com/watch?v=yfoY53QXEnI',
      thumbnail: 'https://img.youtube.com/vi/yfoY53QXEnI/hqdefault.jpg'
    },
    {
      id: 3,
      title: 'JavaScript Tutorial for Beginners',
      description: 'Understand variables, functions, and DOM basics with easy examples.',
      category: 'Programming',
      url: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
      thumbnail: 'https://img.youtube.com/vi/W6NZfCO5SIk/hqdefault.jpg'
    }
  ];

  const defaultTimetable = [
    { id: 1, day: 'Monday', time: '7:00 PM - 8:00 PM', subject: 'Web Development', topic: 'HTML Fundamentals' },
    { id: 2, day: 'Tuesday', time: '7:00 PM - 8:00 PM', subject: 'Web Development', topic: 'CSS Layouts and Flexbox' },
    { id: 3, day: 'Wednesday', time: '7:00 PM - 8:00 PM', subject: 'Programming', topic: 'JavaScript Basics' },
    { id: 4, day: 'Thursday', time: '7:00 PM - 8:00 PM', subject: 'Programming', topic: 'DOM Manipulation' },
    { id: 5, day: 'Friday', time: '7:00 PM - 8:00 PM', subject: 'Project Class', topic: 'Mini Project Build' }
  ];

  const defaultSyllabus = [
    {
      id: 1,
      title: 'Web Development Basics',
      items: [
        'Introduction to HTML structure',
        'Forms, tables, and semantic tags',
        'CSS fundamentals and selectors',
        'Responsive design with Flexbox and Grid'
      ]
    },
    {
      id: 2,
      title: 'JavaScript Essentials',
      items: [
        'Variables, data types, and operators',
        'Functions and conditional logic',
        'Loops and arrays',
        'DOM selection and event handling'
      ]
    },
    {
      id: 3,
      title: 'Project and Career Skills',
      items: [
        'Building a complete mini project',
        'Debugging and code organization',
        'Git and GitHub basics',
        'Portfolio and interview preparation'
      ]
    }
  ];

  function loadLocalVideos() {
    const stored = localStorage.getItem(localVideosKey);
    if (stored) {
      return JSON.parse(stored).map((video) => ({
        ...video,
        id: Number(video.id)
      }));
    }
    localStorage.setItem(localVideosKey, JSON.stringify(defaultLocalVideos));
    return [...defaultLocalVideos];
  }

  function saveLocalVideos(videos) {
    localStorage.setItem(localVideosKey, JSON.stringify(videos));
  }

  function loadLocalTimetable() {
    const stored = localStorage.getItem(localTimetableKey);
    if (stored) {
      return JSON.parse(stored).map((entry) => ({
        ...entry,
        id: Number(entry.id)
      }));
    }
    localStorage.setItem(localTimetableKey, JSON.stringify(defaultTimetable));
    return [...defaultTimetable];
  }

  function saveLocalTimetable(entries) {
    localStorage.setItem(localTimetableKey, JSON.stringify(entries));
  }

  function loadLocalSyllabus() {
    const stored = localStorage.getItem(localSyllabusKey);
    if (stored) {
      return JSON.parse(stored).map((entry) => ({
        ...entry,
        id: Number(entry.id)
      }));
    }
    localStorage.setItem(localSyllabusKey, JSON.stringify(defaultSyllabus));
    return [...defaultSyllabus];
  }

  function saveLocalSyllabus(entries) {
    localStorage.setItem(localSyllabusKey, JSON.stringify(entries));
  }

  function enableLocalVideoMode() {
    useLocalVideoData = true;
    if (!localStorage.getItem(localVideosKey)) {
      saveLocalVideos(defaultLocalVideos);
    }
  }

  function filterLocalVideos(videos, category, search) {
    let filtered = [...videos];
    if (category) {
      filtered = filtered.filter(v => v.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(v =>
        v.title.toLowerCase().includes(searchLower) ||
        v.description.toLowerCase().includes(searchLower)
      );
    }
    return filtered;
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Unable to read file.'));
      reader.readAsDataURL(file);
    });
  }

  // ============ LOGIN PAGE ============
  const loginForm = document.querySelector("#loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.querySelector("#username").value;
      const password = document.querySelector("#password").value;

      if (isLocalFile) {
        if (username === localAdminUser.username && password === localAdminUser.password) {
          showNotification('Login successful!', 'success');
          setTimeout(() => window.location.href = 'admin.html', 800);
        } else {
          showNotification('Invalid username or password', 'error');
        }
        return;
      }

      try {
        const response = await fetch('login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.success) {
          showNotification('Login successful!', 'success');
          setTimeout(() => window.location.href = data.redirectUrl, 1000);
        } else {
          showNotification(data.message || 'Login failed', 'error');
        }
      } catch (error) {
        showNotification('Error: ' + error.message, 'error');
      }
    });
  }

  // ============ VIDEOS PAGE - DISPLAY & SEARCH ============
  const videosGrid = document.querySelector("#videosGrid");
  const homeVideosGrid = document.querySelector("#homeVideosGrid");
  const videoSearchInput = document.querySelector("#videoSearch");
  const categoryFilter = document.querySelector("#categoryFilter");
  const noResultsMessage = document.querySelector("#noResultsMessage");
  const homeNoVideosMessage = document.querySelector("#homeNoVideosMessage");

  let currentPage = 1;
  let currentCategory = '';
  let currentSearch = '';

  async function loadVideos(page = 1, category = '', search = '') {
    try {
      showLoading(true);

      if (useLocalVideoData) {
        const allVideos = loadLocalVideos();
        const filtered = filterLocalVideos(allVideos, category, search);
        const pageSize = 12;
        const total = filtered.length;
        const startIdx = (page - 1) * pageSize;
        const paginatedVideos = filtered.slice(startIdx, startIdx + pageSize);

        renderVideos(paginatedVideos);
        updatePagination({ total, page, limit: pageSize, pages: Math.ceil(total / pageSize) });
        noResultsMessage.hidden = paginatedVideos.length !== 0;
        return;
      }

      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (search) params.append('search', search);
      params.append('page', page);
      params.append('limit', 12);

      const response = await fetch(`api/videos?${params}`);
      const data = await response.json();

      if (!data.success) throw new Error(data.message);

      renderVideos(data.videos);
      updatePagination(data.pagination);
      
      if (data.videos.length === 0) {
        noResultsMessage.hidden = false;
      } else {
        noResultsMessage.hidden = true;
      }
    } catch (error) {
      showNotification('Error loading videos: ' + error.message, 'error');
    } finally {
      showLoading(false);
    }
  }

  async function loadHomepageVideos() {
    if (!homeVideosGrid) return;
    try {
      showLoading(true);
      if (useLocalVideoData) {
        const videos = loadLocalVideos();
        renderVideos(videos, homeVideosGrid);
        homeNoVideosMessage.hidden = videos.length !== 0;
        return;
      }

      const response = await fetch('api/videos?limit=100');
      const data = await response.json();
      if (!data.success) throw new Error(data.message);

      renderVideos(data.videos, homeVideosGrid);
      homeNoVideosMessage.hidden = data.videos.length !== 0;
    } catch (error) {
      showNotification('Error loading homepage videos: ' + error.message, 'error');
    } finally {
      showLoading(false);
    }
  }

  function renderVideos(videos, container = videosGrid) {
    if (!container) return;
    container.innerHTML = '';

    videos.forEach(video => {
      const card = document.createElement('article');
      card.className = 'video-card';
      card.innerHTML = `
        <div class="video-card-image">
          <img src="${video.thumbnail}" alt="${video.title} thumbnail" loading="lazy">
          <div class="video-card-overlay">
            <a href="${video.url}" target="_blank" rel="noopener noreferrer" class="play-btn" title="Watch video">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </a>
          </div>
        </div>
        <div class="video-card-content">
          <span class="video-category">${video.category}</span>
          <h3>${video.title}</h3>
          <p>${video.description}</p>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function updatePagination(pagination) {
    const paginationContainer = document.querySelector('.pagination-controls');
    if (!paginationContainer) return;

    paginationContainer.innerHTML = '';
    if (pagination.pages <= 1) return;

    // Previous button
    if (pagination.page > 1) {
      const prevBtn = document.createElement('button');
      prevBtn.textContent = '← Previous';
      prevBtn.className = 'btn-pagination';
      prevBtn.addEventListener('click', () => {
        currentPage--;
        loadVideos(currentPage, currentCategory, currentSearch);
        scrollToTop();
      });
      paginationContainer.appendChild(prevBtn);
    }

    // Page info
    const pageInfo = document.createElement('span');
    pageInfo.className = 'page-info';
    pageInfo.textContent = `Page ${pagination.page} of ${pagination.pages}`;
    paginationContainer.appendChild(pageInfo);

    // Next button
    if (pagination.page < pagination.pages) {
      const nextBtn = document.createElement('button');
      nextBtn.textContent = 'Next →';
      nextBtn.className = 'btn-pagination';
      nextBtn.addEventListener('click', () => {
        currentPage++;
        loadVideos(currentPage, currentCategory, currentSearch);
        scrollToTop();
      });
      paginationContainer.appendChild(nextBtn);
    }
  }

  function parseSyllabusDetails(text) {
    return text.split('\n').map(line => line.trim()).filter(Boolean);
  }

  function renderTimetable(entries, container = document.querySelector('#timetableBody')) {
    if (!container) return;
    container.innerHTML = '';

    if (!entries || entries.length === 0) {
      container.innerHTML = '<tr><td colspan="4" style="text-align:center; color: var(--muted-text);">No timetable entries available.</td></tr>';
      return;
    }

    entries.forEach(entry => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${entry.day}</td>
        <td>${entry.time}</td>
        <td>${entry.subject}</td>
        <td>${entry.topic}</td>
      `;
      container.appendChild(row);
    });
  }

  function renderSyllabus(entries, container = document.querySelector('#syllabusAccordion')) {
    if (!container) return;
    container.innerHTML = '';

    if (!entries || entries.length === 0) {
      container.innerHTML = '<p style="text-align:center; color: var(--muted-text);">No syllabus topics available.</p>';
      return;
    }

    entries.forEach(entry => {
      const item = document.createElement('article');
      item.className = 'accordion-item';
      item.innerHTML = `
        <button class="accordion-header" type="button" aria-expanded="false">
          ${entry.title}
          <span class="accordion-icon">+</span>
        </button>
        <div class="accordion-content">
          <ul>
            ${entry.items.map(itemText => `<li>${itemText}</li>`).join('')}
          </ul>
        </div>
      `;
      container.appendChild(item);
    });

    const headers = container.querySelectorAll('.accordion-header');
    headers.forEach((header) => {
      header.addEventListener('click', () => {
        const currentItem = header.closest('.accordion-item');
        if (!currentItem) return;

        const isOpen = currentItem.classList.contains('open');

        container.querySelectorAll('.accordion-item').forEach((item) => {
          item.classList.remove('open');
          const itemHeader = item.querySelector('.accordion-header');
          if (itemHeader) {
            itemHeader.setAttribute('aria-expanded', 'false');
            const icon = itemHeader.querySelector('.accordion-icon');
            if (icon) icon.textContent = '+';
          }
        });

        if (!isOpen) {
          currentItem.classList.add('open');
          header.setAttribute('aria-expanded', 'true');
          const icon = header.querySelector('.accordion-icon');
          if (icon) icon.textContent = '-';
        }
      });
    });
  }

  function loadIndexTimetable() {
    const entries = loadLocalTimetable();
    renderTimetable(entries);
  }

  function loadIndexSyllabus() {
    const entries = loadLocalSyllabus();
    renderSyllabus(entries);
  }

  // Search functionality
  if (videoSearchInput) {
    videoSearchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      currentPage = 1;
      loadVideos(currentPage, currentCategory, currentSearch);
    });
  }

  // Category filter
  async function loadCategories() {
    try {
      if (useLocalVideoData) {
        if (!categoryFilter) return;
        const videos = loadLocalVideos();
        const categories = [...new Set([...videos.map(v => v.category), ...defaultCategories])].sort();
        const currentCategory = categoryFilter.value;
        categoryFilter.innerHTML = '<option value="">All Categories</option>';
        categories.forEach(cat => {
          const option = document.createElement('option');
          option.value = cat;
          option.textContent = cat;
          categoryFilter.appendChild(option);
        });
        categoryFilter.value = currentCategory;
        return;
      }

      const response = await fetch('api/categories');
      const data = await response.json();

      if (categoryFilter) {
        const currentCategory = categoryFilter.value;
        categoryFilter.innerHTML = '<option value="">All Categories</option>';
        const categories = data.success && data.categories.length ? [...new Set([...data.categories, ...defaultCategories])] : defaultCategories;
        categories.forEach(cat => {
          const option = document.createElement('option');
          option.value = cat;
          option.textContent = cat;
          categoryFilter.appendChild(option);
        });
        categoryFilter.value = currentCategory;
      }
    } catch (error) {
      console.warn('API categories failed, switching to local category mode.', error);
      enableLocalVideoMode();
      if (categoryFilter) loadCategories();
    }
  }

  if (categoryFilter) {
    loadCategories();
    categoryFilter.addEventListener('change', (e) => {
      currentCategory = e.target.value;
      currentPage = 1;
      loadVideos(currentPage, currentCategory, currentSearch);
    });
  }

  // Load videos on videos.html
  if (videosGrid) {
    loadVideos(1, '', '');
  }

  // Load videos on homepage dynamically
  if (homeVideosGrid) {
    loadHomepageVideos();
  }

  // Load timetable and syllabus on the homepage
  if (document.querySelector('#timetableBody')) {
    loadIndexTimetable();
  }
  if (document.querySelector('#syllabusAccordion')) {
    loadIndexSyllabus();
  }

  // ============ ADMIN PAGE - FORM & MANAGEMENT ============
  const videoForm = document.querySelector("#videoForm");
  const videosList = document.querySelector("#videosList");
  const formTitle = document.querySelector("#formTitle");
  const cancelBtn = document.querySelector("#cancelBtn");
  const adminCategoryFilter = document.querySelector("#adminCategoryFilter");

  const timetableForm = document.querySelector("#timetableForm");
  const timetableList = document.querySelector("#timetableList");
  const timetableFormTitle = document.querySelector("#timetableFormTitle");
  const cancelTimetableBtn = document.querySelector("#cancelTimetableBtn");

  const syllabusForm = document.querySelector("#syllabusForm");
  const syllabusList = document.querySelector("#syllabusList");
  const syllabusFormTitle = document.querySelector("#syllabusFormTitle");
  const cancelSyllabusBtn = document.querySelector("#cancelSyllabusBtn");

  let editingId = null;
  let editingTimetableId = null;
  let editingSyllabusId = null;

  async function loadAdminCategories() {
    try {
      if (useLocalVideoData) {
        const videos = loadLocalVideos();
        const categories = [...new Set([...videos.map(v => v.category), ...defaultCategories])].sort();

        const categoryInput = document.querySelector("#videoCategory");
        if (categoryInput) {
          const selectedValue = categoryInput.value || '';
          categoryInput.innerHTML = '<option value="">Select a category...</option>';
          categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            categoryInput.appendChild(option);
          });
          if (selectedValue) categoryInput.value = selectedValue;
        }

        if (adminCategoryFilter) {
          const selectedFilter = adminCategoryFilter.value || '';
          adminCategoryFilter.innerHTML = '<option value="">All Categories</option>';
          categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            adminCategoryFilter.appendChild(option);
          });
          if (selectedFilter) adminCategoryFilter.value = selectedFilter;
        }

        return;
      }

      const response = await fetch('api/categories');
      const data = await response.json();

      const categories = data.success && data.categories.length ? [...new Set([...data.categories, ...defaultCategories])] : defaultCategories;
      const categoryInput = document.querySelector("#videoCategory");
      if (categoryInput) {
        const selectedValue = categoryInput.value || '';
        categoryInput.innerHTML = '<option value="">Select a category...</option>';
        categories.forEach(cat => {
          const option = document.createElement('option');
          option.value = cat;
          option.textContent = cat;
          categoryInput.appendChild(option);
        });
        categoryInput.value = selectedValue;
      }

      if (adminCategoryFilter) {
        const selectedFilter = adminCategoryFilter.value || '';
        adminCategoryFilter.innerHTML = '<option value="">All Categories</option>';
        categories.forEach(cat => {
          const option = document.createElement('option');
          option.value = cat;
          option.textContent = cat;
          adminCategoryFilter.appendChild(option);
        });
        adminCategoryFilter.value = selectedFilter;
      }
    } catch (error) {
      console.warn('API categories failed in admin, switching to local category mode.', error);
      enableLocalVideoMode();
      loadAdminCategories();
    }
  }

  function loadAdminTimetable() {
    const entries = loadLocalTimetable().sort((a, b) => a.id - b.id);
    renderAdminTimetable(entries);
  }

  function renderAdminTimetable(entries) {
    if (!timetableList) return;
    timetableList.innerHTML = '';

    if (entries.length === 0) {
      timetableList.innerHTML = '<p style="text-align:center; color: var(--muted-text);">No timetable entries yet. Add one above.</p>';
      return;
    }

    entries.forEach(entry => {
      const item = document.createElement('div');
      item.className = 'video-admin-item';
      item.innerHTML = `
        <div class="video-admin-content">
          <h3>${entry.day} — ${entry.subject}</h3>
          <p><strong>Time:</strong> ${entry.time}</p>
          <p><strong>Topic:</strong> ${entry.topic}</p>
        </div>
        <div class="video-admin-actions">
          <button class="btn-edit" data-id="${entry.id}" title="Edit">✏️ Edit</button>
          <button class="btn-delete" data-id="${entry.id}" title="Delete">🗑️ Delete</button>
        </div>
      `;
      timetableList.appendChild(item);
    });
  }

  function loadAdminSyllabus() {
    const entries = loadLocalSyllabus().sort((a, b) => a.id - b.id);
    renderAdminSyllabus(entries);
  }

  function renderAdminSyllabus(entries) {
    if (!syllabusList) return;
    syllabusList.innerHTML = '';

    if (entries.length === 0) {
      syllabusList.innerHTML = '<p style="text-align:center; color: var(--muted-text);">No syllabus topics yet. Add one above.</p>';
      return;
    }

    entries.forEach(entry => {
      const item = document.createElement('div');
      item.className = 'video-admin-item';
      item.innerHTML = `
        <div class="video-admin-content">
          <h3>${entry.title}</h3>
          <p>${entry.items.map(i => `• ${i}`).join('<br>')}</p>
        </div>
        <div class="video-admin-actions">
          <button class="btn-edit" data-id="${entry.id}" title="Edit">✏️ Edit</button>
          <button class="btn-delete" data-id="${entry.id}" title="Delete">🗑️ Delete</button>
        </div>
      `;
      syllabusList.appendChild(item);
    });
  }

  async function loadAdminVideos(category = '') {
    try {
      showLoading(true);
      if (useLocalVideoData) {
        const videos = loadLocalVideos();
        const filtered = category ? videos.filter(v => v.category.toLowerCase() === category.toLowerCase()) : videos;
        renderAdminVideos(filtered);
        return;
      }

      const params = category ? `?category=${category}` : '';
      const response = await fetch(`api/videos${params}`);
      const data = await response.json();

      if (!data.success) throw new Error(data.message);

      renderAdminVideos(data.videos);
    } catch (error) {
      if (!useLocalVideoData) {
        console.warn('API videos failed, switching to local video mode.', error);
        enableLocalVideoMode();
        const videos = category ? loadLocalVideos().filter(v => v.category.toLowerCase() === category.toLowerCase()) : loadLocalVideos();
        renderAdminVideos(videos);
        showNotification('Switched to local storage mode for admin videos.', 'info');
        return;
      }
      showNotification('Error loading videos: ' + error.message, 'error');
    } finally {
      showLoading(false);
    }
  }

  function renderAdminVideos(videos) {
    if (!videosList) return;
    videosList.innerHTML = '';

    if (videos.length === 0) {
      videosList.innerHTML = '<p style="text-align: center; color: var(--muted-text);">No videos yet. Add your first video!</p>';
      return;
    }

    videos.forEach(video => {
      const item = document.createElement('div');
      item.className = 'video-admin-item';
      item.innerHTML = `
        <img src="${video.thumbnail}" alt="${video.title} thumbnail">
        <div class="video-admin-content">
          <h3>${video.title}</h3>
          <p class="video-admin-category">${video.category}</p>
          <p>${video.description.substring(0, 80)}...</p>
        </div>
        <div class="video-admin-actions">
          <button class="btn-edit" data-id="${video.id}" title="Edit">✏️ Edit</button>
          <button class="btn-delete" data-id="${video.id}" title="Delete">🗑️ Delete</button>
        </div>
      `;
      videosList.appendChild(item);
    });
  }

  if (videoForm) {
    videoForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const title = document.querySelector("#videoTitle").value.trim();
      const description = document.querySelector("#videoDescription").value.trim();
      const category = document.querySelector("#videoCategory").value;
      const url = document.querySelector("#videoUrl").value.trim();
      const thumbnail = document.querySelector("#videoThumbnail").value.trim();
      const videoFileInput = document.querySelector("#videoFile");
      const videoFile = videoFileInput ? videoFileInput.files[0] : null;

      if (!title || !description || !category || (!url && !videoFile)) {
        showNotification('Please fill all required fields and provide a video URL or upload a file', 'error');
        return;
      }

      try {
        showLoading(true);

        const useFileUpload = videoFile && videoFile.size > 0;
        if (isLocalFile || useFileUpload) {
          useLocalVideoData = true;
          const videos = loadLocalVideos();
          const resolvedUrl = useFileUpload ? await readFileAsDataURL(videoFile) : url;
          const defaultThumbnail = 'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=800&q=80';
          const finalThumbnail = thumbnail || defaultThumbnail;

          if (editingId) {
            const videoIndex = videos.findIndex(v => Number(v.id) === editingId);
            if (videoIndex !== -1) {
              videos[videoIndex] = {
                ...videos[videoIndex],
                title,
                description,
                category,
                url: resolvedUrl,
                thumbnail: finalThumbnail
              };
            }
          } else {
            const newId = videos.length > 0 ? Math.max(...videos.map(v => Number(v.id))) + 1 : 1;
            videos.push({
              id: newId,
              title,
              description,
              category,
              url: resolvedUrl,
              thumbnail: finalThumbnail
            });
          }

          saveLocalVideos(videos);
          showNotification(editingId ? 'Video updated successfully' : 'Video added successfully', 'success');
          videoForm.reset();
          editingId = null;
          formTitle.textContent = "Add New Video";
          cancelBtn.style.display = "none";
          loadAdminCategories();
          loadAdminVideos();
          if (homeVideosGrid) loadHomepageVideos();
          return;
        }

        const method = editingId ? 'PUT' : 'POST';
        const endpoint = editingId ? `api/videos/${editingId}` : 'api/videos';

        const response = await fetch(endpoint, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, description, category, url, thumbnail })
        });

        const data = await response.json();

        if (data.success) {
          showNotification(data.message, 'success');
          videoForm.reset();
          editingId = null;
          formTitle.textContent = "Add New Video";
          cancelBtn.style.display = "none";
          loadAdminCategories();
          loadAdminVideos();
        } else {
          showNotification(data.message || 'Error saving video', 'error');
        }
      } catch (error) {
        showNotification('Error: ' + error.message, 'error');
      } finally {
        showLoading(false);
      }
    });
  }

  if (videosList) {
    videosList.addEventListener('click', async (e) => {
      const button = e.target.closest('button');
      if (!button || !videosList.contains(button)) return;

      if (button.classList.contains('btn-edit')) {
        const videoId = parseInt(button.dataset.id);
        try {
          let video;
          if (useLocalVideoData) {
            video = loadLocalVideos().find(v => Number(v.id) === videoId);
          } else {
            const response = await fetch(`api/videos/${videoId}`);
            const data = await response.json();
            if (data.success) video = data.video;
          }

          if (video) {
            document.querySelector("#videoTitle").value = video.title;
            document.querySelector("#videoDescription").value = video.description;
            document.querySelector("#videoCategory").value = video.category;
            document.querySelector("#videoUrl").value = video.url;
            document.querySelector("#videoThumbnail").value = video.thumbnail;
            
            editingId = videoId;
            formTitle.textContent = "Edit Video";
            cancelBtn.style.display = "inline-block";
            videoForm.scrollIntoView({ behavior: 'smooth' });
          }
        } catch (error) {
          showNotification('Error loading video: ' + error.message, 'error');
        }
      } else if (button.classList.contains('btn-delete')) {
        const videoId = parseInt(button.dataset.id);
        if (confirm('Are you sure you want to delete this video?')) {
          try {
            showLoading(true);
            if (useLocalVideoData) {
              const videos = loadLocalVideos().filter(v => Number(v.id) !== videoId);
              saveLocalVideos(videos);
              showNotification('Video deleted successfully', 'success');
              loadAdminCategories();
              loadAdminVideos();
              if (homeVideosGrid) loadHomepageVideos();
              return;
            }

            const response = await fetch(`api/videos/${videoId}`, { method: 'DELETE' });
            const data = await response.json();

            if (data.success) {
              showNotification(data.message, 'success');
              loadAdminVideos();
            } else {
              showNotification(data.message || 'Error deleting video', 'error');
            }
          } catch (error) {
            showNotification('Error: ' + error.message, 'error');
          } finally {
            showLoading(false);
          }
        }
      }
    });
  }

  if (timetableForm) {
    timetableForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const day = document.querySelector('#timetableDay').value;
      const time = document.querySelector('#timetableTime').value.trim();
      const subject = document.querySelector('#timetableSubject').value.trim();
      const topic = document.querySelector('#timetableTopic').value.trim();

      if (!day || !time || !subject || !topic) {
        showNotification('Please fill out every timetable field.', 'error');
        return;
      }

      const entries = loadLocalTimetable();
      if (editingTimetableId) {
        const index = entries.findIndex(entry => Number(entry.id) === editingTimetableId);
        if (index !== -1) {
          entries[index] = { ...entries[index], day, time, subject, topic };
          showNotification('Timetable entry updated successfully.', 'success');
        }
      } else {
        const id = entries.length > 0 ? Math.max(...entries.map(entry => Number(entry.id))) + 1 : 1;
        entries.push({ id, day, time, subject, topic });
        showNotification('Timetable entry added successfully.', 'success');
      }

      saveLocalTimetable(entries);
      timetableForm.reset();
      editingTimetableId = null;
      timetableFormTitle.textContent = 'Add Timetable Entry';
      cancelTimetableBtn.style.display = 'none';
      loadAdminTimetable();
      loadIndexTimetable();
    });
  }

  if (timetableList) {
    timetableList.addEventListener('click', (e) => {
      const button = e.target.closest('button');
      if (!button || !timetableList.contains(button)) return;
      const entryId = parseInt(button.dataset.id);

      if (button.classList.contains('btn-edit')) {
        const entry = loadLocalTimetable().find(item => Number(item.id) === entryId);
        if (!entry) return;
        document.querySelector('#timetableDay').value = entry.day;
        document.querySelector('#timetableTime').value = entry.time;
        document.querySelector('#timetableSubject').value = entry.subject;
        document.querySelector('#timetableTopic').value = entry.topic;
        editingTimetableId = entryId;
        timetableFormTitle.textContent = 'Edit Timetable Entry';
        cancelTimetableBtn.style.display = 'inline-block';
        timetableForm.scrollIntoView({ behavior: 'smooth' });
      } else if (button.classList.contains('btn-delete')) {
        if (!confirm('Delete this timetable entry?')) return;
        const entries = loadLocalTimetable().filter(item => Number(item.id) !== entryId);
        saveLocalTimetable(entries);
        showNotification('Timetable entry deleted successfully.', 'success');
        loadAdminTimetable();
        loadIndexTimetable();
      }
    });
  }

  if (cancelTimetableBtn) {
    cancelTimetableBtn.addEventListener('click', () => {
      timetableForm.reset();
      editingTimetableId = null;
      timetableFormTitle.textContent = 'Add Timetable Entry';
      cancelTimetableBtn.style.display = 'none';
    });
  }

  if (syllabusForm) {
    syllabusForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.querySelector('#syllabusTitle').value.trim();
      const details = document.querySelector('#syllabusDetails').value.trim();

      if (!title || !details) {
        showNotification('Please fill out both syllabus title and details.', 'error');
        return;
      }

      const entries = loadLocalSyllabus();
      const items = parseSyllabusDetails(details);

      if (editingSyllabusId) {
        const index = entries.findIndex(entry => Number(entry.id) === editingSyllabusId);
        if (index !== -1) {
          entries[index] = { ...entries[index], title, items };
          showNotification('Syllabus topic updated successfully.', 'success');
        }
      } else {
        const id = entries.length > 0 ? Math.max(...entries.map(entry => Number(entry.id))) + 1 : 1;
        entries.push({ id, title, items });
        showNotification('Syllabus topic added successfully.', 'success');
      }

      saveLocalSyllabus(entries);
      syllabusForm.reset();
      editingSyllabusId = null;
      syllabusFormTitle.textContent = 'Add Syllabus Topic';
      cancelSyllabusBtn.style.display = 'none';
      loadAdminSyllabus();
      loadIndexSyllabus();
    });
  }

  if (syllabusList) {
    syllabusList.addEventListener('click', (e) => {
      const button = e.target.closest('button');
      if (!button || !syllabusList.contains(button)) return;
      const entryId = parseInt(button.dataset.id);

      if (button.classList.contains('btn-edit')) {
        const entry = loadLocalSyllabus().find(item => Number(item.id) === entryId);
        if (!entry) return;
        document.querySelector('#syllabusTitle').value = entry.title;
        document.querySelector('#syllabusDetails').value = entry.items.join('\n');
        editingSyllabusId = entryId;
        syllabusFormTitle.textContent = 'Edit Syllabus Topic';
        cancelSyllabusBtn.style.display = 'inline-block';
        syllabusForm.scrollIntoView({ behavior: 'smooth' });
      } else if (button.classList.contains('btn-delete')) {
        if (!confirm('Delete this syllabus topic?')) return;
        const entries = loadLocalSyllabus().filter(item => Number(item.id) !== entryId);
        saveLocalSyllabus(entries);
        showNotification('Syllabus topic deleted successfully.', 'success');
        loadAdminSyllabus();
        loadIndexSyllabus();
      }
    });
  }

  if (cancelSyllabusBtn) {
    cancelSyllabusBtn.addEventListener('click', () => {
      syllabusForm.reset();
      editingSyllabusId = null;
      syllabusFormTitle.textContent = 'Add Syllabus Topic';
      cancelSyllabusBtn.style.display = 'none';
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      videoForm.reset();
      editingId = null;
      formTitle.textContent = "Add New Video";
      cancelBtn.style.display = "none";
    });
  }

  if (adminCategoryFilter) {
    adminCategoryFilter.addEventListener('change', (e) => {
      loadAdminVideos(e.target.value);
    });
  }

  // Load admin data on admin page
  if (videoForm) {
    loadAdminCategories();
    loadAdminVideos();
    loadAdminTimetable();
    loadAdminSyllabus();
  }

  // ============ CONTACT FORM ============
  const contactForm = document.querySelector("#contactForm");
  const contactSuccessMessage = document.querySelector("#contactSuccessMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      contactForm.reset();
      if (contactSuccessMessage) {
        contactSuccessMessage.hidden = false;
        setTimeout(() => {
          contactSuccessMessage.hidden = true;
        }, 5000);
      }
      showNotification('Thank you! Your message has been sent.', 'success');
    });
  }

  console.log("✅ Ramesh Techie Initialized");
});

// ============ UTILITY FUNCTIONS ============
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    padding: 15px 20px;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    font-weight: 600;
    animation: slideIn 0.3s ease;
    max-width: 400px;
  `;

  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 4000);
}

function showLoading(show) {
  let loader = document.querySelector('.loader-overlay');
  if (show && !loader) {
    loader = document.createElement('div');
    loader.className = 'loader-overlay';
    loader.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(loader);
  } else if (!show && loader) {
    loader.remove();
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
