import {NoteRepositoryInterface} from "../../domain/interface/NoteRepository.interface";

export default abstract class NoteUseCase {
    constructor(protected readonly noteRepository: NoteRepositoryInterface) {
    }
}