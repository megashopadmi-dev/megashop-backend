const { gql } = require("apollo-server-express");

const typeDefs = gql`
  type Query {
    hello: String
    categories: [Category]
    category(id: String!): Category
    products: [Product]
  }

  type Category {
    _id: String
    name: String
    description: String
    available: Boolean
    image: String
  }

  type Product {
    _id: String
    category: Category
    name: String
    description: String
    available: Boolean
    image: String
    pricePvp: Float
    pricePartnetPercentage: Float
    pricePartnetValue: Float
    priceVipPercentage: Float
    priceVipValue: Float
    slug: String
    include: String
    specifications: String
  }

  type Mutation {
    createCategory(
      name: String!
      description: String!
      image: String!
    ): Category!

    createProduct(
      category: String!
      name: String!
      description: String!
      image: String!
      pricePvp: Float!
      pricePartnetPercentage: Float!
      pricePartnetValue: Float!
      priceVipPercentage: Float!
      priceVipValue: Float!
      include: String!
      specifications: String!
    ): Product!
  }
`;
module.exports = { typeDefs };
