let store = {};

const AsyncStorageMock = {
  setItem: jest.fn((key, value) => {
    return new Promise((resolve, reject) => {
      store[key] = value;
      resolve(value);
    });
  }),
  getItem: jest.fn(key => {
    return new Promise((resolve, reject) => {
      resolve(store[key] ?? null);
    });
  }),
  removeItem: jest.fn(key => {
    return new Promise((resolve, reject) => {
      delete store[key];
      resolve();
    });
  }),
  clear: jest.fn(() => {
    return new Promise((resolve, reject) => {
      store = {};
      resolve();
    });
  }),
};

module.exports = AsyncStorageMock;
