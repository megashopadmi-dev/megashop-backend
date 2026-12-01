const Category = require("../mongo/models/category");
const Product = require("../mongo/models/product");

const resolvers = {
  Query: {
    hello: () => {
      return "hola";
    },
    categories: async () => {
      return Category.find();
    },
    category: async (root, { id }) => {
      const category = await Category.findOne({
        _id: id,
      });
      return category;
    },

    products: async () => {
      return Product.find().populate("category");
    },
  },

  Mutation: {
    createCategory: async (root, { name, description, image }) => {
      return Category.create({ name, description, image });
    },
    createProduct: async (
      root,
      {
        category,
        name,
        description,
        image,
        pricePvp,
        pricePartnetPercentage,
        pricePartnetValue,
        priceVipPercentage,
        priceVipValue,
        include,
        specifications,
      }
    ) => {
      return Product.create({
        category,
        name,
        description,
        image,
        pricePvp,
        pricePartnetPercentage,
        pricePartnetValue,
        priceVipPercentage,
        priceVipValue,
        include,
        specifications,
      });
    },
  },
};

module.exports = { resolvers };
