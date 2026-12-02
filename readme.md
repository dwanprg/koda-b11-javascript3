## MINITASK

Buatkan program dan flowchart konversi suhu dengan menggunakan array dan objekyang lainnya. **Input nya : celcius, output nya : kelvin, reamur, fahrenheit**

```mermaid

flowchart LR

s@{ shape: sm-circ, label: "start" }
i@{ shape: lean-r, label: "C" }
o1@{ shape: rect, label: "F : (C * 9) / 5 + 32" }
o2@{ shape: rect, label: "R : (C * 4) / 5," }
o3@{ shape: rect, label: "K : C + 273.15" }
o4@{ shape: lean-r, label: "°C , °F, °R, °K" }
s2@{ shape: framed-circle, label: "stop" }

s-->i-->o1-->o4
i-->o2-->o4
i-->o3-->o4
o4-->s2

```
