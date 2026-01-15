import {sum} from './../helpers/arithmetic';

describe('Sum Module:', () => {
    test('1 + 2 is equal to 3', () => {
        expect(sum(1, 2)).toBe(3);
    });

    test('743 + 896 is equal to 1639', () => {
        expect(sum(743, 896)).toBe(1639);
    });

    test('7 + 5 + 3 is equal to 15', () => {
        expect(sum(7, sum(5, 3))).toBe(15);
    });

    test('11 + 17 + 19 + 13 is equal to 60', () => {
        expect(sum(sum(11, 17), sum(19, 13))).toBe(60);
    });
});
