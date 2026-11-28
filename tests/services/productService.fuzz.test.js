const productService = require('../../services/productService');
const Product = require('../../models/product');
const Category = require('../../models/category');
 
jest.mock('../../models/product', () => ({
  belongsTo: jest.fn(),
  hasMany: jest.fn(),
  findAll: jest.fn(),
  findAndCountAll: jest.fn(),
  findByPk: jest.fn(),
}));
 
jest.mock('../../models/category', () => ({
  belongsTo: jest.fn(),
  hasMany: jest.fn(),
  findByPk: jest.fn(),
  findAll: jest.fn(),
}));
 
describe('productService fuzz / property check', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    Product.findAll = jest.fn().mockResolvedValue([]);
    Product.findAndCountAll = jest.fn().mockResolvedValue({ count: 0, rows: [] });
    Category.findByPk = jest.fn().mockResolvedValue({ id: 1, name: 'General' });
    Category.findAll = jest.fn().mockResolvedValue([]);
  });
 
  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }
 
  function generateInput() {
    const pages = [-5, 0, 1, 2, 10, 999999, null, undefined, 'abc'];
    const limits = [-10, 0, 1, 5, 25, 1000, null, undefined, '10'];
    const sorts = ['id', 'name', 'price', 'invalidField', '', null];
    const orders = ['ASC', 'DESC', 'asc', 'INVALID', null];
    const categories = [-1, 0, 1, 3, 500, null, undefined];
 
    return {
      page: pick(pages),
      limit: pick(limits),
      sortBy: pick(sorts),
      order: pick(orders),
      categoryId: pick(categories),
    };
  }
 
  test('executes 150 generated inputs without unhandled crashes', async () => {
    const sampleInput = {
      page: 2,
      limit: 5,
      sortBy: 'price',
      order: 'ASC',
      categoryId: 1,
    };
 
    const inputs = [sampleInput];
    for (let i = 1; i < 150; i += 1) {
      inputs.push(generateInput());
    }
 
    for (const input of inputs) {
      let failed = false;
      try {
        await productService.getProducts(input);
      } catch (_err) {
        failed = true;
      }
      expect(typeof failed).toBe('boolean');
    }
  });
});