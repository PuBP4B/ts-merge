export function merge(c1: number[], c2: number[], c3: number[]): number[] {
    const result: number[] = [];
    
    let i = 0; 
    let j = 0; 
    let k = c3.length - 1;

    while (i < c1.length || j < c2.length || k >= 0) {
        const v1 = i < c1.length ? c1[i] : Number.POSITIVE_INFINITY;
        const v2 = j < c2.length ? c2[j] : Number.POSITIVE_INFINITY;
        const v3 = k >= 0 ? c3[k] : Number.POSITIVE_INFINITY;

        if (v1 <= v2 && v1 <= v3) {
            result.push(v1);
            i++;
        } else if (v2 <= v1 && v2 <= v3) {
            result.push(v2);
            j++;
        } else {
            result.push(v3);
            k--; 
        }
    }

    return result;
}