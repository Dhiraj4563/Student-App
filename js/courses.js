document.addEventListener('DOMContentLoaded', async () => {
  // ---- Dummy data ----
  const courses = [
    {
      id: 'c1',
      title: 'JavaScript Basics',
      description: 'Learn variables, functions, and loops with hands-on examples.',
      duration: 45,
      image: 'images/js.jpeg'
    },
    {
      id: 'c2',
      title: 'CSS Fundamentals',
      description: 'Master the building blocks of the web.',
      duration: 60,
      image: 'images/css.jpeg'
    },
    {
      id: 'c3',
      title: 'React for Beginners',
      description: 'Build dynamic UIs using components and hooks.',
      duration: 90,
      image: 'images/html.jpeg'
    },
    {
      id: 'c4',
      title: 'Node.js Crash Course',
      description: 'Backend development with Express and APIs.',
      duration: 75,
      image: 'images/node.jpeg'
    }
  ];

  // ---- Local state helpers ----
  function loadState() {
    return JSON.parse(localStorage.getItem('learning_state'));
  }

  function saveState(st) {
    localStorage.setItem('learning_state', JSON.stringify(st));
  }

  // ---- Initialize State ----
  let state = loadState();
  if (!state) {
    state = { coursesProgress: {}, events: [], trainings: [], createdAt: Date.now() };
    courses.forEach(c => {
      state.coursesProgress[c.id] = {
        status: 'not_started',
        timeSpent: 0,
        quizScore: null,
        startedAt: null,
        completedAt: null
      };
    });

    // Seed some fake events
    state.events = [
      { courseTitle: 'JavaScript Basics', time: Date.now() - 86400000 },
      { courseTitle: 'HTML & CSS Fundamentals', time: Date.now() - 43200000 }
    ];
    saveState(state);
  } else {
    // Add missing courses if any
    courses.forEach(c => {
      if (!state.coursesProgress[c.id]) {
        state.coursesProgress[c.id] = {
          status: 'not_started',
          timeSpent: 0,
          quizScore: null,
          startedAt: null,
          completedAt: null
        };
      }
    });
    saveState(state);
  }

  // ---- DOM elements ----
  const grid = document.getElementById('coursesGrid');
  const timelineEl = document.getElementById('timeline');
  const completedCountEl = document.getElementById('completedCount');
  const totalCountEl = document.getElementById('totalCount');
  const timeSpentEl = document.getElementById('timeSpent');
  const totalDurationEl = document.getElementById('totalDuration');
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');

  // ---- UI Update Functions ----
  function updateIndicators() {
    const total = courses.length;
    const completed = Object.values(state.coursesProgress).filter(p => p.status === 'completed').length;
    const totalMinutes = courses.reduce((s, c) => s + c.duration, 0);
    const spentMinutes = Math.round(Object.values(state.coursesProgress).reduce((s, p) => s + (p.timeSpent / 60), 0));

    completedCountEl.textContent = completed;
    totalCountEl.textContent = total;
    timeSpentEl.textContent = `${spentMinutes}m`;
    totalDurationEl.textContent = `${totalMinutes}m`;

    const percent = Math.round((completed / total) * 100) || 0;
    progressFill.style.width = percent + '%';
    progressText.textContent = percent + '%';
  }

  function renderTimeline() {
    timelineEl.innerHTML = '';
    const events = state.events || [];
    if (events.length === 0) {
      timelineEl.innerHTML = '<div class="timeline-item">No events yet</div>';
      return;
    }
    events.slice().reverse().forEach(ev => {
      const d = new Date(ev.time);
      const node = document.createElement('div');
      node.className = 'timeline-item';
      node.innerHTML = `<strong>${ev.courseTitle}</strong><div>${d.toLocaleString()}</div>`;
      timelineEl.appendChild(node);
    });
  }

  function renderCourses(filter = '') {
    grid.innerHTML = '';
    const q = filter.trim().toLowerCase();
    courses
      .filter(c => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
      .forEach(c => {
        const p = state.coursesProgress[c.id];
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
          <img src="${c.image}" alt="${c.title}" onerror="this.onerror=null;this.src='images/course-placeholder.png'">
          <div class="course-body">
            <div>
              <div class="course-title">${c.title}</div>
              <div class="course-desc">${c.description}</div>
            </div>
            <div class="course-meta">
              <div>${c.duration} min</div>
              <div class="course-actions">
                <button class="btn small" data-id="${c.id}" data-action="open">Open</button>
                <button class="btn small outline" data-id="${c.id}" data-action="start">
                  ${p.status === 'in_progress' ? 'Resume' : p.status === 'completed' ? 'Restart' : 'Start'}
                </button>
              </div>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });

    // Attach listeners
    grid.querySelectorAll('button[data-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.dataset.id;
        const action = btn.dataset.action;
        if (action === 'open') {
          alert(`Opening course: ${courses.find(c => c.id === id).title}`);
        } else if (action === 'start') {
          const course = courses.find(c => c.id === id);
          state.coursesProgress[id].status = 'in_progress';
          state.coursesProgress[id].startedAt = state.coursesProgress[id].startedAt || Date.now();
          state.events.push({ courseTitle: course.title, time: Date.now() });
          saveState(state);
          updateIndicators();
          renderTimeline();
          renderCourses(filter);
        }
      });
    });
  }

  // ---- Search ----
  document.getElementById('searchInput')?.addEventListener('input', (e) => renderCourses(e.target.value));

  // ---- Initial Renders ----
  updateIndicators();
  renderTimeline();
  renderCourses();
});
