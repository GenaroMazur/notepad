import {BadRequestException} from "../../shared/exceptions";

interface NoteProps {
    id?: string;
    title: NoteTitle;
    content: NoteContent;
    userId: string;
    createdAt?: Date;
    updatedAt?: Date;
    deletedAt?: Date | null;
}

export class NoteTitle {
    constructor(public readonly value: string) {
    }

    static create(value: string) {
        value = value.trim();
        if (value.length > 16) throw new BadRequestException("El título debe ser menor a 16 caracteres");
        if (!new RegExp(/^[\p{L}0-9\s\-]+$/u).test(value)) throw new BadRequestException("El título no puede contener caracteres especiales")
        return new NoteTitle(value);
    }
}

export class NoteContent {
    constructor(public readonly value: string) {
    }

    static create(value: string) {
        if (value.length > 255) throw new BadRequestException(
            "El contenido debe ser menor a 255 caracteres"
        )
        return new NoteContent(value);
    }
}

export default class Note {
    id!: string;
    title: NoteTitle;
    content: NoteContent;
    userId: string;
    createdAt: Date = new Date();
    updatedAt: Date = new Date();
    deletedAt: Date | null = null;

    constructor(props: NoteProps) {
        if (props.id) this.id = props.id;
        this.title = props.title;
        this.content = props.content;
        this.userId = props.userId;
        if (props.createdAt) this.createdAt = props.createdAt;
        if (props.updatedAt) this.updatedAt = props.updatedAt;
        if (props.deletedAt) this.deletedAt = props.deletedAt;
    }

    toJSON() {
        return {
            id: this.id,
            title: this.title.value,
            content: this.content.value,
            userId: this.userId,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
            deletedAt: this.deletedAt,
        };
    }
}