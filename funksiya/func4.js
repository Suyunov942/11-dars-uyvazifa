function number(a,b,c){
    let d = b*b - 4*a*c
    if(d>0){
        console.log('2 ta')
    }else if(d==0){
        console.log('1 ta')
    }else if(d<0){
        console.log('0 ta')
    }
}
number(1,-6,9)