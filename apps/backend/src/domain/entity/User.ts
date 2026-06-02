import {BadRequestException} from "../../shared/exceptions";

interface UserProps {
    id?: string;
    email: UserEmail;
    password: UserPassword;
    createdAt?: Date;
    updatedAt?: Date;
    deletedAt?: Date | null;
}

export class UserPassword {
    private static readonly REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/;

    private constructor(
        public readonly value: string,
        public readonly isHashed: boolean
    ) {
    }

    // Cuando el usuario ingresa la contraseña — valida las reglas
    static create(plain: string): UserPassword {
        if (!UserPassword.REGEX.test(plain))
            throw new BadRequestException("La contraseña debe tener entre 8 y 16 caracteres, incluir mayúsculas, minúsculas, números y símbolos");
        return new UserPassword(plain, false);
    }

    // Cuando restaurás desde la DB — acepta el hash sin validar
    static fromHash(hash: string): UserPassword {
        return new UserPassword(hash, true);
    }
}

export class UserEmail {
    private static readonly REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    private constructor(public readonly value: string) {
    }

    static create(email: string): UserEmail {
        if (!UserEmail.REGEX.test(email))
            throw new BadRequestException("El email no es válido");
        return new UserEmail(email);
    }

    // Para restaurar desde DB sin revalidar
    static fromRaw(email: string): UserEmail {
        return new UserEmail(email);
    }
}

export default class User {
    id: string;
    private _email: UserEmail;
    private _password: UserPassword;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null = null;

    constructor(user: UserProps) {
        if (user.id) this.id = user.id;
        this._email = user.email;
        this._password = user.password;
        if (user.createdAt) this.createdAt = user.createdAt;
        if (user.updatedAt) this.updatedAt = user.updatedAt;
        if (user.deletedAt) this.deletedAt = user.deletedAt;
    }

    get password(): string {
        return this._password.value;
    }

    set password(value: UserPassword) {
        this._password = value;
    }

    get email(): string {
        return this._email.value;
    }

    set email(value: UserEmail) {
        this._email = value;
    }

    toJSON() {
        return {
            id: this.id,
            email: this.email,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
            deletedAt: this.deletedAt
        }
    }
}