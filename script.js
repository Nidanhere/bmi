const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');
const resultDiv = document.getElementById('bmiResult');
const btn = document.getElementById('calculateBtn');

// If a BMI was stored before, show it
if(localStorage.getItem('lastBMI')) {
    resultDiv.innerHTML = localStorage.getItem('lastBMI');
}

// Calculate BMI on button click
btn.addEventListener('click', () => {
    const height = parseFloat(heightInput.value);
    const weight = parseFloat(weightInput.value);

    if (!height || !weight) {
        alert('Please enter valid height and weight!');
        return;
    }

    const bmi = (weight / ((height/100) ** 2)).toFixed(1);

    let category = '';
    let color = '';

    if(bmi < 18.5) { category = 'Underweight'; color = '#03A9F4'; }
    else if(bmi < 25) { category = 'Normal weight'; color = '#4CAF50'; }
    else if(bmi < 30) { category = 'Overweight'; color = '#FF9800'; }
    else { category = 'Obese'; color = '#F44336'; }

    const output = `Your BMI is <strong>${bmi}</strong> — ${category}`;
    resultDiv.innerHTML = output;
    resultDiv.style.color = color;


    // Save to localStorage
    localStorage.setItem('lastBMI', output);
});

