const fs = require('fs');

const menu = [
  // BURGERS
  { id:'b1', name:'Mini HFC Burger', desc:'HFC classic tenders, lechuga, salsa HFC.', price:3.70, cat:'burgers', img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=70', mods:{add:[{id:'cheese', name:'Queso extra', price:0.80}, {id:'bacon', name:'Bacon', price:1.00}], remove:[{id:'lettuce', name:'Sin lechuga', price:0}]} },
  { id:'b2', name:'HFC Burger', desc:'HFC classic tenders, pepinillos, cebolla morada, tomate, lechuga, salsa HFC.', price:6.00, cat:'burgers', img:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=70', mods:{add:[{id:'cheese', name:'Queso extra', price:0.80}, {id:'bacon', name:'Bacon', price:1.00}], remove:[{id:'onion', name:'Sin cebolla', price:0}, {id:'pickles', name:'Sin pepinillos', price:0}]} },
  { id:'b3', name:'HFC Burger Bakon', desc:'HFC classic tenders, pepinillos, cebolla morada, tomate, lechuga, bacón, salsa HFC.', price:6.70, cat:'burgers', img:'https://images.unsplash.com/photo-1594212805606-4ecb5b3d9c81?w=600&q=70', mods:{add:[{id:'cheese', name:'Queso extra', price:0.80}], remove:[{id:'onion', name:'Sin cebolla', price:0}]} },
  { id:'b4', name:'HFC Burger Cheese Bakon', desc:'HFC classic tenders, pepinillos, cebolla morada, tomate, lechuga, bacón, queso cheddar y salsa HFC.', price:7.30, cat:'burgers', img:'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=70', mods:{add:[{id:'bacon', name:'Bacon extra', price:1.00}], remove:[{id:'pickles', name:'Sin pepinillos', price:0}]} },
  { id:'b5', name:'HFC Klow', desc:'HFC classic tenders, pepinillos, ensalada coleslaw, lechuga y salsa HFC.', price:7.50, cat:'burgers', img:'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=70', mods:{add:[], remove:[{id:'pickles', name:'Sin pepinillos', price:0}]} },
  { id:'b6', name:'HFC Mango Burger', desc:'HFC classic tenders, mango, cebolla morada, salsa sweet chilli y curry mayo.', price:7.50, cat:'burgers', img:'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&q=70', mods:{add:[], remove:[{id:'onion', name:'Sin cebolla', price:0}]} },

  // WRAPS
  { id:'w1', name:'HFC Wrap', desc:'HFC classic tenders, lechuga, tomate, pepinillos, mayonesa o ketchup.', price:6.00, cat:'wraps', img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=70', mods:{add:[{id:'cheese', name:'Añadir queso', price:0.80}], remove:[{id:'tomato', name:'Sin tomate', price:0}]} },
  { id:'w2', name:'HFC Wrap Bakon', desc:'HFC classic tenders, bacón, lechuga, tomate, pepinillos, mayonesa o ketchup.', price:6.50, cat:'wraps', img:'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=70', mods:{add:[], remove:[{id:'bacon', name:'Sin bacón', price:0}]} },

  // ROLLS
  { id:'r1', name:'Ki Roll', desc:'HFC classic tenders, mango, cebolla morada, lechuga, sweet chilli sauce y curry mayo.', price:5.80, cat:'rolls', img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=70', mods:{add:[], remove:[{id:'onion', name:'Sin cebolla', price:0}]} },
  { id:'r2', name:'HFC Roll', desc:'HFC classic tenders, ensalada coleslaw, jalapeños, pepinillos y mayo-mostaza.', price:5.80, cat:'rolls', img:'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=70', mods:{add:[], remove:[{id:'jalapeno', name:'Sin jalapeños', price:0}]} },
  { id:'r3', name:'BBQ Roll', desc:'HFC classic tenders, salsa bbq, bacon halal, queso americano y mayo-mostaza.', price:6.20, cat:'rolls', img:'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=70', mods:{add:[], remove:[{id:'bbq', name:'Sin salsa BBQ', price:0}]} },
  { id:'r4', name:'Har Roll (Picante)', desc:'HFC classic tenders, salsa harissa, cebolla morada, mayonesa y mostaza.', price:5.80, cat:'rolls', img:'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=600&q=70', mods:{add:[], remove:[{id:'spicy', name:'No picante', price:0}]} },

  // POLLO
  { id:'p1', name:'4 Alitas de Pollo', desc:'Alitas clásicas (sin picante).', price:4.50, cat:'pollo', img:'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&q=70', mods:{add:[{id:'spicy', name:'Picante', price:0}], remove:[]} },
  { id:'p2', name:'6 Alitas de Pollo', desc:'Alitas clásicas (sin picante).', price:6.30, cat:'pollo', img:'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&q=70', mods:{add:[{id:'spicy', name:'Picante', price:0}], remove:[]} },
  { id:'p3', name:'3 Piezas de Pollo', desc:'Piezas de pollo clásico.', price:6.50, cat:'pollo', img:'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&q=70', mods:{add:[{id:'spicy', name:'Picante', price:0}], remove:[]} },
  { id:'p4', name:'4 Tenders de Pollo', desc:'Tenders de pollo clásico.', price:5.50, cat:'pollo', img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=70', mods:{add:[{id:'spicy', name:'Picante', price:0}], remove:[]} },

  // SALADS & SIDES
  { id:'s1', name:'HFC Salad', desc:'HFC classic tenders, lechuga, cebolla morada, tomate, queso cheddar y salsa HFC.', price:4.50, cat:'sides', img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=70', mods:{add:[], remove:[]} },
  { id:'s2', name:'Green House', desc:'Lechuga, cebolla morada, tomate, queso cheddar y vinagreta.', price:3.95, cat:'sides', img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=70', mods:{add:[], remove:[]} },
  { id:'s3', name:'Coleslaw', desc:'Col, zanahoria, mayonesa y crema agria.', price:2.95, cat:'sides', img:'https://images.unsplash.com/photo-1625938145289-2a1c3e1a0d8b?w=600&q=70', mods:{add:[], remove:[]} },
  { id:'s4', name:'Red Coleslaw (Picante)', desc:'Col, zanahoria, mayonesa y crema agria (picante).', price:2.95, cat:'sides', img:'https://images.unsplash.com/photo-1625938145289-2a1c3e1a0d8b?w=600&q=70', mods:{add:[], remove:[{id:'spicy', name:'No picante', price:0}]} },
  { id:'s5', name:'Mr Potatoe', desc:'Patatas fritas clásicas.', price:1.75, cat:'sides', img:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=70', mods:{add:[{id:'cheese', name:'Salsa de queso', price:0.80}, {id:'bacon', name:'Bacon', price:1.00}], remove:[{id:'salt', name:'Sin sal', price:0}]} },
  { id:'s6', name:'Mango Salad', desc:'Mango, cebolla morada, zanahoria y salsa sweet chilli.', price:2.95, cat:'sides', img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=70', mods:{add:[], remove:[]} },

  // DRINKS & DESSERTS
  { id:'dr1', name:'Refresco (330ml)', desc:'Coke, Fanta, Sprite.', price:2.70, cat:'drinks', img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=70', mods:{add:[], remove:[]} },
  { id:'dr2', name:'Zumos (200ml)', desc:'Naranja, Melocotón o Piña.', price:2.50, cat:'drinks', img:'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&q=70', mods:{add:[], remove:[]} },
  { id:'dr3', name:'Agua Mineral (500ml)', desc:'Agua mineral.', price:2.40, cat:'drinks', img:'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600&q=70', mods:{add:[], remove:[]} },
  { id:'dr4', name:'Estrella Galicia 0,0 (330ml)', desc:'Cerveza sin alcohol.', price:2.70, cat:'drinks', img:'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=600&q=70', mods:{add:[], remove:[]} },
  { id:'de1', name:'Sundae', desc:'Chocolate, Kinder, Chocolate Blanco, Caramelo, Chocnut, Dulce de Leche, Mango y Maracuyá.', price:3.70, cat:'desserts', img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=70', mods:{add:[{id:'kitkat', name:'KitKat', price:0.80}, {id:'oreo', name:'Oreo', price:0.80}], remove:[]} }
];

fs.writeFileSync('menu.json', JSON.stringify(menu, null, 2));
console.log('✅ Menu generated successfully with all 30+ items!');