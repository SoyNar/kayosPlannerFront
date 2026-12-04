import { UserModel } from "../../../app/models/user-model";

export interface LoginModel {
    email: string;
    password: string;
}

export interface AuthResponse {
    token:string,
    user:UserModel
}