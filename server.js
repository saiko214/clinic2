// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 1. MongoDB-ге қосылу
// Compass-тағы "Connect" батырмасын басып, Connection String-ті көшіріп ал.
// Әдетте 'mongodb://localhost:27017/dentalDB' сияқты болады.
mongoose.connect('mongodb://localhost:27017/dentalDB')
    .then(() => console.log("MongoDB-ге сәтті қосылдық!"))
    .catch(err => console.error("MongoDB қосылу қатесі:", err));

// 2. Пациент схемасын құру
const appointmentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    doctor: { type: String, required: true },
    date: { type: Date, required: true }, // Дата форматын Date еттік
    status: { type: String, default: "Жаңа" }
}, { timestamps: true }); // Қашан жасалғанын көрсету үшін

const Appointment = mongoose.model('Appointment', appointmentSchema);

// 3. Сайттан дерек қабылдау (API Endpoint)
app.post('/api/book', async (req, res) => {
    try {
        const newAppointment = new Appointment(req.body);
        await newAppointment.save();
        res.status(200).send({ message: "Жазылуыңыз сәтті сақталды!" });
    } catch (err) {
        console.error("Дерек сақтау қатесі:", err);
        res.status(500).send({ message: "Деректерді сақтау кезінде қате шықты", error: err.message });
    }
});

// 4. Клиника үшін барлық тізімді шығару (API Endpoint)
app.get('/api/admin', async (req, res) => {
    try {
        const allAppointments = await Appointment.find().sort({ date: -1 }); // Дата бойынша жаңадан ескіге қарай сұрыптау
        res.json(allAppointments);
    } catch (err) {
        console.error("Деректерді алу қатесі:", err);
        res.status(500).send({ message: "Деректерді алу кезінде қате шықты", error: err.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер ${PORT} портта қосулы`));