// The event system is structured like this
// 1. Event emitter (The person pressing the door bell)(someone sends you a message on whatsapp)
// 2 The event (Door bell ringing)(your phone vibrates and shows pop up)
// 3 The event listener (Neighbor hearing the doorbell and responding)(you replying and checking the mesage)

// Example of simple event emitter and listener
const EventEmitter = require('events')
const home = new EventEmitter()

home.on('intruders', ()=> 
    console.log('Alert intruder detected'))
home.on('intruders', () => {
    console.log('Owner is notified')
})
console.log("Event Listeners  Attached")
home.emit('intruders')
console.log("Event emitted")