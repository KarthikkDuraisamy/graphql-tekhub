const graphql = require('graphql');
const _= require('lodash');

const mongoose = require("mongoose");

const { GraphQLObjectType, GraphQLString, GraphQLID, GraphQLInt, GraphQLList, GraphQLSchema } = graphql;

const Book = require('../models/book');
const Author = require('../models/author');


/*dummy Data
var books= [
{id:"1", name:"Book1", genre:"Genre1", authorId:"2"},
{id:"2", name:"Book2", genre:"Genre2", authorId:"3"},
{id:"3", name:"Book3", genre:"Genre3", authorId:"1"},
{id:"4", name:"Book4", genre:"Genre4", authorId:"2"},
{id:"5", name:"Book5", genre:"Genre5", authorId:"3"},
{id:"6", name:"Book6", genre:"Genre6", authorId:"2"},
{id:"7", name:"Book7", genre:"Genre7", authorId:"3"},
{id:"8", name:"Book8", genre:"Genre8", authorId:"2"}
];

var authors = [
{id="1", name:"Author1", age:25},
{id="2", name:"Author2", age:27},
{id="3", name:"Author3", age:29}
];
*/

const BookType = new GraphQLObjectType  ({
    name: 'Book',
    fields: () =>  ({
        id: {type: GraphQLID},
        name: {type: GraphQLString},
        genre: {type: GraphQLString},
        author: {
            type: AuthorType,
            resolve(parent, args)   {
//                return _.find(books, {id: parent.authorId});
                return Book.findById(parent.authoId);
            }
        }
    })
});

const AuthorType = new GraphQLObjectType  ({
    name: 'Author',
    fields: () =>  ({
        id: {type: GraphQLID},
        name: {type: GraphQLString},
        age: {type: GraphQLInt},
        books:  {
            type:  new GraphQLList(BookType),
            resolve(parent,args)    {
                console.log('ParentId'+ parent.id);
                console.log('Arg Input'+ args.id);
//                return _.filter(books, { authorId: parent.id})
                return Author.find({authorId: parent.id});
            }
        }
    })
});


const RootQuery = new GraphQLObjectType ({
    name: 'RootQueryType',
    fields: {
        book: {
            type: BookType,
            args: { id: {type: GraphQLID}},
            resolve(parent, args)   {
                //code to get the date from db/source
                console.log('Inside Book Root Query');
                console.log(args);
                console.log(typeof(args.id));
 //               return _.find(books, {id: args.id});
                return Book.findById(args.id);
            }
        },
        author: {
            type: AuthorType,
            args: {id: {type: GraphQLID}},
            resolve(parent, args)   {
                console.log('Inside Author Root Query');
                console.log('Input Id'+args.id);
                //console.log('Parent id'+ parent.id);
//              return _.find(authors, {id: args.id});
                return Author.findById(args.id);
                console.log('end of AuthorType');


            }
        },
        books:  {
            type: new GraphQLList(BookType),
            resolve(parent,args)    {
//               return books;
                return Book.find();
            }
        },
        authors :   {
            type: new GraphQLList(AuthorType),
            resolve(parent, args)   {
//                return authors;
                return Author.find();
            }
        }
    }
});



const Mutation = new GraphQLObjectType ({
    name: 'Mutation',
    fields: {
        addAuthor: {
            type: AuthorType,
            args: {
                name: {type: GraphQLString},
                age: {type : GraphQLInt}
            }, 
            resolve: async (parent, args) => {


                try {
                    if(mongoose.connection.readyState !== 1) {
                        throw new Error("MongoDB is not connected");
                    }
                    let author = new Author ({
                        name: args.name,
                        age: args.age
                    });    
                    // Use await to ensure the save completes before returning
                    
                    return  await author.save();; // Return the saved author              
                } catch(err)    {
                    console.error('Error saving author:', err.message);
                    throw new Error('Error saving author'); // Propagate error
                }
            }
        },
        addBook:    {
            type: BookType,
            args:   {
                name: {type: GraphQLString},
                genre:  {type: GraphQLString},
                authorId: {type: GraphQLString}
            },
            resolve: async(parent, args)    =>  {
                try{
                    if(mongoose.connection.readyState !==1) {
                        throw new Error('MongoDB is not connected');
                    }
                    let book = new Book({
                        name: args.name,
                        genre: args.genre,
                        authoId: args.authorId
                    });    
                    return await book.save();;
                }    catch(err)    {
                    console.error('Error saving book:', err.message);
                    throw new Error('Error saving book'); // Propagate error
                }
            }
        }
    }
});


module.exports = new GraphQLSchema({
    query: RootQuery,
    mutation: Mutation
});