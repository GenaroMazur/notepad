import {beforeEach, describe, it} from "node:test";
import Note, {NoteContent, NoteTitle} from "./Note";
import assert from "node:assert";
import {BadRequestException} from "../../shared/exceptions";

describe("Note", () => {
    let note: Note

    beforeEach(() => {
        note = new Note({
            id: "1",
            userId: "",
            title: NoteTitle.create("test"),
            content: NoteContent.create("test"),
            createdAt: new Date(),
            updatedAt: new Date(),
            deletedAt: null,
        })
    })

    describe("title", () => {
        it('No debería permitir caracteres especiales', () => {
            assert.throws(() => {
                note.title = NoteTitle.create("test$");
            }, (e) => e instanceof BadRequestException)
        });

        it('No debería permitir mas de 16 caracteres', () => {
            assert.throws(() => {
                note.title = NoteTitle.create("a".repeat(17));
            }, (e) => e instanceof BadRequestException)
        })

        it('Debería permitir cambiar de titulo', () => {
            note.title = NoteTitle.create("test2");
        });

        it("Debería ignorar espacios en los extremos", () => {
            note.title = NoteTitle.create("  test  ")

            assert.strictEqual(note.title.value, "test")
        })
    })

    describe("content", () => {
        it("Debería permitir cambiar de contenido", () => {
            note.content = NoteContent.create("test2");
        })

        it('No debería permitir mas de 255 caracteres', () => {
            const longContent = "a".repeat(256);
            assert.throws(() => {
                note.content = NoteContent.create(longContent);
            }, (e) => e instanceof BadRequestException)
        });
    })
})