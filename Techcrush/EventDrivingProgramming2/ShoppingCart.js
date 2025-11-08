// Task:
// create a smple online shopping cart system that uses events to notify different parts of the system when a customer adds or removes item from their cart
const EventEmitter = require('events')
const emitter = new EventEmitter()
 
//defining the shopping cart object
const shoppingCart = {
    items: [],

    addItem: (item) =>{
        shoppingCart.items.push(item)
        emitter.emit('addItem', item)
    },
    removeItem: (item) => {
        const index = shoppingCart.items.indexOf(item)
        if (index > -1){
            shoppingCart.items.splice(index, 1)
            emitter.emit('removeItem', item)
        }else{
            console.log(`Item: ${item} not found in the cart`)
        }
    },
    checkOut: ()=> {
        const totalCost = shoppingCart.items.reduce((acc, item) => acc + item.price, 0)
        emitter.emit('checkOut', totalCost)
    },
}
emitter.on('addItem', (item) => {
    console.log(`item "${item.name} added to cart"`)
})

emitter.on('removeItem', (item) => {
    console.log(`item "${item.name} removed to cart"`)
})

emitter.on('checkOut', (totalCost) => {
    console.log(`Checkout: Toal cost is  ${totalCost.toFixed(2)} `)
})
const items = [
    {name: 'Laptop', price: 999.99},
    {name: 'Smartphone', price: 1999.99},
    {name: 'Watch', price: 529.01},
]
shoppingCart.addItem(items[0])
shoppingCart.addItem(items[1])
shoppingCart.addItem(items[2])
shoppingCart.removeItem(items[0])
shoppingCart.checkOut()