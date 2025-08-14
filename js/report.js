document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'lp_state_v1';
  let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

  // Show user avatar in navbar if available
  if (state.user?.avatar) {
    document.getElementById('navAvatar').src = state.user.avatar;
  }

  // Stats calculation
  let total = 0, completed = 0, totalScore = 0, quizCount = 0;
  let courses = state.courses || {};

  const reportBody = document.getElementById('reportBody');
  reportBody.innerHTML = ''; // clear

  for (let courseId in courses) {
    total++;
    const c = courses[courseId];
    let completedOn = c.doneDate || '-';
    if (c.done) completed++;

    if (typeof c.quizScore === 'number') {
      totalScore += c.quizScore;
      quizCount++;
    }

    // Build row
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.title || 'Untitled'}</td>
      <td>${completedOn}</td>
      <td>${Math.round((c.timeSpent || 0) / 60)}</td>
      <td>${c.quizScore !== undefined ? c.quizScore + '%' : '-'}</td>
    `;
    reportBody.appendChild(tr);
  }

  // Fill summary
  document.getElementById('rTotal').textContent = total;
  document.getElementById('rCompleted').textContent = completed;
  document.getElementById('rAvgScore').textContent = quizCount ? `${Math.round(totalScore / quizCount)}%` : '0%';

  // Search filter
  document.getElementById('searchReport').addEventListener('input', e => {
    const term = e.target.value.toLowerCase();
    [...reportBody.querySelectorAll('tr')].forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(term) ? '' : 'none';
    });
  });
});
