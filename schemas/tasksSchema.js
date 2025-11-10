import { gql } from "apollo-server";

export const typeDefs = gql`
    """ Definicion del esquema para tareas """
    type Task {
        id: ID!
        name: String!
        completed: Boolean!
    }

    type Query {
        getAllTasks: [Task],
        getTask(id: ID!): Task
    }

    type Mutation {
        createdTask(name: String!): Task,
        updateTask(id: ID!, name: String, completed: Boolean): Task,
        deleteTask(id: ID!): Boolean,
        toggleTaskCompleted(id: ID!): Task,
    }
`;