const mongoose=require('mongoose')
const { title } = require('process')

const noteSchema=new mongoose.Schema({
    title:String,
    description:String
})


const noteModel=mongoose.model('note',noteSchema)

module.exports=noteModel