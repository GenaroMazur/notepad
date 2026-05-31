import {beforeEach, describe, it} from "node:test";
import User, {UserEmail, UserPassword} from "./User";
import assert from "node:assert";
import {BadRequestException, NotFoundException} from "../../shared/exceptions";

describe("User", () => {
    let user: User

    beforeEach(() => {
        user = new User({
            id: "1",
            email: UserEmail.fromRaw(""),
            password: UserPassword.fromHash(""),
            updatedAt: new Date(),
            createdAt: new Date(),
            deletedAt: null,
        })
    })

    describe("email", () => {
        it('Debería poder cambiarse el email', () => {
            user.email = UserEmail.create("user@domain.com")

            assert.equal(user.email, "user@domain.com")
        });

        it('No debería permitir un email invalido', () => {
            assert.throws(() => {
                user.email = UserEmail.create("user@domain")
            }, (e) => e instanceof BadRequestException)
        });

        it('Debería poder cargarse sin validar', () => {
            user.email = UserEmail.fromRaw("test")

            assert.equal(user.email, "test")
        });
    })

    describe("password", () => {
        it('Debería poder cambiarse', () => {
            user.password = UserPassword.fromHash("test")

            assert.equal(user.password, "test")
        });

        it('Debe tener al menos una minuscula', () => {
            assert.throws(() => {
                user.password = UserPassword.create("A@123456")
            }, (e) => e instanceof BadRequestException)
        });

        it('Debe tener al menos una mayuscula', () => {
            assert.throws(() => {
                user.password = UserPassword.create("a@123456")
            }, (e) => e instanceof BadRequestException)
        });

        it('Debe tener al menos un simbolo', () => {
            assert.throws(() => {
                user.password = UserPassword.create("aA123456")
            }, (e) => e instanceof BadRequestException)
        });

        it('Debe tener al menos un numero', () => {
            assert.throws(() => {
                user.password = UserPassword.create("aA@babcd")
            }, (e) => e instanceof BadRequestException)
        });

        it('Debe tener al menos 8 caracteres', () => {
            assert.throws(() => {
                user.password = UserPassword.create("aA@1234")
            }, (e) => e instanceof BadRequestException)
        });
    })
})