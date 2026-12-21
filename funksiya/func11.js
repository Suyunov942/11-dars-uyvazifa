function prime(n) {
    let tub = true;

    for (let i = 2; i < n; i++) {
        if (n % i == 0) {
            tub = false;
        }
    }

    if (n > 1 && tub == true) {
        console.log('true');
    } else {
        console.log('false');
    }
}

prime(10);