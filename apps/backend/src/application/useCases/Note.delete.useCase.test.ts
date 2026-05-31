import {beforeEach, describe, it, mock} from "node:test";
import {NoteRepositoryInterface} from "../../domain/interface/NoteRepository.interface";
import Note from "../../domain/entity/Note";
import assert from "node:assert";
import NoteDeleteUseCase from "./Note.delete.useCase";

describe("Note.delete", () => {
    let noteDeleteUseCase: NoteDeleteUseCase

    const findByIdMock = mock.fn<NoteRepositoryInterface["findById"]>()
    const deleteMock = mock.fn<NoteRepositoryInterface["delete"]>()

    const noteRepositoryMock = {
        findById: findByIdMock,
        delete: deleteMock,
    }

    beforeEach(() => {
        findByIdMock.mock.resetCalls()
        findByIdMock.mock.mockImplementation(() => Promise.resolve(null))
        deleteMock.mock.resetCalls()

        noteDeleteUseCase = new NoteDeleteUseCase(noteRepositoryMock as unknown as NoteRepositoryInterface)
    })

    it('Debería buscar una nota por id y eliminarla', async () => {
        const note = new Note({id: "1", userId: "1"} as any)

        findByIdMock.mock.mockImplementation(() => Promise.resolve(note))

        await noteDeleteUseCase.execute("1", "1")

        assert.strictEqual(findByIdMock.mock.calls.length, 1)
        assert.strictEqual(findByIdMock.mock.calls[0]!.arguments[0], "1")
        assert.strictEqual(deleteMock.mock.calls.length, 1)
        assert.strictEqual(deleteMock.mock.calls[0]!.arguments[0], note)
    });

    it('No Debería eliminar si no se encuentra', async () => {
        await noteDeleteUseCase.execute("1", "2")

        assert.strictEqual(deleteMock.mock.calls.length, 0)
    });

    it('No Debería eliminar si no le pertenece al usuario', async () => {
        findByIdMock.mock.mockImplementation((id: string) => Promise.resolve(new Note({id, userId: "2"} as any)))

        await noteDeleteUseCase.execute("1", "1")

        assert.strictEqual(deleteMock.mock.calls.length, 0)
    });
})