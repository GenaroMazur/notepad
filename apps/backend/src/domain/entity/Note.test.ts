import {beforeEach, describe, it} from "node:test";
import Note from "./Note";
import assert from "node:assert";
import {BadRequestException} from "../../shared/exceptions";

describe("Note", () => {
    let note: Note

    beforeEach(() => {
        note = new Note({
            id: "1",
            userId: "",
            title: "test",
            content: "test",
            createdAt: new Date(),
            updatedAt: new Date(),
            deletedAt: null,
        })
    })

    describe("title", () => {
        it('No debería permitir caracteres especiales', () => {
            assert.throws(() => {
                note.title = "test$";
            }, (e) => e instanceof BadRequestException)
        });

        it('No debería permitir mas de 16 caracteres', () => {
            assert.throws(() => {
                note.title = "a".repeat(17);
            }, (e) => e instanceof BadRequestException)
        })

        it('Debería permitir cambiar de titulo', () => {
            note.title = "test2";
        });
    })

    describe("content", () => {
        it("Debería permitir cambiar de contenido", () => {
            note.content = "test2";
        })

        it('No debería permitir mas de 255 caracteres', () => {
            const longContent = "a".repeat(256);
            assert.throws(() => {
                note.content = longContent;
            }, (e) => e instanceof BadRequestException)
        });
    })
})