document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'lp_state_v1';
  let state = JSON.parse(localStorage.getItem(STORAGE_KEY));

  // Dummy data if no saved state
  if (!state || !state.courses) {
    state = {
      user: { name: "John Doe", avatar: "images/profile.jpg" },
      courses: {
        c1: { title: "HTML Basics", progress: 80, timeSpent: 3600, quizScore: 85 },
        c2: { title: "CSS Fundamentals", progress: 45, timeSpent: 1800, quizScore: null },
        c3: { title: "JavaScript for Beginners", progress: 20, timeSpent: 900, quizScore: null },
        c4: { title: "Responsive Web Design", progress: 100, timeSpent: 4200, quizScore: 92 }
      }
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // Update avatar in navbar
  if (state.user?.avatar) {
    document.getElementById('navAvatar').src = state.user.avatar;
  }

  const listEl = document.getElementById('trainingList');
  const renderList = (filter = '') => {
    listEl.innerHTML = '';
    Object.values(state.courses)
      .filter(c => c.title.toLowerCase().includes(filter))
      .forEach(c => {
        const card = document.createElement('div');
        card.className = 'training-card';
        card.innerHTML = `
          <h3>${c.title}</h3>
          <p>Time Spent: ${Math.round(c.timeSpent / 60)} min</p>
          <p>Quiz Score: ${c.quizScore !== null ? c.quizScore + '%' : '-'}</p>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${c.progress}%;"></div>
          </div>
          <button>Continue</button>
        `;
        listEl.appendChild(card);
      });
  };

  renderList();

  // Search filter
  document.getElementById('searchTraining').addEventListener('input', e => {
    renderList(e.target.value.toLowerCase());
  });
});
