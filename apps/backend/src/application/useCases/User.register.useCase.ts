import UserUseCase from "./User.useCase";
import RegisterUserDto from "../dtos/RegisterUser.dto";
import {BadRequestException} from "../../shared/exceptions";
import User, {UserEmail, UserPassword} from "../../domain/entity/User";

export default class UserRegisterUseCase extends UserUseCase {
    async execute(registerUserDto: RegisterUserDto) {
        const user = new User({
            email: UserEmail.create(registerUserDto.email),
            password: UserPassword.create(registerUserDto.password),
        })

        if (await this.userRepository.findByEmail(registerUserDto.email)) throw new BadRequestException("El correo ya existe");

        user.password = UserPassword.fromHash(await this.hashingStrategy.hash(user.password))

        return (await this.userRepository.save(user)).toJSON();
    }
}