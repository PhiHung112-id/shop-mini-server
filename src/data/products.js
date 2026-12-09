export const products = [
    {"id": 1, "name": "Porsche 911 GT3", "price": 15900000000, "category": "Porsche", "stock": 12},
    {"id": 2, "name": "Porsche Taycan Turbo S", "price": 6490000000, "category": "Porsche", "stock": 5},
    {"id": 54, "name": "Porsche Macan 4 Electric", "price": 3660000000, "category": "Porsche", "stock": 4},
    {"id": 3, "name": "BMW M4 Competition", "price": 5290000000, "category": "BMW", "stock": 0},
    {"id": 7, "name": "BMW X5 M Competition", "price": 7390000000, "category": "BMW", "stock": 5},
    {"id": 8, "name": "BMW M340i xDrive", "price": 3250000000, "category": "BMW", "stock": 3},
    {"id": 4, "name": "Toyota Corolla Cross Hybrid", "price": 799000000, "category": "Toyota", "stock": 20},
    {"id": 14, "name": "Toyota Camry Hybrid", "price": 1560000000, "category": "Toyota", "stock": 3},
    {"id": 46, "name": "Toyota RAV4 Hybrid", "price": 1730000000, "category": "Toyota", "stock": 2},
    {"id": 5, "name": "VinFast VF 6", "price": 669000000, "category": "VinFast", "stock": 8},
    {"id": 28, "name": "VinFast VF 8 Plus", "price": 1099000000, "category": "VinFast", "stock": 2},
    {"id": 81, "name": "VinFast VF 7", "price": 859000000, "category": "VinFast", "stock": 0}
];

let nextId = Math.max(...products.map(p => p.id)) + 1;

export const generateId = () => nextId++;
