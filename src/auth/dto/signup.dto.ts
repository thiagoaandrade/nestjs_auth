import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator"

export class SignupDto {
    @IsNotEmpty({message: "The email field cannot be empty"})
    @IsString()
    @IsEmail({},{message: "Please enter a valid email "})
    email: string

    @IsNotEmpty({message: "The username field cannot be empty"})
    @IsString()
    @MinLength(3, {message: "Username must be more than 3 characters"})
    username: string

    @IsNotEmpty({message: "The password field cannot be empty"})
    @IsString()
    @MinLength(6, {message: "Password must be longer than 6 characters"})
    password: string
}
