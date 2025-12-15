let aRegresi = 0;
let bRegresi = 0;

function tampilGauss() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("gauss").style.display = "block";
    document.getElementById("interpolasi").style.display = "none";
}

function tampilInterpolasi() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("interpolasi").style.display = "block";
    document.getElementById("gauss").style.display = "none";
}

function hitungInterpolasi() {
    let x0 = parseFloat(document.getElementById("x0").value);
    let y0 = parseFloat(document.getElementById("y0").value);
    let x1 = parseFloat(document.getElementById("x1").value);
    let y1 = parseFloat(document.getElementById("y1").value);
    let x = parseFloat(document.getElementById("x").value);

    let y = y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);

    document.getElementById("hasilInterpolasi").innerHTML =
        "Hasil interpolasi: y = " + y;

    let langkah =
        "Diketahui:\n" +
        "x₀ = " + x0 + ", y₀ = " + y0 + "\n" +
        "x₁ = " + x1 + ", y₁ = " + y1 + "\n" +
        "x  = " + x + "\n\n" +

        "Rumus Interpolasi Linear:\n" +
        "y = y₀ + ((x − x₀) / (x₁ − x₀)) (y₁ − y₀)\n\n" +

        "Substitusi:\n" +
        "y = " + y0 + " + ((" + x + " − " + x0 + ") / (" + x1 + " − " + x0 + ")) (" + y1 + " − " + y0 + ")\n\n" +

        "Hasil:\n" +
        "y = " + y;

    document.getElementById("langkahInterpolasi").textContent = langkah;
}

function tambahBaris() {
  const tbody = document.getElementById("tabelData");
  const row = document.createElement("tr");

  row.innerHTML = `
    <td><input type="number"></td>
    <td><input type="number"></td>
  `;

  tbody.appendChild(row);
  document.getElementById("btnPrediksi").disabled = true;
  regresiSudahDihitung = false;
}

function hitungRegresi() {
  const tbody = document.getElementById("tabelData");
  const rows = tbody.getElementsByTagName("tr");

  let x = [];
  let y = [];

  for (let i = 0; i < rows.length; i++) {
    const xi = rows[i].cells[0].children[0].value;
    const yi = rows[i].cells[1].children[0].value;

    if (xi === "" || yi === "") {
      alert("Semua data harus diisi!");
      return;
    }

    x.push(parseFloat(xi));
    y.push(parseFloat(yi));
  }

  const n = x.length;

  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;

  let teksSumX = [];
  let teksSumY = [];
  let teksSumXY = [];
  let teksSumX2 = [];

  for (let i = 0; i < n; i++) {
    sumX += x[i];
    sumY += y[i];
    sumXY += x[i] * y[i];
    sumX2 += x[i] * x[i];

    teksSumX.push(x[i]);
    teksSumY.push(y[i]);
    teksSumXY.push(`(${x[i]} × ${y[i]})`);
    teksSumX2.push(`(${x[i]}²)`);
  }

  const b = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const a = (sumY - b * sumX) / n;

  // TAMPILKAN LANGKAH PERHITUNGAN
  let langkah = `
    <h4>Langkah Perhitungan Regresi Linear</h4>
    <p>n = ${n}</p>
    <p>Σx = ${sumX}</p>
    <p>Σy = ${sumY}</p>
    <p>Σxy = ${sumXY}</p>
    <p>Σx² = ${sumX2}</p>

    <p><b>b</b> = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²)</p>
    <p>b = (${n}×${sumXY} − ${sumX}×${sumY}) / (${n}×${sumX2} − ${sumX}²)</p>
    <p>b = ${b.toFixed(4)}</p>

    <p><b>a</b> = (Σy − bΣx) / n</p>
    <p>a = (${sumY} − ${b.toFixed(4)}×${sumX}) / ${n}</p>
    <p>a = ${a.toFixed(4)}</p>

    <h4>Persamaan Regresi</h4>
    <p><b>y = ${a.toFixed(4)} + ${b.toFixed(4)}x</b></p>
  `;
    aRegresi = a;
    bRegresi = b;

  document.getElementById("hasil").innerHTML = `
  <h4>Persamaan Regresi</h4>
  <p><b>y = ${a.toFixed(4)} + ${b.toFixed(4)}x</b></p>
  `;

  document.getElementById("langkahRegresi").textContent =
`1. Jumlah data
n = ${n}

2. Hitung jumlah
Σx = ${teksSumX.join(" + ")} = ${sumX}
Σy = ${teksSumY.join(" + ")} = ${sumY}
Σxy = ${teksSumXY.join(" + ")} = ${sumXY}
Σx² = ${teksSumX2.join(" + ")} = ${sumX2}

3. Hitung koefisien b
b = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²)
b = (${n}×${sumXY} − ${sumX}×${sumY}) / (${n}×${sumX2} − ${sumX}²)
b = ${b.toFixed(4)}

4. Hitung konstanta a
a = (Σy − bΣx) / n
a = (${sumY} − ${b.toFixed(4)}×${sumX}) / ${n}
a = ${a.toFixed(4)}

5. Persamaan regresi
y = ${a.toFixed(4)} + ${b.toFixed(4)}x
`;
  
}

function prediksiY() {
  const xInput = document.getElementById("xPrediksi").value;

  if (xInput === "") {
    alert("Masukkan nilai x untuk prediksi!");
    return;
  }

  if (isNaN(aRegresi) || isNaN(bRegresi)) {
    alert("Hitung regresi terlebih dahulu!");
    return;
  }

  const x = parseFloat(xInput);
  const yPred = aRegresi + bRegresi * x;

  document.getElementById("hasil").innerHTML += `
    <hr>
    <h4>Hasil Prediksi</h4>
    <p>Untuk x = ${x}</p>
    <p><b>y = ${yPred.toFixed(4)}</b></p>
  `;
}

function kembaliKeMenu() {
    document.getElementById("menu").style.display = "flex";
    document.getElementById("gauss").style.display = "none";
    document.getElementById("interpolasi").style.display = "none";
}