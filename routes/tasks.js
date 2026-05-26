//2 library express
var express = require('express');
var router = express.Router();

router.get('/', (req, res) => {
    var htmlResponse = '<h1>Tasks Page</h1>';

    res.send(htmlResponse);
})

var tasks = [
    {
        "id": "T001",
        "tasks": "UTS",
        "priority": 10
    },
    {
        "id": "T002",
        "task": "Final Project",
        "priority": 7
    },
    {
        "id": "T003",
        "task": "Forum",
        "priority": 4
    }
]

// Send semua tasks yang ada
router.get('/getAllTasks', (req, res) => {
    res.send(tasks);
});

// Request 1 data pake query
// /tasks/data?id=T002
router.get('/data', (req, res) => {
    var id = req.query.id;

    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id == id) {
            res.send(tasks[i]);
            return;
        }
    }
    res.send('Data Not Found');
});

router.get('/data/:id', (req, res) => {
    var id = req.params.id;

    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id == id) {
            res.send(tasks[i]);
            return;
        }
    }
    res.send('Data Not Found');
});

router.post('/newTask', (req, res) => {
    tasks.push(req.body);
    res.send('Task Added Successfully');
})

module.exports = router;