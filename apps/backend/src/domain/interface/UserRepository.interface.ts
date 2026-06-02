import RepositoryInterface from "../../shared/interfaces/Repository.interface";
import User from "../entity/User";

export default interface UserRepositoryInterface extends RepositoryInterface<User> {
    findByEmail(email: string): Promise<User | null>;
}