import UserRepositoryInterface from "../../domain/interface/UserRepository.interface";
import HashingStrategy from "../../domain/interface/HashingStrategy.interface";

export default abstract class UserUseCase {
    constructor(protected readonly userRepository: UserRepositoryInterface, protected readonly hashingStrategy: HashingStrategy) {
    }
}