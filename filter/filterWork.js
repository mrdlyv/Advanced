const obj = [
    'Leman',
    'Aliko',
    'Murad',
    17,
    'Gunes',
    44,
    {ad:'qotur'},
    'Tural',
    423,
    928,
    ['Ali', 123 , 'Elmaddin']

]
const string = obj.filter(el => typeof(el) === 'string')
console.log(string);
