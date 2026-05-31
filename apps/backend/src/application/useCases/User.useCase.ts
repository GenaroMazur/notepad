import UserRepositoryInterface from "../../domain/interface/UserRepository.interface";

export default abstract class UserUseCase {
    constructor(protected readonly userRepository: UserRepositoryInterface) {
    }
}