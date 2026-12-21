/*17 misolgacha ishlangan*/

let yil = Number(prompt('yil kiriting'));

if(yil%4==0 && yil%100 !=0 || yil%400==0){
    console.log('kabisa yili')
}else{console.log('kabisa yili emas')}