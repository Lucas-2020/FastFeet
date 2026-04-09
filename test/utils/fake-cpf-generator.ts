import { faker } from '@faker-js/faker'

function calculateDigits(number: number[]): number {
    const sum = number.reduce((acc, num, index) => {
        return acc + num * (number.length + 1 - index)
    }, 0)

    const rest = (sum * 10) % 11
    return rest === 10 ? 0 : rest
}

export function fakeCpfGenarator(formatted = true): string {
    const base = faker.string.numeric(9).split('').map(Number)

    const d1 = calculateDigits(base)
    const d2 = calculateDigits([...base, d1])

    const cpf = [...base, d1, d2].join('')

    if (!formatted) return cpf

    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}

// fakeCpfGenarator()      // ex: 123.456.789-09
// fakeCpfGenarator(false) // ex: 12345678909