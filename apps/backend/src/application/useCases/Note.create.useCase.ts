import NoteUseCase from "./Note.useCase";
import CreateNoteDto from "../dtos/CreateNote.dto";
import Note, {NoteContent, NoteTitle} from "../../domain/entity/Note";
import {BadRequestException} from "../../shared/exceptions";

export default class NoteCreateUseCase extends NoteUseCase {
    async execute(createNoteDto: CreateNoteDto, userId: string) {
        const note = new Note({
            content: NoteContent.create(createNoteDto.content),
            title: NoteTitle.create(createNoteDto.title),
            userId,
        })

        if (await this.noteRepository.findByTitleAndUserId(note.title.value, note.userId)) throw new BadRequestException("La nota ya existe");

        return await this.noteRepository.save(note);
    }
}