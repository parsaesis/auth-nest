import { Module } from "@nestjs/common";
import { UserService } from "./user.service";
import { UserController } from "./user.controller";
import { AuthModule } from "../auth/auth.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Userentity } from "./entities/user.entities";

@Module({
    imports: [AuthModule, TypeOrmModule.forFeature([Userentity])],
    controllers: [UserController],
    providers: [UserService],
})
export class UserModule { }