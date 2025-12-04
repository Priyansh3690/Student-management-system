import express from 'express';

const app = express();
const port = 3000;

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let data = [];

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));
// app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "../", "public", "index.html"));
});

app.post('/insert', (req, res) => {
    const { name, email, mn, course, gender } = req.body;
    data.push({
        id: data.length + 1,
        name: name,
        email: email,
        mn: mn,
        course: course,
        gender: gender
    });
    res.json({ success: true });
});

app.get('/fetch', (req, res) => {
    res.json({ success: true, data: data });

});

app.post('/delete', (req, res) => {
    const { ID } = req.body;
    const id = parseInt(ID);
    if (isNaN(id)) {
        return res.json({ success: false, message: "Invalid ID" });
    }
    data = data.filter(student => student.id !== id);
    res.json({ success: true });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});