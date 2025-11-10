import * as taskModel from "../models/tasksModel.js";

export const resolvers = {
    Query: {
        getAllTasks: () => taskModel.getAllTasks(),
        getTask: (_, {id}) => taskModel.getTask(id),
    },
    Mutation: {
        createdTask: (_, {name}) => taskModel.createdTask(name),
        updateTask: (_, {id, name, completed}) => taskModel.updateTask(id, name, completed),
        deleteTask: (_, {id}) => taskModel.deleteTask(id),
        toggleTaskCompleted: (_, {id}) => taskModel.toggleTaskCompleted(id),
    }
};