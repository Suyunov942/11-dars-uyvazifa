let n = Number(prompt("n sonini kiriting:"));
let a = Number(prompt("a sonini kiriting:"));
let daraja = 1;
let yigindi = 1;

for (let i = 1; i <= n; i++) {
    daraja = daraja * a;
    yigindi = yigindi + daraja;
}

console.log("yig'indisi:", yigindi);