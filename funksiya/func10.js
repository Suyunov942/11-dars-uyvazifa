function isPower(K, N) {
    let a = 1;

    while (a < K) {
        a = a * N;
    }

    if (a == K) {
        console.log('true')
    } else {
        console.log( 'false')
    }
}
isPower(25, 5)