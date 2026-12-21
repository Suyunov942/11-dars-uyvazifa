let N = Number(prompt("N sonini kiriting:"));
let K = Number(prompt("K sonini kiriting:"));
let yigindi = 0;

for (let i = 1; i <= N; i++) {
    let daraja = 1;

    for (let j = 1; j <= K; j++) {
        daraja = daraja * i;
    }

    yigindi = yigindi + daraja;
}

console.log("yigindisi:", yigindi);