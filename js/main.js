// ...existing code...
function resultChecker() {

    // read raw input strings first
    const englishStr = document.getElementById('english').value;
    const mathsStr = document.getElementById('maths').value;
    const physicsStr = document.getElementById('physics').value;
    const chemistryStr = document.getElementById('chemistry').value;
    const computerStr = document.getElementById('computer').value;

    // empty-field check using strings
    if (englishStr.trim() === '' || mathsStr.trim() === '' || physicsStr.trim() === '' || chemistryStr.trim() === '' || computerStr.trim() === '') {
        alert('Please fill in all grades before checking results.');
        if (document.getElementById('gradeValue')) document.getElementById('gradeValue').textContent = '';
        if (document.getElementById('total')) document.getElementById('total').textContent = '';
        if (document.getElementById('average')) document.getElementById('average').textContent = '';
        return;
    }

    // convert to numbers
    const english = Number(englishStr);
    const maths = Number(mathsStr);
    const physics = Number(physicsStr);
    const chemistry = Number(chemistryStr);
    const computer = Number(computerStr);

    // validate numeric range 0-100
    const scores = [english, maths, physics, chemistry, computer];
    if (scores.some(n => Number.isNaN(n) || n < 0 || n > 100)) {
        alert('Please enter valid numeric grades between 0 and 100 for all subjects.');
        return;
    }

    // compute total and average
    const totalScore = scores.reduce((s, v) => s + v, 0);
    const averageScore = Math.round((totalScore / scores.length) * 100) / 100;

    // determine grade
    const gradeEl = document.getElementById('gradeValue');
    if (averageScore >= 70) gradeEl.textContent = 'A';
    else if (averageScore >= 60) gradeEl.textContent = 'B';
    else if (averageScore >= 50) gradeEl.textContent = 'C';
    else if (averageScore >= 40) gradeEl.textContent = 'D';
    else if (averageScore >= 35) gradeEl.textContent = 'E';
    else gradeEl.textContent = 'F';

    document.getElementById('total').textContent = totalScore;
    document.getElementById('average').textContent = averageScore;


    // validate and clamp while user types; alert on invalid (<0 or >100)
    document.addEventListener('DOMContentLoaded', () => {
        const ids = ['english', 'maths', 'physics', 'chemistry', 'computer'];
        ids.forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            // ensure inputs have min/max attributes (helps browsers)
            el.setAttribute('min', '0');
            el.setAttribute('max', '100');

            el.addEventListener('input', () => {
                if (el.value === '') return;
                const n = Number(el.value);
                if (Number.isNaN(n)) {
                    el.value = '';
                    return;
                }
                if (n < 0) {
                    alert('Score cannot be negative. Value reset to 0.');
                    el.value = '0';
                } else if (n > 100) {
                    alert('Score cannot exceed 100. Value reset to 100.');
                    el.value = '100';
                }
            });
        });
    });
}