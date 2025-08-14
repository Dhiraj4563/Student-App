document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'lp_state_v1';
  const modal = document.getElementById('editModal');

  // Load profile from storage or set defaults
  let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  if (!state.user) {
    state.user = {
      name: "John Doe",
      email: "john@example.com",
      avatar: "images/profile.jpg"
    };
    saveState();
  }
  renderProfile();

  // Fill stats
  updateStats();

  // Edit profile click
  document.getElementById('editProfile').addEventListener('click', () => {
    document.getElementById('editName').value = state.user.name;
    document.getElementById('editEmail').value = state.user.email;
    document.getElementById('editAvatar').value = state.user.avatar;
    modal.classList.remove('hide');
  });

  // Save profile
  document.getElementById('saveProfile').addEventListener('click', () => {
    state.user.name = document.getElementById('editName').value;
    state.user.email = document.getElementById('editEmail').value;
    state.user.avatar = document.getElementById('editAvatar').value;
    saveState();
    renderProfile();
    modal.classList.add('hide');
  });

  // Cancel edit
  document.getElementById('cancelEdit').addEventListener('click', () => {
    modal.classList.add('hide');
  });

  function renderProfile() {
    document.getElementById('userName').textContent = state.user.name;
    document.getElementById('userEmail').textContent = state.user.email;
    document.getElementById('userAvatar').src = state.user.avatar;
  }

  function updateStats() {
    let completed = 0, timeSpent = 0, totalScore = 0, quizCount = 0;
    if (state.courses) {
      for (let id in state.courses) {
        const c = state.courses[id];
        if (c.done) completed++;
        if (c.timeSpent) timeSpent += c.timeSpent;
        if (c.quizScore !== undefined) {
          totalScore += c.quizScore;
          quizCount++;
        }
      }
    }
    document.getElementById('pCompleted').textContent = completed;
    document.getElementById('pTime').textContent = `${Math.round(timeSpent / 60)}m`;
    document.getElementById('pAvg').textContent = quizCount ? `${Math.round(totalScore / quizCount)}%` : "0%";
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
});
