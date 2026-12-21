let a=Number(prompt(' a kesma uzunligini kiriting'))
let b=Number(prompt(' b kesma uzunligini kiriting'));
let kesmalarsoni=0
while(a>=b){
    a=a-b;
    kesmalarsoni++;
    console.log('bosh qism',kesmalarsoni);

}
console.log('soni',kesmalarsoni);
