// script.js

// Booking беті ашылғанда орындалатын функция
window.onload = () => {
    // URL-ден дәрігер атын алу
    const urlParams = new URLSearchParams(window.location.search);
    const doctorName = urlParams.get('doctor');
    
    // Егер дәрігер аты URL-да болса, select-ке автоматты түрде қою
    if (doctorName) {
        const doctorSelect = document.getElementById('doctorSelect');
        // Option ішіндегі value дәрігердің атына сәйкес келуі керек
        if (doctorSelect) {
            doctorSelect.value = doctorName;
        }
    }
};

// Формадан деректерді жіберу функциясы
async function sendData() {
    const patientData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        doctor: document.getElementById('doctorSelect').value,
        date: document.getElementById('date').value
    };

    // Деректерді валидациялау (егер толық толтырылмаса)
    if (!patientData.name || !patientData.phone || !patientData.doctor || !patientData.date) {
        alert("Барлық өрістерді толтырыңыз!");
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/api/book', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patientData)
        });

        if (response.ok) {
            alert("Сіз сәтті жазылдыңыз! Оператор сізбен жақын арада байланысады.");
            window.location.href = "index.html"; // Басты бетке қайта бағыттау
        } else {
            alert("Деректерді жіберу кезінде қате болды.");
        }
    } catch (error) {
        console.error("Fetch Error:", error);
        alert("Сервермен байланыс кезінде қате болды.");
    }
}