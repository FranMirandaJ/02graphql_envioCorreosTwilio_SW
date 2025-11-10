import { sendCustomMailToggleTask } from "../services/sendCustomMail.js";

const tasks = [
    { id: 1, name: "Tarea 1", completed: false },
    { id: 2, name: "Tarea 2", completed: false },
];

export const getAllTasks = () => {
    return tasks;
}

export const getTask = (id) => {
    const index = findIndexTask(id);
    if (index === -1) return null;
    return tasks[index];
}

export const findIndexTask = (id) => {
    if (!id) return -1;
    const idNumber = parseInt(id);
    if (isNaN(idNumber)) return -1;
    const index = tasks.findIndex(task => task.id === idNumber);
    return index;
}

export const createdTask = (name) => {
    const id = tasks.length + 1;
    const newTask = { id, name, completed: false };
    tasks.push(newTask);
    return newTask;
}

export const updateTask = (id, name, completed) => {
    const index = findIndexTask(id);
    if (index === -1) return null;

    const task = tasks[index];

    if (name !== undefined) {
        task.name = name;
    }

    if (completed !== undefined) {
        task.completed = completed;
    }

    return task;
}

export const toggleTaskCompleted = (id) => {
    const index = findIndexTask(id);
    if (index === -1) return null;
    tasks[index].completed = !tasks[index].completed;
    sendCustomMailToggleTask(["jaramira2001@gmail.com"], tasks[index]);
    return tasks[index];
}

export const deleteTask = (id) => {
    const index = findIndexTask(id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
}