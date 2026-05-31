import {beforeEach, describe, it, mock} from "node:test";
import NoteCreateUseCase from "./Note.create.useCase";
import {NoteRepositoryInterface} from "../../domain/interface/NoteRepository.interface";
import CreateNoteDto from "../dtos/CreateNote.dto";
import assert from "node:assert";
import {BadRequestException} from "../../shared/exceptions";

describe("Note.create", () => {
    let noteCreateUseCase: NoteCreateUseCase

    const findByTitleAndUserIdMock = mock.fn<NoteRepositoryInterface["findByTitleAndUserId"]>()
    const saveMock = mock.fn<NoteRepositoryInterface["save"]>()

    const noteRepositoryMock = {
        findByTitleAndUserId: findByTitleAndUserIdMock,
        save: saveMock,
    };

    beforeEach(() => {
        findByTitleAndUserIdMock.mock.resetCalls()
        findByTitleAndUserIdMock.mock.mockImplementation(() => Promise.resolve(null))
        saveMock.mock.resetCalls()
        saveMock.mock.mockImplementation(async (note) => note)

        noteCreateUseCase = new NoteCreateUseCase(noteRepositoryMock as unknown as NoteRepositoryInterface)
    })

    it('Debería guardar', async () => {
        const createNoteDto = new CreateNoteDto({title: "test", content: "test"})

        const note = await noteCreateUseCase.execute(createNoteDto, "1")

        assert.equal(noteRepositoryMock.save.mock.calls.length, 1)
        assert.strictEqual(note.title.value, "test")
        assert.strictEqual(note.content.value, "test")
        assert.strictEqual(note.userId, "1")
    });

    it("No debería guardar si el titulo ya existe para el mismo usuario", async () => {
        noteRepositoryMock.findByTitleAndUserId.mock.mockImplementation(() => Promise.resolve(true) as any)
        const createNoteDto = new CreateNoteDto({title: "test", content: "test"})

        await assert.rejects(async () => noteCreateUseCase.execute(createNoteDto, "1"), new BadRequestException("La nota ya existe"))
        assert.strictEqual(findByTitleAndUserIdMock.mock.calls.length, 1)
        assert.strictEqual(saveMock.mock.calls.length, 0)
    })
})