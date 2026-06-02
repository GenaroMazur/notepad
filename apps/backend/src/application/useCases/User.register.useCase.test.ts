import {beforeEach, describe, it, mock} from "node:test";
import UserRepositoryInterface from "../../domain/interface/UserRepository.interface";
import HashingStrategy from "../../domain/interface/HashingStrategy.interface";
import UserRegisterUseCase from "./User.register.useCase";
import RegisterUserDto from "../dtos/RegisterUser.dto";
import assert from "node:assert";
import User from "../../domain/entity/User";
import {BadRequestException} from "../../shared/exceptions";

describe("User.register", () => {
    let userRegisterUseCase: UserRegisterUseCase
    const findByEmailMock = mock.fn<UserRepositoryInterface["findByEmail"]>()
    const hashPasswordMock = mock.fn<HashingStrategy["hash"]>()
    const saveMock = mock.fn<UserRepositoryInterface["save"]>()

    beforeEach(() => {
        findByEmailMock.mock.resetCalls()
        findByEmailMock.mock.mockImplementation(() => Promise.resolve(null))

        hashPasswordMock.mock.resetCalls()
        hashPasswordMock.mock.mockImplementation(() => Promise.resolve("hashedPassword"))

        saveMock.mock.resetCalls()
        saveMock.mock.mockImplementation((user) => Promise.resolve(user))

        userRegisterUseCase = new UserRegisterUseCase(
            {findByEmail: findByEmailMock, save: saveMock} as unknown as UserRepositoryInterface,
            {hash: hashPasswordMock} as unknown as HashingStrategy
        )
    })

    it("Debería registrar un usuario correctamente", async () => {
        const result = await userRegisterUseCase.execute(new RegisterUserDto({
            email: "user@domain.com",
            password: "aA@01234"
        }))

        assert.strictEqual(result.email, "user@domain.com")
        assert.strictEqual((result as any).password, undefined)

        assert.strictEqual(saveMock.mock.calls.length, 1)
        assert.strictEqual(saveMock.mock.calls[0]?.arguments[0] instanceof User, true)
    })
    it("Debería guardar la contraseña encriptada", async () => {
        await userRegisterUseCase.execute(new RegisterUserDto({
            email: "user@domain.com",
            password: "aA@01234"
        }))

        assert.strictEqual(saveMock.mock.calls.length, 1)
        assert.strictEqual(saveMock.mock.calls[0]?.arguments[0] instanceof User, true)
        assert.strictEqual(saveMock.mock.calls[0]?.arguments[0].password, "hashedPassword")
    })
    it("No Debería registrar un email duplicado", async () => {
        findByEmailMock.mock.mockImplementation(() => Promise.resolve({} as any))

        await assert.rejects(
            async () => userRegisterUseCase.execute(new RegisterUserDto({
                email: "user@domain.com",
                password: "aA@01234"
            })),
            (e) => e instanceof BadRequestException
        )
        assert.strictEqual(findByEmailMock.mock.calls.length, 1)
    })
})