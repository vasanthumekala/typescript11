"use strict";
function fibonacci(n) {
    if (n < 0) {
        throw new RangeError('n must be non-negative');
    }
    let a = 0;
    let b = 1;
    for (let i = 0; i < n; i++) {
        [a, b] = [b, a + b];
    }
    return a;
}
