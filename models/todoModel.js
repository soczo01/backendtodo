const db = require("../config/db");

exports.getAllTodos = (req, res) => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM todos", (err, results) => {
            if (err) {
                console.error("Hiba a todos lekérdezésekor:", err);
                return reject("Hiba a todos lekérdezésekor");
            }
            else resolve(results);
        });
    });
};

exports.getTodoById = (id) => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM todos WHERE id = ?", [id], (err, results) => {
            if (err) {
                console.error("Hiba a todo lekérdezésekor:", err);
                return reject("Hiba a todo lekérdezésekor");
            }
            else resolve(results[0]);
        });
    });
};

exports.createTodo = (data) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO todos (title, description, priority) VALUES (?, ?, ?)";
        db.query(sql, [data.title, data.description, data.priority], (err, results) => {
            if (err) {
                console.error("Hiba a todo létrehozásakor:", err);
                return reject("Hiba a todo létrehozásakor");
            }
            else resolve({ id: results.insertId, ...data})
        });
    });
};


exports.updateTodo = (id, data) => {
    return new Promise((resolve, reject) => {
        const sql = "UPDATE todos SET title = ?, description = ?, priority = ? WHERE id = ?";
        db.query(sql, [data.title, data.description, data.priority, id], (err, results) => {
            if (err) {
                console.error("Hiba a todo frissítésekor:", err);
                return reject("Hiba a todo frissítésekor");
            }
            else resolve({ id, ...data });
        });
    });
};

exports.deleteTodo = (id) => {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM todos WHERE id = ?", [id], (err, results) => {
            if (err) {
                console.error("Hiba a todo törlésekor:", err);
                return reject("Hiba a todo törlésekor");
            }
            resolve({ id });
        });
    });
};
