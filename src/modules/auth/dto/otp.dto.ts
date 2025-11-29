import { IsMobilePhone, IsString, Length } from "class-validator";

export class SendOtpDto {
    @IsMobilePhone('fa-IR', {}, {message: "شماره موبایل وارد شده اشتباه می باشد"})
    mobile: string;
}

export class CheckOtpDto {
    @IsMobilePhone('fa-IR', {}, {message: "موبایل وارد شده نادرست می باشد"})
    mobile: string;
    @IsString()
    @Length(5, 5, { message: "کد وارد شده نادرست می باشد"})
    code: string;
}