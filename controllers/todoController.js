const todoModel = require("../models/todoModel");

exports.getAllTodos = async (req, res) => {
    try {
        const todos = await todoModel.getAllTodos();
        res.status(200).json(todos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Szerverhiba" });
    }
};

exports.getTodoById = async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await todoModel.getTodoById(id);
        res.status(200).json(todo);

         if (!todo) {
        return res.status(404).json({ message: "A teendő nem letezik" });      
        }
        res.status(200).json(todo);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Szerverhiba" });
    }
};


exports.createTodo = async (req, res) => {
    try {
        const { title, description, priority } = req.body;
        if (!title) {
            return res.status(400).json({ message: "A title mező kötelező" });
        }
        const newTodo = await todoModel.createTodo({ title, description, priority: priority || 'középső' });
        res.status(201).json(newTodo);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Szerverhiba" });
    }
};


exports.updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, priority } = req.body;
        if (!title) {
            return res.status(400).json({ message: "A title mező kötelező" });
        }
        const updatedTodo = await todoModel.updateTodo(id, { title, description, priority: priority || 'középső' });
        res.status(200).json(updatedTodo);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Szerverhiba" });
    }
};

exports.deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        await todoModel.deleteTodo(id);
        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Szerverhiba" });
    }
};
