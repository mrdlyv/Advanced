const adlar = ['Murad' , 'Ali' , 'Gunesh' , 'Tural']
let soy1 = 'zade'
let soy2 = 'li'
let netice = adlar.map(ad => 
   {
    if (ad.length == 5){
        console.log(`${ad}${soy1}`);
        
    } else {
        console.log(`${ad}${soy2}`);
        
    }
   })