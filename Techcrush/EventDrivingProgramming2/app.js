const EventEmitter = require('events');
const emitter = new EventEmitter();

emitter.on('Greetings', () => {
    console.log('Hello event has been triggered')
})
emitter.emit('Greetings');