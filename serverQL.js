const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } =
require('@as-integrations/express5');

const app = express();

const typeDefs = `#graphql
type Student {
    id: ID!
    name: String!
}

type Query {
    students: [Student]
}
`;

const students = [
    {id: "1", name: "Manas"},
    {id: "2", name: "Rahul"}
];

const resolvers = {
    Query: {
        students: () => students
    }
};

async function start() {
    const server = new ApolloServer({typeDefs, resolvers});
    await server.start();

    app.use('/graphql', express.json(),
        expressMiddleware(server));

    app.listen(3000);
}

start();