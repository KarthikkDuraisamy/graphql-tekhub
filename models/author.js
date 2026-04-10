const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const authorSchema = new Schema({
    name: String,
    age: Number
});

// Define the Author model with a specific collection name
const Author = mongoose.model('Author', authorSchema, 'authors');
 // 'authors' is the collection name


 module.exports = Author;
