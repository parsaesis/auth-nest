import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto, SignupDto } from "./dto/basic.dto";
import { CheckOtpDto, SendOtpDto } from "./dto/otp.dto";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post("/send-otp")
    sendOtp(@Body() otpDto: SendOtpDto) {
        return this.authService.SendOtp(otpDto);
    }

    @Post("/check-otp")
    checkOtp(@Body() otpDto: CheckOtpDto) {
        return this.authService.checkOtp(otpDto);
    }

    @Post("/signup")
    signup(@Body() signupDto: SignupDto) {
        return this.authService.signup(signupDto);
    }

    @Post("/login")
    login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }
}