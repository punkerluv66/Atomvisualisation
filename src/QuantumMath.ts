export function factorial(n: number): number {
    if (n <= 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

export function doubleFactorial(n: number): number {
    if (n <= 1) return 1;
    let res = 1;
    for (let i = n; i > 0; i -= 2) res *= i;
    return res;
}

export function P(l: number, m: number, x: number): number {
    if (m < 0) {
        const sign = (m % 2 === 0) ? 1 : -1;
        const absM = Math.abs(m);
        const factor = factorial(l - absM) / factorial(l + absM);
        return sign * factor * P(l, absM, x);
    }

    let pmm = 1.0;
    if (m > 0) {
        const somx2 = Math.sqrt((1.0 - x) * (1.0 + x));
        let fact = 1.0;
        for (let i = 1; i <= m; i++) {
            pmm *= -fact * somx2;
            fact += 2.0;
        }
    }

    if (l === m) return pmm;

    let pmmp1 = x * (2 * m + 1) * pmm;
    if (l === m + 1) return pmmp1;

    let pll = 0;
    for (let j = m + 2; j <= l; j++) {
        pll = (x * (2 * j - 1) * pmmp1 - (j + m - 1) * pmm) / (j - m);
        pmm = pmmp1;
        pmmp1 = pll;
    }
    return pll;
}

export function L(n: number, k: number, x: number): number {
    if (n === 0) return 1;
    if (n === 1) return 1 + k - x;

    let l0 = 1;
    let l1 = 1 + k - x;
    let ln = 0;

    for (let i = 1; i < n; i++) {
        ln = ((2 * i + 1 + k - x) * l1 - (i + k) * l0) / (i + 1);
        l0 = l1;
        l1 = ln;
    }
    return ln;
}

export function realSphericalHarmonic(l: number, m: number, theta: number, phi: number): number {
    const absM = Math.abs(m);
    const norm = Math.sqrt(((2 * l + 1) * factorial(l - absM)) / (4 * Math.PI * factorial(l + absM)));
    const pValue = P(l, absM, Math.cos(theta));
    
    if (m === 0) {
        return norm * pValue;
    } else if (m > 0) {
        return Math.sqrt(2) * norm * pValue * Math.cos(m * phi);
    } else {
        return Math.sqrt(2) * norm * pValue * Math.sin(absM * phi);
    }
}

export function radialWaveFunction(n: number, l: number, r: number, a0: number = 1.0): number {
    const rho = (2 * r) / (n * a0);
    const norm = Math.sqrt(
        Math.pow(2 / (n * a0), 3) * 
        (factorial(n - l - 1) / (2 * n * factorial(n + l)))
    );
    
    return norm * Math.exp(-rho / 2) * Math.pow(rho, l) * L(n - l - 1, 2 * l + 1, rho);
}

export function psi(n: number, l: number, m: number, r: number, theta: number, phi: number, a0: number = 1.0): number {
    return radialWaveFunction(n, l, r, a0) * realSphericalHarmonic(l, m, theta, phi);
}
