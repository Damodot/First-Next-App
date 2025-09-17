import { userModel } from "../database/model/user.model"
import jsonwebtoken from "jsonwebtoken";

export const userResolvers = {
    Query: {
        users: async () => {
            try {
                const allUsers = await userModel.find()
                return allUsers
            } catch (error) {
                if (error instanceof Error) {
                    throw new Error(error?.message)
                }
            }
        },
        oneUser: async (_: any, { id }: { id: string }) => {
            try {
                const existingUser = await userModel.findById(id);
                if (!existingUser) {
                    throw new Error("User not found");
                }
                return existingUser;
            } catch (error: unknown) {
                if (error instanceof Error) {
                    throw new Error(error?.message);
                }
            }
        }
    },
    Mutation: {
        createUser: async (_: any, { username, email, password }: { username: string, email: string, password: string }) => {
            try {
                if (!username || !email || !password) {
                    throw new Error("All fields are required");
                }
                const newUser = await userModel.create({ username, email, password });
                return newUser;
            } catch (error: unknown) {
                if (error instanceof Error) {
                    throw new Error(error?.message);
                }
            }
        },
        loginUser: async (_: any, { email, password }: { email: string, password: string }) => {
            try {
                if (!email || !password) {
                    throw new Error("All fields are required");
                }
                const existingUser = await userModel.findOne({ email, password });
                if (!existingUser) {
                    throw new Error("Invalid credentials");
                }
                const token = await jsonwebtoken.sign({ email: existingUser.email }, "secretkey")
                return {user: existingUser, token};
            } catch (error: unknown) {
                if (error instanceof Error) {
                    throw new Error(error?.message);
                }
            }
        }
    }
}