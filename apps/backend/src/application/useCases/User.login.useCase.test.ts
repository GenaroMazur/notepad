import {beforeEach, describe, it, mock} from "node:test";
import UserLoginUseCase from "./User.login.useCase";
import UserRepositoryInterface from "../../domain/interface/UserRepository.interface";
import HashingStrategy from "../../domain/interface/HashingStrategy.interface";
import User, {UserEmail, UserPassword} from "../../domain/entity/User";
import assert from "node:assert";
import {ForbiddenException} from "../../shared/exceptions";

describe("User.login", () => {
    let userLoginUseCase: UserLoginUseCase
    const findByEmailMock = mock.fn<UserRepositoryInterface["findByEmail"]>()
    const comparePasswordMock = mock.fn<HashingStrategy["compare"]>()

    const user = new User({
        email: UserEmail.fromRaw(""),
        password: UserPassword.fromHash("")
    })

    beforeEach(() => {
        findByEmailMock.mock.resetCalls()
        findByEmailMock.mock.mockImplementation(() => Promise.resolve(user))

        comparePasswordMock.mock.resetCalls()
        comparePasswordMock.mock.mockImplementation(() => Promise.resolve(true))

        userLoginUseCase = new UserLoginUseCase(
            {findByEmail: findByEmailMock} as unknown as UserRepositoryInterface,
            {compare: comparePasswordMock} as unknown as HashingStrategy
        )
    })

    it("Debería loguear un usuario correctamente", async () => {
        const result = await userLoginUseCase.execute("", "")

        assert.strictEqual(result.email, user.email)
        assert.strictEqual((result as any).password, undefined)
        assert.strictEqual(findByEmailMock.mock.calls.length, 1)
        assert.strictEqual(comparePasswordMock.mock.calls.length, 1)
    })
    it("No Debería loguear un email no encontrado", async () => {
        findByEmailMock.mock.mockImplementation(() => Promise.resolve(null))

        await assert.rejects(async () => userLoginUseCase.execute("", ""), (e) => e instanceof ForbiddenException)
    })
    it("No Debería loguear un password incorrecto", async () => {
        comparePasswordMock.mock.mockImplementation(() => Promise.resolve(false))

        await assert.rejects(async () => userLoginUseCase.execute("", ""), (e) => e instanceof ForbiddenException)
    })
})