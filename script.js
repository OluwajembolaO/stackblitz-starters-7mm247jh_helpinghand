document.getElementById('helpyForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('InputName').value,
    gender: document.getElementById('InputGender').value,
    language: document.getElementById('InputLanguage').value,
    living: document.getElementById('InputLiving').value,
    age: document.getElementById('InputAge').value,
    race: document.getElementById('InputRace').value,
    insurance: document.getElementById('InputInsurance').value,
    concerns: document.getElementById('InputConcerns').value,
    severity: document.getElementById('InputSeverity').value,
    timeline: document.getElementById('InputTimeline').value,
    services: document.getElementById('InputServices').value,
    preference: document.getElementById('InputPreference').value,
    provider: document.getElementById('InputProvider').value,
    availability: document.getElementById('InputAvailability').value,
    barriers: document.getElementById('InputBarriers').value,
    contact: document.getElementById('InputContact').value,
    comm: document.getElementById('InputComm').value,
    consent: document.getElementById('InputConsent').checked,
    extra: document.getElementById('InputExtra').value
  };

  let resultsHTML = '<strong>Form submitted successfully!</strong><br><br>';
  for (const [key, value] of Object.entries(formData)) {
    if (value) {
      resultsHTML += `<strong>${key.charAt(0).toUpperCase() + key.slice(1)}:</strong> ${value}<br>`;
    }
  }

  document.getElementById('resultsContent').innerHTML = resultsHTML;
  document.getElementById('formResults').style.display = 'block';
  document.getElementById('formResults').scrollIntoView({ behavior: 'smooth' });
});
