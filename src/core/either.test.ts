import { expect, test } from "vitest";
import { left, right, type Either } from "./either";

function doSomething(isSuccess: boolean): Either<string, string> {
    if (isSuccess) {
        return right('success')
    } else {
        return left('error')
    }
}

test('success result', () => {
    const result = doSomething(true)

    expect(result.isRight()).toBe(true)
    expect(result.isLeft()).toBe(false)
})

test('error result', () => {
    const result = doSomething(false)

    expect(result.isLeft()).toBe(true)
    expect(result.isRight()).toBe(false)
})