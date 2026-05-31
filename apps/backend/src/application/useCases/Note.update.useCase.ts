import NoteUseCase from "./Note.useCase";
import CreateNoteDto from "../dtos/CreateNote.dto";
import {BadRequestException, NotFoundException} from "../../shared/exceptions";
import {NoteContent, NoteTitle} from "../../domain/entity/Note";

export default class NoteUpdateUseCase extends NoteUseCase {
    async execute(updateNoteDto: Partial<CreateNoteDto>, noteId: string, userId: string) {
        const note = await this.noteRepository.findById(noteId);

        if (!note) throw new NotFoundException("La nota no existe");
        if (note.userId !== userId) throw new NotFoundException("No tienes permisos para editar esta nota");

        if (updateNoteDto.title) note.title = NoteTitle.create(updateNoteDto.title);
        if (updateNoteDto.content) note.content = NoteContent.create(updateNoteDto.content);

        note.updatedAt = new Date();

        const existingNote = await this.noteRepository.findByTitleAndUserId(note.title.value, note.userId);
        if (existingNote && existingNote.id !== note.id) throw new BadRequestException("Ya existe una note con ese titulo")

        return await this.noteRepository.save(note);
    }
}