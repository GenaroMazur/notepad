import {beforeEach, describe, it, mock} from "node:test";
import NoteDetailUseCase from "./Note.detail.useCase";
import {NoteRepositoryInterface} from "../../domain/interface/NoteRepository.interface";
import Note from "../../domain/entity/Note";
import assert from "node:assert";
import {ForbiddenException, NotFoundException} from "../../shared/exceptions";

describe("Note.detail", () => {
    let noteDetailUseCase: NoteDetailUseCase

    const findByIdMock = mock.fn<NoteRepositoryInterface["findById"]>()

    const noteRepositoryMock = {
        findById: findByIdMock,
    }

    beforeEach(() => {
        findByIdMock.mock.resetCalls()
        findByIdMock.mock.mockImplementation(() => Promise.resolve(null))

        noteDetailUseCase = new NoteDetailUseCase(noteRepositoryMock as unknown as NoteRepositoryInterface)
    })

    it('Debería buscar una nota por id y retornarla', async () => {
        findByIdMock.mock.mockImplementation((id: string) => Promise.resolve(new Note({id, userId: "1"} as any)))

        const note = await noteDetailUseCase.execute("1", "1")

        assert.strictEqual(note instanceof Note, true)
        assert.strictEqual(findByIdMock.mock.calls.length, 1)
        assert.strictEqual(findByIdMock.mock.calls[0]!.arguments[0], "1")
    });

    it('Debería lanzar excepción si no se encuentra', () => {
        assert.rejects(async () => noteDetailUseCase.execute("1", "2"), (e) => e instanceof NotFoundException)
    });

    it('Debería lanzar una excepción si no le pertenece al usuario', () => {
        findByIdMock.mock.mockImplementation((id: string) => Promise.resolve(new Note({id, userId: "2"} as any)))

        assert.rejects(async () => noteDetailUseCase.execute("1", "1"), (e) => e instanceof ForbiddenException)
    });
})