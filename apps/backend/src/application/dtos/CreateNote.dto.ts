export default class CreateNoteDto {
    title: string;
    content: string;

    constructor({title, content}: { title: string, content: string }) {
        this.title = title;
        this.content = content;
    }
}