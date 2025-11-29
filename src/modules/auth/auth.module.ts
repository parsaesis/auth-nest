import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Userentity } from "../user/entities/user.entities";
import { OTPEntity } from "../user/entities/otp.entity";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtService } from "@nestjs/jwt";

@Module({
    imports: [TypeOrmModule.forFeature([Userentity, OTPEntity])],
    controllers: [AuthController],
    providers: [AuthService, JwtService],
    exports: [AuthService, JwtService, TypeOrmModule],
})
export class AuthModule { }