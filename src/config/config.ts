import { registerAs } from '@nestjs/config';

export enum ConfifKeys {
    App = "App",
    DB = "DB",
    JWT = "JWT"
}

const AppConfig = registerAs(ConfifKeys.App, () => ({
    port : 3000,
}))

const JWtConfig = registerAs(ConfifKeys.JWT, () => ({
    accesTokenSecret: "47336445444add45as4d6ew54fas",
    RefreshTokenSecret: "5424262875429426245as2c2464a55",
}))
const DBConfig = registerAs(ConfifKeys.DB, () => ({
    port : 5432,
    host: "localhost",
    username: "postgres",
    password : "123456",
    Database: "auth-otp",
}))

export const Coniguration = [AppConfig, DBConfig, JWtConfig]