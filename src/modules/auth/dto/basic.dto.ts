import { IsEmail, IsMobilePhone, IsString, Length } from "class-validator";
import { ConfirmedPassword, } from "src/common/decorators/password.decorator";

export class SignupDto {
    @IsString()
    first_name: string;

    @IsString()
    last_name: string;

    @IsString()
    @IsMobilePhone("fa-IR", {}, {message: "شماره تماس باید برای ایران باشد"})
    mobile: string;

    @IsString()
    @IsEmail({ host_whitelist: ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"] }, {
        message: "ایمیل شما نادرست می باشد"
    })
    email: string;

    @IsString()
    @Length(6, 20, {
        message: "رمز شما نادرست می باشد"
    })
    password: string;

    @IsString()
    @ConfirmedPassword("password")
    confirmed_password: string;
}

export class LoginDto {
    @IsString()
    @IsEmail({host_whitelist: ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"] }, {
        message: "ایمیل نادرست است"
    })
    email: string;

    @IsString()
    @Length(6, 20, {
        message: "رمز شما نادرست می باشد"
    })
    password: string;
    
}