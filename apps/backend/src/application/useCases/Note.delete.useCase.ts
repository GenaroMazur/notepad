import NoteUseCase from "./Note.useCase";

export default class NoteDeleteUseCase extends NoteUseCase {
    async execute(noteId: string, userId: string) {
        const note = await this.noteRepository.findById(noteId);
        if (!note) return;
        if (note.userId !== userId) return;

        await this.noteRepository.delete(note);
    }
}