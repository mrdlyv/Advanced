const sebet = [
    {
        ad: 'Iphone 14',
        qiymet: 3000
    },
    {
        ad: 'HP ProBook',
        qiymet: 2000
    },
    {
        ad: 'Acer',
        qiymet: 1500
    },
]

let qrup = 'nov';
const brand = mehsul.reduce((acc, mal){
    let key = mal[qrup];
    if (!acc[key]) {
        acc[key] = []
    }
acc[key].push(mal);
})

// const ucuzlar = sebet.reduce((acc, item) => {
//     if (item.qiymet < 2500) {
//         acc.push(item)
//     }
//     return acc
// }, [])

// console.log(ucuzlar)
