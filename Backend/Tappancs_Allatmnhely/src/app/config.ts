import dotenv from "dotenv";

dotenv.config();

class Config {
    constructor() {
        return {
            host: process.env.HOST,
            user: process.env.USER,
            password: process.env.PASSWORD,
            database: process.env.NAME
        }
    }
}

const dbConnection: Config = new Config();

export default dbConnection;

export const Port=process.env.PORT;