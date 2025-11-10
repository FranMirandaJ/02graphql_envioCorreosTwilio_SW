import { ApolloServer } from "apollo-server";
import { typeDefs } from "./schemas/tasksSchema.js";
import { resolvers } from "./controllers/taskController.js";

const server = new ApolloServer({
    typeDefs,
    resolvers,
});

server.listen().then(({ url }) => {
    console.log(`Server ready at ${url}`);
});


