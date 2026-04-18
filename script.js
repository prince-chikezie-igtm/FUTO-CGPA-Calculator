function addCourse() {
  const div = document.createElement('div');
  div.innerHTML = `
    <input type="text" placeholder="Course Code" class="code">
    <input type="number" placeholder="Unit" class="unit" min="1" max="6">
    <input type="number" placeholder="Score" class="score" min="0" max="100">
  `;
  document.getElementById('courses').appendChild(div);
}

function getGrade(score) {
  if (score >= 70) return 5.0;
  if (score >= 60) return 4.0;
  if (score >= 50) return 3.0;
  if (score >= 45) return 2.0;
  if (score >= 40) return 1.0;
  return 0.0;
}

function calculateCGPA() {
  const units = document.querySelectorAll('.unit');
  const scores = document.querySelectorAll('.score');
  let totalUnits = 0, totalPoints = 0;

  for (let i = 0; i < units.length; i++) {
    const unit = parseFloat(units[i].value) || 0;
    const score = parseFloat(scores[i].value) || 0;
    const grade = getGrade(score);
    totalUnits += unit;
    totalPoints += unit * grade;
  }

  const cgpa = totalUnits? (totalPoints / totalUnits).toFixed(2) : 0.00;
  document.getElementById('result').innerText = `Your CGPA: ${cgpa} / 5.00`;
}

// Add first course by default
addCourse();
