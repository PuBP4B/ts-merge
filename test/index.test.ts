import { merge } from '../src/index';

describe('merge function', () => {
    
    test('should merge standard sorted arrays correctly', () => {
        const c1 = [1, 4, 7];
        const c2 = [2, 5, 8];
        const c3 = [9, 6, 3];
        const result = merge(c1, c2, c3);
        expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    test('should handle empty arrays', () => {
        const c1: number[] = [];
        const c2: number[] = [];
        const c3: number[] = [];
        expect(merge(c1, c2, c3)).toEqual([]);
    });

    test('should handle one empty array', () => {
        const c1 = [1, 3];
        const c2: number[] = [];
        const c3 = [2, 0]; 
        expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3]);
    });

    test('should handle negative numbers', () => {
        const c1 = [-10, -5];
        const c2 = [-8, 0];
        const c3 = [5, -2]; 
        expect(merge(c1, c2, c3)).toEqual([-10, -8, -5, -2, 0, 5]);
    });

    test('should handle duplicates across arrays', () => {
        const c1 = [1, 2, 2];
        const c2 = [2, 3];
        const c3 = [2, 1]; 
        expect(merge(c1, c2, c3)).toEqual([1, 1, 2, 2, 2, 2, 3]);
    });
    
    test('should verify c3 is treated as descending', () => {
        const c1 = [10];
        const c2 = [20];
        const c3 = [30, 1]; 
        expect(merge(c1, c2, c3)).toEqual([1, 10, 20, 30]);
    });
});