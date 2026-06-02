import UserUseCase from "./User.useCase";
import {ForbiddenException, ServerError} from "../../shared/exceptions";

export default class UserLoginUseCase extends UserUseCase {
    async execute(email: string, password: string) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) throw new ForbiddenException("Credenciales incorrectas");
        
        let isPasswordValid
        try {
            isPasswordValid = await this.hashingStrategy.compare(password, user.password)
        } catch (e) {
            throw new ServerError("Error al verificar contraseña")
        }

        if (!isPasswordValid) throw new ForbiddenException("Credenciales incorrectas");

        return user.toJSON()
    }
}