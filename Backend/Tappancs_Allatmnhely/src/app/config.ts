import dotenv from "dotenv";

dotenv.config();

class Config {
    public readonly secret: string | undefined;
    public readonly database: any;
    public readonly port: string | undefined;
    constructor() {
        this.database = {
            host: process.env.HOST,
            user: process.env.USER,
            password: process.env.PASSWORD,
            database: process.env.NAME
        }
        this.secret = process.env.JSONWEBTOKEN;
        this.port = process.env.PORT
    }
}

const config: Config = new Config();

export default config;