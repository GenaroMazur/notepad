import NoteUseCase from "./Note.useCase";
import {ForbiddenException, NotFoundException} from "../../shared/exceptions";

export default class NoteDetailUseCase extends NoteUseCase {
    async execute(noteId: string, userId: string) {
        const note = await this.noteRepository.findById(noteId);

        if (!note) throw new NotFoundException("La nota no existe");
        if (note.userId !== userId) throw new ForbiddenException("No tienes permisos para ver esta nota");

        return note
    }
}