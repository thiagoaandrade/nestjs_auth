import { IsEmail, IsNotEmpty } from "class-validator";

export class resendEmailDto{
    @IsNotEmpty({message: "The email field cannot be empty"})
    @IsEmail({}, {message: "Please enter a valid email"})
    email: string
}