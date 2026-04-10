const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema/schema');
const mongoose = require('mongoose');

const app = express();


mongoose.connect("mongodb+srv://demoApp:demoApp@cluster0.6uv8s.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",{
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(()=>{
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
    startServer(); // Start GraphQL Server only after connection
    console.log('Back to Main');
    










    
})
.catch(err => console.error("MongoDB connection error:", err.message));

function startServer() {
    console.log('Inside startServer');
    // Your GraphQL server startup logic (Express, Apollo, etc.)
}



app.use('/graphql', graphqlHTTP({
    schema,
    graphiql : true,
}));

app.listen(4000, () => {
    console.log('Server is running in port 4000')
});