function checkout(products){
    
    let total = 0
    
    for (let product of products){
        if (product.tax){
            let taxes = (product.price * product.qty) * 0.06
            total += (taxes + (product.price * product.qty))
        }else{
            total += (product.price * product.qty)
        }
    }

    return total
}

let products = [
    {name: "kartoshka", price: 3, qty: 2, tax: false},
    {name: "gazlangan suv", price: 2, qty: 2, tax: false},
    {name: "qog'oz idishlar", price: 5, qty: 1, tax: true}
]

console.log(checkout(products))