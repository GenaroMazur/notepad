import {BadRequestException} from "../../shared/exceptions";

interface NoteProps {
    id: string;
    title: string;
    content: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}

export default class Note {
    id: string;
    private _title: string;
    private _content: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;

    constructor(props: NoteProps) {
        this.id = props.id;
        this.title = props.title;
        this.content = props.content;
        this.userId = props.userId;
        this.createdAt = props.createdAt;
        this.updatedAt = props.updatedAt;
        this.deletedAt = props.deletedAt;
    }


    get title(): string {
        return this._title;
    }

    set title(value: string) {
        if (value.length > 16) throw new BadRequestException("El título debe ser menor a 16 caracteres");
        if (!new RegExp(/^[\p{L}0-9\s\-]+$/u).test(value)) throw new BadRequestException("El título no puede contener caracteres especiales")

        this._title = value;
    }

    get content(): string {
        return this._content;
    }

    set content(value: string) {
        if (value.length > 255) throw new BadRequestException(
            "El contenido debe ser menor a 255 caracteres"
        )
        this._content = value;
    }

    toJSON() {
        return {
            id: this.id,
            title: this.title,
            content: this.content,
            userId: this.userId,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
            deletedAt: this.deletedAt,
        };
    }
}