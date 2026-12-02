//konversi suhu dengan menggunakan array dan object
const c = 30;
const suhu = {
  rumus: [
    {
      f: (c * 9) / 5 + 32,
      r: (c * 4) / 5,
      k: c + 273.15,
    },
  ],
};
console.log(
  "Jika suhu hari ini adalah " +
    c +
    "°C, maka konversi nya adalah " +
    suhu.rumus[0].f +
    "°F, " +
    suhu.rumus[0].r +
    "°R, dan " +
    suhu.rumus[0].k +
    "°K.",
);
