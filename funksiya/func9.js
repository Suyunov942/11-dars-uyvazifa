
function sort(a, b, c) {
    if (a > b) {
        let x = a;
        a = b;
        b = x;
    }

    if (a > c) {
        let x = a;
        a = c;
        c = x;
    }

    if (b > c) {
        let x = b;
        b = c;
        c = x;
    }

    console.log(a, b, c);
}

sort(10, 5, 8);