// const mongoose = require('mongoose');
// require('dotenv').config();
// const { Product } = require('../model/Product');
// const { Category } = require('../model/Category');
// const { Brand } = require('../model/Brand');

// // Initial Categories Data
// const categories = [
//   {
//     value: 'smartphones',
//     label: 'Smartphones',
//   },
//   {
//     value: 'laptops',
//     label: 'Laptops',
//   },
//   {
//     value: 'fragrances',
//     label: 'Fragrances',
//   },
//   {
//     value: 'skincare',
//     label: 'Skincare',
//   },
//   {
//     value: 'groceries',
//     label: 'Groceries',
//   },
//   {
//     value: 'home-decoration',
//     label: 'Home Decoration',
//   },
// ];

// // Initial Brands Data
// const brands = [
//   {
//     value: 'apple',
//     label: 'Apple',
//   },
//   {
//     value: 'samsung',
//     label: 'Samsung',
//   },
//   {
//     value: 'dell',
//     label: 'Dell',
//   },
//   {
//     value: 'hp',
//     label: 'HP',
//   },
// ];

// // Initial Products Data
// const products = [
//   {
//     title: "iPhone 14 Pro",
//     description: "Latest iPhone with dynamic island",
//     price: 999,
//     discountPercentage: 10.0,
//     rating: 4.5,
//     stock: 50,
//     brand: "apple",
//     category: "smartphones",
//     thumbnail: "https://i.dummyjson.com/data/products/1/thumbnail.jpg",
//     images: ["https://i.dummyjson.com/data/products/1/1.jpg"]
//   },
//   {
//     title: "Samsung Galaxy S23",
//     description: "Latest Samsung flagship phone",
//     price: 899,
//     discountPercentage: 15.0,
//     rating: 4.3,
//     stock: 45,
//     brand: "samsung",
//     category: "smartphones",
//     thumbnail: "https://i.dummyjson.com/data/products/2/thumbnail.jpg",
//     images: ["https://i.dummyjson.com/data/products/2/1.jpg"]
//   }
// ];

// const seedData = async () => {
//   try {
//     // Connect to MongoDB
//     await mongoose.connect(process.env.MONGODB_URL);
//     console.log('Connected to MongoDB');

//     // Delete existing data
//     await Product.deleteMany({});
//     await Category.deleteMany({});
//     await Brand.deleteMany({});
//     console.log('Deleted existing data');

//     // Insert new data
//     await Category.insertMany(categories);
//     await Brand.insertMany(brands);
    
//     // Add discountPrice to products before insertion
//     const productsWithDiscountPrice = products.map(product => ({
//       ...product,
//       discountPrice: Math.round(product.price * (1 - product.discountPercentage/100))
//     }));
//     await Product.insertMany(productsWithDiscountPrice);

//     console.log('Database seeded successfully');
//     process.exit(0);
//   } catch (error) {
//     console.error('Error seeding database:', error);
//     process.exit(1);
//   }
// };

// seedData();





const mongoose = require('mongoose');
require('dotenv').config();
const { Product } = require('../model/Product');
const { Category } = require('../model/Category');
const { Brand } = require('../model/Brand');

// Categories and Brands remain the same...
const categories = [
  { value: 'smartphones', label: 'smartphones' }, { value: 'laptops', label: 'laptops' }, { value: 'fragrances', label: 'fragrances' }, { value: 'skincare', label: 'skincare' }, { value: 'groceries', label: 'groceries' }, { value: 'home-decoration', label: 'home decoration' }, { value: 'furniture', label: 'furniture' }, { value: 'tops', label: 'tops' }, { value: 'womens-dresses', label: 'womens dresses' }, { value: 'womens-shoes', label: 'womens shoes' },
];
const brands = [
  { value: 'Apple', label: 'Apple' }, { value: 'Samsung', label: 'Samsung' }, { value: 'OPPO', label: 'OPPO' }, { value: 'Huawei', label: 'Huawei' }, { value: 'Microsoft Surface', label: 'Microsoft Surface' }, { value: 'Infinix', label: 'Infinix' }, { value: 'HP Pavilion', label: 'HP Pavilion' }, { value: 'Impression of Acqua Di Gio', label: 'Impression of Acqua Di Gio' }, { value: 'Royal_Mirage', label: 'Royal_Mirage' }, { value: 'Fog Scent Xpressio', label: 'Fog Scent Xpressio' },
];

// Initial Products Data with LOCAL paths
const products = [
  {
    title: 'iPhone SE',
    description: 'A classic design with modern power.',
    price: 993, discountPercentage: 12.96, rating: 4.69, stock: 94, brand: 'Apple', category: 'smartphones',
    thumbnail: 'https://media.wired.com/photos/5926ff707034dc5f91bed4cc/master/pass/iPhoneSE-ft.jpg',
    images: ['https://m.media-amazon.com/images/I/61TOWf11+jL._UF1000,1000_QL80_.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4e3W_tiDb7jdBPXaLDFC2sCIW4WUzGxok1g&s']
  },
  {
    title: 'iPhone X',
    description: 'A stunning all-screen design with a powerful A12 Bionic chip.',
    price: 1111, discountPercentage: 17.94, rating: 4.44, stock: 34, brand: 'Apple', category: 'smartphones',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrsfMikC8sz-ltSI1aGzhAnJBH6a-_pIJtCg&s',
    images: ['https://ola.tech/wp-content/uploads/2020/07/iphone-X-space-grey-back-2017.jpg', 'https://media.wired.com/photos/5b22c5c4b878a15e9ce80d92/master/pass/iphonex-TA.jpg']
  },
  {
    title: 'Samsung Galaxy S24 Ultra',
    description: 'Featuring a dynamic display and a pro-grade camera that goes beyond.',
    price: 1249, discountPercentage: 15.46, rating: 4.09, stock: 36, brand: 'Samsung', category: 'smartphones',
    thumbnail: 'https://s7d1.scene7.com/is/image/dmqualcommprod/galaxy-s24ultra-titaniumgray-device-spen-front',
    images: ['https://media.wired.com/photos/65a6c0640c15f050104f7819/3:2/w_2560%2Cc_limit/Gear-Samsung-Galaxy-S24-Ultra-SOURCE-Julian-Chokkattu.jpg']
  },
  {
    title: 'OPPO F19',
    description: 'Slim, sleek, and powerful. The OPPO F19 is designed to impress.',
    price: 300, discountPercentage: 17.91, rating: 4.3, stock: 123, brand: 'OPPO', category: 'smartphones',
    thumbnail: 'https://www.triveniworld.com/cdn/shop/products/oppo-f19-pro-fantasy-purple-8gb-ram-128gb-storage-refurbished-triveni-world-1.jpg?v=1736269276',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2yCgzhO_A77_P8cy_x5aFfjtTt2SAlSsbbw&s']
  },
  {
    title: 'Huawei P30',
    description: 'Rewrite the rules of photography with the groundbreaking Huawei P30.',
    price: 499, discountPercentage: 10.58, rating: 4.09, stock: 32, brand: 'Huawei', category: 'smartphones',
    thumbnail: 'https://m.media-amazon.com/images/I/6142PPCdOYL._UF1000,1000_QL80_.jpg',
    images: ['https://i.gadgets360cdn.com/products/large/1553612275_635_huawei_p30.jpg']
  },
  {
    title: 'MacBook Pro',
    description: 'The most powerful MacBook Pro ever. Supercharged by the M2 chip.',
    price: 1999, discountPercentage: 11.02, rating: 4.57, stock: 83, brand: 'Apple', category: 'laptops',
    thumbnail: 'https://inventstore.in/wp-content/uploads/2024/11/5-scaled.webp',
    images: ['https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/MacBook_Pro_16_%28M1_Pro%2C_2021%29_-_Wikipedia.jpg/1200px-MacBook_Pro_16_%28M1_Pro%2C_2021%29_-_Wikipedia.jpg', 'https://images-cdn.ubuy.co.in/650188aee584193d8350a66b-2022-apple-macbook-pro-laptop-with-m2.jpg']
  },
  {
    title: 'Samsung Galaxy Book',
    description: 'Ultralight design, powerful performance. The freedom to work and play anywhere.',
    price: 1499, discountPercentage: 4.15, rating: 4.25, stock: 50, brand: 'Samsung', category: 'laptops',
    thumbnail: 'https://m.media-amazon.com/images/I/71Y+AYbcZ3S.jpg',
    images: ['https://images.samsung.com/is/image/samsung/hk_en-feature-thin-as-a-smartphone--powerful-as-a-pc-458151171?$FB_TYPE_A_MO_JPG$']
  },
  {
    title: 'Microsoft Surface Laptop 4',
    description: 'Style and speed. Stand out on HD video calls backed by Studio Mics.',
    price: 1499, discountPercentage: 10.23, rating: 4.43, stock: 68, brand: 'Microsoft Surface', category: 'laptops',
    thumbnail: 'https://m.media-amazon.com/images/I/61D2zacMiPL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_PIRIOFOURANDHALF-medium,BottomLeft,30,-20_ZJPHNwYW4gZm9yZWdyb3VuZD0iIzU2NTk1OSIgZm9udD0iQW1hem9uRW1iZXIgNTAiID4zNjk8L3NwYW4+,500,900,420,420,0,0_QL100_.jpg',
    images: ['https://images.indianexpress.com/2021/04/Microsoft-Surface-Laptop-4.jpg']
  },
  {
    title: 'Dell G15',
    description: 'A premium and lightweight laptop for all your daily needs.',
    price: 1099, discountPercentage: 11.83, rating: 4.54, stock: 96, brand: 'Infinix', category: 'laptops',
    thumbnail: 'https://m.media-amazon.com/images/I/61-9M-wUoAL._UF1000,1000_QL80_.jpg',
    images: ['https://rukminim2.flixcart.com/image/704/844/xif0q/computer/d/n/g/-original-imahcyp6x9btnf8g.jpeg?q=90&crop=false']
  },
  {
    title: 'HP Pavilion Gaming Laptop',
    description: 'Sacrifice nothing with the thin and powerful HP Pavilion Gaming Laptop.',
    price: 1099, discountPercentage: 6.18, rating: 4.43, stock: 89, brand: 'HP Pavilion', category: 'laptops',
    thumbnail: 'https://images-cdn.ubuy.co.in/633ac3d5db44c968516c7482-hp-pavilion-gaming-15-inch-laptop-intel.jpg',
    images: ['https://5.imimg.com/data5/SELLER/Default/2021/12/LB/QW/FM/18222206/hp-pavilion-gaming-laptop-15-ec2145ax.jpg']
  },
  {
    title: 'Perfume Oil',
    description: 'A concentrated and long-lasting fragrance oil.',
    price: 13, discountPercentage: 8.4, rating: 4.26, stock: 65, brand: 'Impression of Acqua Di Gio', category: 'fragrances',
    thumbnail: 'https://5.imimg.com/data5/SELLER/Default/2023/6/314262235/XQ/UA/YV/39705198/concentrated-perfume-oil.png',
    images: ['https://images-cdn.ubuy.ae/63e4ee75b6cdf7554b1b23d2-hayward-enterprises-brand-perfume-oil.jpg']
  },
  {
    title: 'Brown Perfume',
    description: 'A rich and warm scent for men and women.',
    price: 40, discountPercentage: 15.66, rating: 4, stock: 52, brand: 'Royal_Mirage', category: 'fragrances',
    thumbnail: 'https://carltonlondon.co.in/cdn/shop/products/1_3f9633ac-77a5-46a8-9b9d-ca4c37ffa1e7.jpg?v=1744715920',
    images: ['https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/29932049/2024/9/7/1da103a5-d1c2-4220-9486-40264e3bbc961725722276783-Mamaearth-Men-Into-The-Woods-Eau-De-Parfum---100-ml-94117257-1.jpg']
  },
  {
    title: 'Fog Scent Xpressio Perfume',
    description: 'A cool and long-lasting perfume for men.',
    price: 13, discountPercentage: 8.14, rating: 4.59, stock: 61, brand: 'Fog Scent Xpressio', category: 'fragrances',
    thumbnail: 'https://m.media-amazon.com/images/I/814dy2LFpFL.jpg',
    images: ['https://images-eu.ssl-images-amazon.com/images/I/81h6BivA05L._AC_UL210_SR210,210_.jpg']
  },
  {
    title: 'Non-Alcoholic Perfume Oil',
    description: 'A pure, concentrated perfume oil without any alcohol.',
    price: 120, discountPercentage: 15.6, rating: 4.21, stock: 114, brand: 'Al Munakh', category: 'fragrances',
    thumbnail: 'https://5.imimg.com/data5/SELLER/Default/2023/12/364867403/VW/EN/AM/3074232/non-alcoholic-perfumes.jpg',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJoOkh7WultNxrr3BsaC7j1moCZvcvWwp69g&s']
  },
  {
    title: 'Eau De Perfume Spray',
    description: 'A high-quality, genuine spray perfume.',
    price: 30, discountPercentage: 10.99, rating: 4.7, stock: 105, brand: 'Lord - Al-Rehab', category: 'fragrances',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7MyLr1C6xMhurGNSL-Q0t8PSLtQdaGyOWrg&s',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWwUb93prJRuxHN78V9zYwxgrJXjAq3fSwvbpAzHEKexXvLe3GdFjT6OSmppnFr13T11I&usqp=CAU']
  },
  {
    title: 'Acid Serum',
    description: 'A replumping serum with 1.5% Hyaluronic Acid.',
    price: 19, discountPercentage: 13.31, rating: 4.83, stock: 110, brand: "L'Oreal Paris", category: 'skincare',
    thumbnail: 'https://www.thriveco.in/cdn/shop/files/61oEHpn0u8L._SL1500.webp?v=1730188212&width=500',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTllpo5IrW7mgkqLzw7qt9_V8-K4Ek6cP-zNA&s']
  },
  {
    title: 'Tea Tree Oil 30ml',
    description: 'Pure tea tree oil with natural antibacterial properties.',
    price: 12, discountPercentage: 4.09, rating: 4.52, stock: 78, brand: 'Hemani Tea', category: 'skincare',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRReUHA-_h_Z7lWrPUHcJzgsKIgX1NhIlu85g&s',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMERiCZcxqxRvSNNhljtL8SRm_bTq5lkR-FD-IkjSV6foTNDRH_VceiTYA82yT8YILIb0&usqp=CAU']
  },
  {
    title: 'Oil Free Moisturizer 100ml',
    description: 'An oil-free moisturizer with SPF 20.',
    price: 40, discountPercentage: 13.1, rating: 4.56, stock: 88, brand: 'Dermive', category: 'skincare',
    thumbnail: 'https://www.ceraveindia.com/-/media/project/loreal/brand-sites/cerave/americas/in/scx/products/pdp/packshots/moisturising-cream/moisturising-cream-454g-lg.jpg?rev=-1',
    images: ['https://m.media-amazon.com/images/I/6147cwOvHBL._UF1000,1000_QL80_.jpg']
  },
  {
    title: 'Skin Beauty Serum',
    description: 'A white rice and collagen serum for brighter skin.',
    price: 46, discountPercentage: 10.68, rating: 4.42, stock: 54, brand: 'ROREC White Rice', category: 'skincare',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlzbYPmRNb2Pwe58WtC-qWb-BZg-CW8RuTfA&s',
    images: ['https://global.beminimalist.co/cdn/shop/products/vitamin-c-10-serum-1200--2min-1645952199528.jpg?v=1670231629&width=480']
  },
  {
    title: 'Freckle Treatment Cream',
    description: 'A cream designed to help fade freckles and dark spots.',
    price: 70, discountPercentage: 16.99, rating: 4.06, stock: 140, brand: 'Fair & Clear', category: 'skincare',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS-hEE3sLMQIKBMZiiUf2geQpCjhAhPZdEUg&s',
    images: ['/https://m.media-amazon.com/images/I/71F16KVQnQL._SL1500_.jpg']
  },
];


const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('Connected to MongoDB');

    // Delete existing data
    await Product.deleteMany({});
    await Category.deleteMany({});
    await Brand.deleteMany({});
    console.log('Deleted existing data');

    // Insert new data
    await Category.insertMany(categories);
    await Brand.insertMany(brands);

    // Add discountPrice to products before insertion
    const productsWithDiscountPrice = products.map((product) => ({
      ...product,
      discountPrice: Math.round(
        product.price * (1 - product.discountPercentage / 100)
      ),
    }));
    await Product.insertMany(productsWithDiscountPrice);

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();