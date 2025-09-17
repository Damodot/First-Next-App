export const userTypeDefs = `
    type User {
    id: ID!
    email: String!
    password: String!
    username: String!
    }

    type Query {
        users: [User!]!
        oneUser(id: ID!): User!
    }

    type authUser {
    user: User!
    token: String!
    }


    type Mutation {
        createUser(username:String!, email:String!, password: String!): User!
        loginUser(email: String!, password: String!): authUser!
    }
    `