const mongoose=require('mongoose')

async function connectDb() {
    await mongoose.connect('mongodb+srv://Huzaifa:Huzaifa%4066@cluster0.rqh23jv.mongodb.net/halley')
    console.log('Database connected')
}

module.exports=connectDb