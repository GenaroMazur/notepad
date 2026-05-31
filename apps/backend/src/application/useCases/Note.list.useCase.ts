import NoteUseCase from "./Note.useCase";

export default class NoteListUseCase extends NoteUseCase {
    async execute(userId: string) {
        return await this.noteRepository.findByUserId(userId)
    }
}