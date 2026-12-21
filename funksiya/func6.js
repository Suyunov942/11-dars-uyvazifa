function sumRange(a, b) {
    let yigindi = 0;

    if (a <= b) {
        for (let i = a; i <= b; i++) {
            yigindi = yigindi + i;
        }
    } else {
        console.log(0);
    }

    console.log('Yigindi:', yigindi);
}

sumRange(2, 6);