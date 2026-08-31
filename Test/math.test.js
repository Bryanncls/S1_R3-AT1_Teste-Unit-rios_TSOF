import { describe, expect, it } from "vitest";
import { 
    somar, 
    subtrair, 
    multiplicar, 
    dividir, 
    elevar, 
    fatorial, 
    ehPar, 
    media, 
    ehPrimo 
} from "../src/math.js";

describe('Biblioteca Matemáticas', () => {

    it('Deve somar dois números', () => {
        expect(somar(2, 3)).toBe(5);
        expect(somar(-2, 5)).toBe(3);
    });

    it('Deve subtrair dois números', () => {
        expect(subtrair(5, 3)).toBe(2);
        expect(subtrair(2, 5)).toBe(-3);
    });

    it('Deve multiplicar dois números', () => {
        expect(multiplicar(2, 3)).toBe(6);
        expect(multiplicar(-2, 5)).toBe(-10);
    });

    it('Deve dividir dois números', () => {
        expect(dividir(6, 3)).toBe(2);
        expect(dividir(10, 2)).toBe(5);
    });

    it('Deve elevar um número à potência', () => {
        expect(elevar(2, 3)).toBe(8);
        expect(elevar(5, 2)).toBe(25);
    });

    it('Deve calcular o fatorial de um número', () => {
        expect(fatorial(5)).toBe(120);
        expect(fatorial(0)).toBe(1);
    });

    it('Deve verificar se um número é par', () => {
        expect(ehPar(4)).toBe(true);
        expect(ehPar(3)).toBe(false);
    });

    it('Deve calcular a média de um conjunto de números', () => {
        expect(media([2, 4, 6])).toBe(4);
        expect(media([1, 2, 3, 4, 5])).toBe(3);
    });

    it('Deve verificar se um número é primo', () => {
        expect(ehPrimo(7)).toBe(true);
        expect(ehPrimo(4)).toBe(false);
    });

});
