import {beforeEach, describe, it, mock} from "node:test";
import {NoteRepositoryInterface} from "../../domain/interface/NoteRepository.interface";
import Note from "../../domain/entity/Note";
import assert from "node:assert";
import NoteListUseCase from "./Note.list.useCase";

describe("Note.detail", () => {
    let noteListUseCase: NoteListUseCase

    const findByUserIdMock = mock.fn<NoteRepositoryInterface["findByUserId"]>()

    const noteRepositoryMock = {
        findByUserId: findByUserIdMock,
    }

    beforeEach(() => {
        findByUserIdMock.mock.resetCalls()
        findByUserIdMock.mock.mockImplementation(() => Promise.resolve([]))

        noteListUseCase = new NoteListUseCase(noteRepositoryMock as unknown as NoteRepositoryInterface)
    })

    it('Debería buscar notas por id de usuario y retornarlas', async () => {
        const note = await noteListUseCase.execute("1")

        assert.strictEqual(findByUserIdMock.mock.calls.length, 1)
        assert.strictEqual(findByUserIdMock.mock.calls[0]!.arguments[0], "1")
    });
})