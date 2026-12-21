let birlik =Number(prompt('birlik raqamini kiriting'));
let ogirlik =Number(prompt('ogirlikni kiriting'));

switch(birlik){
    case 1:
        console.log(ogirlik,'kilogramm')
        break;
    case 2:
        console.log(ogirlik/1000000,'kilogramm')
        break;
    case 3:
        console.log(ogirlik/1000,'kilogramm')
        break;
    case 4:
        console.log(ogirlik*1000,'kilogramm')
        break;
    case 5:
        console.log(ogirlik*100,'kilogramm')
        break;
    
}