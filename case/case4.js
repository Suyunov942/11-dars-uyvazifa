let birlik = Number(prompt('birlik raqamini kiriting , 1,2,3,4,5'));
let uzunlik = Number(prompt('uzunlikni kirgizing'))
switch(birlik){
    case 1:
        console.log( uzunlik/10 ,'metr')
        break;
    case 2:
        console.log( uzunlik*1000 ,'metr')
        break;
    case 3:
        console.log( uzunlik ,'metr')
        break;
    case 4:
        console.log( uzunlik/1000 ,'metr')
        break;
    case 5:
        console.log( uzunlik/100 ,'metr')
        break;
    
}