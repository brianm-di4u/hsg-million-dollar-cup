// Weight, thickness and surface tension of each liquid at the warmth it has right now. Sources are listed in SAMPLES.md.
const K0 = 273.15;
/** Water: weight (kg/m3, Kell's curve), viscosity (Pa s, Vogel's formula) and surface tension (N/m), T in Celsius. */
const water = (T) => ({ rho: 1000 * (1 - (T + 288.9414) / (508929.2 * (T + 68.12963)) * (T - 3.9863) ** 2), mu: 2.414e-5 * 10 ** (247.8 / (T + K0 - 140)), sigma: 0.07564 - 1.391e-4 * T - 3e-7 * T * T });
/** Cream of f per cent fat (Bakshi and Smith). */
const creamMu = (T, f) => 1e-3 * Math.exp(-8.9 + 0.1 * f + 2721.5 / (T + K0));
const OF = {
  water,
  coffee: (T) => { const w = water(T); return { rho: w.rho + 4, mu: 1.12 * w.mu, sigma: w.sigma - 0.011, rest: w.sigma - 0.020 }; }, // 1.2 % solids. Its oils and proteins gather on a surface: 5 mN/m off in the first tenth of a second, 11 within one or two (cold brew, bubble pressure), about 20 once it has rested
  espresso: (T) => { const w = water(T); return { rho: w.rho + 22, mu: 1.45 * w.mu, sigma: w.sigma - 0.015, rest: w.sigma - 0.020 }; },
  cream: (T) => ({ rho: 1027 - 0.38 * T, mu: creamMu(T, 10.5), sigma: 0.0478 - 3e-5 * T, rest: 0.0497 - 1.3e-4 * T }), // half-and-half: 10.5 % fat (894 kg/m3 at 60 C, 945 cold) in skimmed milk (1018 and 1036); 242 g to the cup when cold (USDA)
  milk: (T) => ({ rho: 1036.5 - 0.37 * T, mu: creamMu(T, 3.25), sigma: 0.0478 - 3e-5 * T, rest: 0.0497 - 1.3e-4 * T }), // whole milk: 3.25 % fat in the same skimmed milk; its surface is taken to be like that of half-and-half
  honey: (T) => ({ rho: 1435 - 0.6 * T, mu: 10 ** (-3.161 + 315.1 / (T + 50)), sigma: 0.0565 - 6e-5 * T }) // 17 % water: 370 Pa s at 5 C, 9.7 at 26, 0.2 at 78
};
/** What is in the cup when this drink is served. The one called cream is a cup of steamed whole milk; what the jug pours into coffee is half-and-half. */
export const served = (drink) => drink === 'cream' ? 'milk' : drink;
/** { rho, nu, sigma } of a liquid at T degrees: kg/m3, m2/s, N/m. */
export function fluid(name, T) { const { rho, mu, sigma } = OF[name](Math.min(99, Math.max(1, T))); return { rho, nu: mu / rho, sigma }; }
/** Surface tension (N/m) of a surface that has had time to gather what lowers it. */
const rested = (name, T) => { const q = OF[name](Math.min(99, Math.max(1, T))); return q.rest ?? q.sigma; };
/** What the solver needs to know of two liquids that mix: how thickness changes with the share of the second (its logarithm goes in a straight line) and with warmth (per degree), and how much surface tension the second takes away. */
export function blend(base, pour, T, Tp = T - 5) { const a = fluid(base, T), b = fluid(pour || base, T), c = fluid(pour || base, Math.abs(Tp - T) < 1 ? T - 5 : Tp); return { thin: Math.log(b.nu / a.nu), warm: Math.log(c.nu / b.nu) / (Math.abs(Tp - T) < 1 ? -5 : Tp - T), slack: (rested(base, T) - rested(pour || base, T)) / a.rho, cool: 1.5e-4 / a.rho }; }
