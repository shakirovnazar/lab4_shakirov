const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));



app.get('/', (req, res) => {
    res.render('index', { tasks: tasks });
});

app.post('/add', (req, res) => {
    const newTaskText = req.body.task;
    if (newTaskText) {
        tasks.push({ id: Date.now(), text: newTaskText });
    }
    res.redirect('/');
});

app.post('/delete', (req, res) => {
    const taskId = parseInt(req.body.id);
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});