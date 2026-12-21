function daraja(a, n) {
    let natija = 1;

    for (let i = 1; i <= n; i++) {
        natija = natija * a;
    }

    console.log(natija);
}

daraja(3, 5);