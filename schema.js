const {buildSchema} = require('graphql');

const schema = buildSchema(`
    type Detail {
      _id: ID!
      name: String!
      number: String!
      material: String
      created: String
    }
    
    input DetailInput {
      name: String!
      number: String!
      material: String
    }
    
     input DetailsInput {
      id: ID!
      quantity: Int!
    }
    
    type Product {
      _id: ID!
      name: String!
      description: String
      details: [ProductPart]
    }
    
     input ProductInput {
        name: String!
        description: String
        detailIds: [DetailsInput]
    }
    
    type ProductPart {
      detail: Detail!
      quantity: Int!
    }
    
    type Query {
      getAllDetails: [Detail]
      getDetail(id: ID!): Detail
    
      getAllProducts: [Product]      
      getProduct(id: ID!): Product
    }
    
    type Mutation {
      createDetail(input: DetailInput): Detail
      updateDetail(id: ID!, input: DetailInput): Detail
      deleteDetail(id: ID!): Detail
    
      createProduct(input: ProductInput): Product
      updateProduct(id: ID!, input: ProductInput): Product
      deleteProduct(id: ID!): Product
    }
`);

module.exports = schema;