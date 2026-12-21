let n = Number(prompt("n sonini kiriting:"));
let faktorial = 1;
let yigindisi = 0;

for (let i = 1; i <= n; i++) {
    faktorial = faktorial * i;
    yigindisi = yigindisi + faktorial;
}

console.log("yigindisi:", yigindisi);