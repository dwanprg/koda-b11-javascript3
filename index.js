// buatkan program konversi suhu dengan menggunakan if else
const c = -274;
const suhu = {
  rumus: [
    {
      f: (c * 9) / 5 + 32,
      r: (c * 4) / 5,
      k: c + 273.15,
    },
  ],
};

if (c < -273.15) {
  console.log("Suhu tidak valid");
} else {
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
}

switch (true) {
  case c < -273.15:
    console.log("Suhu tidak valid");
    break;
  default:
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
}
