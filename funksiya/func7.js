
function calc(a,b,s){

    switch(s){
        case '-' :
            console.log(a-b)
            break;
        case '+':
            console.log(a+b)
            break;
        case '*':
            console.log(a*b)
            break;
        case '/':
            console.log(a/b)
            break;

        default:
            console.log(0)
            break;


    }

}
calc(4,6,'*')