require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const crypto = require("crypto");

const app = express();

app.use(express.json());

// MongoDB Connection
async function main() {
  try {
    const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/test";
    await mongoose.connect(mongoURI);
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.log(err);
  }
}

main();

app.get("/", (req, res) => {
  res.send("Server is Running...");
});

app.get("/product_1", (req, res) => {
  const products = [
    {
      id: crypto.randomUUID(),
      name: "Fresh Tomatoes",
      category: "Vegetables & Fruits",
      weight: "1 kg",
      price: 49,
      originalPrice: 60,
      discount: 18,
      rating: "4.8",
      stock: 120,
      deliveryTime: "16 MINS",
      description:
        "Fresh farm-picked tomatoes rich in vitamins and perfect for everyday cooking.",
      highlights: [
        "Farm Fresh",
        "100% Quality Checked",
        "Hygienically Packed",
        "Fast Delivery",
      ],
      image:
        "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Fresh Potatoes",
      category: "Vegetables & Fruits",
      weight: "1 kg",
      price: 35,
      originalPrice: 45,
      discount: 22,
      rating: "4.7",
      stock: 180,
      deliveryTime: "16 MINS",
      description: "Premium quality potatoes suitable for all kinds of recipes.",
      highlights: [
        "Fresh Stock",
        "Directly Sourced",
        "Clean & Packed",
      ],
      image:
        "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Fresh Onions",
      category: "Vegetables & Fruits",
      weight: "1 kg",
      price: 40,
      originalPrice: 50,
      discount: 20,
      rating: "4.6",
      stock: 150,
      deliveryTime: "16 MINS",
      description:
        "Fresh onions with excellent taste and longer shelf life.",
      highlights: [
        "Premium Quality",
        "Naturally Grown",
        "Fresh Packed",
      ],
      image:
        "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Banana",
      category: "Fruits",
      weight: "6 pcs",
      price: 55,
      originalPrice: 70,
      discount: 21,
      rating: "4.9",
      stock: 100,
      deliveryTime: "16 MINS",
      description:
        "Naturally sweet bananas packed with energy and nutrition.",
      highlights: [
        "Fresh",
        "Rich in Potassium",
        "Handpicked",
      ],
      image:
        "https://images.unsplash.com/photo-1574226516831-e1dff420e37f?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Red Apples",
      category: "Fruits",
      weight: "1 kg",
      price: 179,
      originalPrice: 220,
      discount: 19,
      rating: "4.8",
      stock: 90,
      deliveryTime: "16 MINS",
      description:
        "Juicy premium apples imported for the best taste.",
      highlights: [
        "Premium",
        "Sweet & Crispy",
        "Fresh",
      ],
      image:
        "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Amul Gold Milk",
      category: "Dairy",
      weight: "500 ml",
      price: 34,
      originalPrice: 36,
      discount: 5,
      rating: "4.9",
      stock: 250,
      deliveryTime: "10 MINS",
      description: "Fresh pasteurized full cream milk.",
      highlights: [
        "Rich Taste",
        "High Protein",
        "Daily Fresh",
      ],
      image:
        "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Brown Bread",
      category: "Bakery",
      weight: "400 g",
      price: 45,
      originalPrice: 50,
      discount: 10,
      rating: "4.5",
      stock: 80,
      deliveryTime: "16 MINS",
      description: "Soft and healthy brown bread for breakfast.",
      highlights: [
        "Healthy",
        "Freshly Baked",
        "High Fiber",
      ],
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Eggs",
      category: "Dairy",
      weight: "12 pcs",
      price: 89,
      originalPrice: 100,
      discount: 11,
      rating: "4.8",
      stock: 140,
      deliveryTime: "16 MINS",
      description: "Farm fresh eggs packed hygienically.",
      highlights: [
        "Protein Rich",
        "Farm Fresh",
        "Premium Quality",
      ],
      image:
        "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Fortune Sunflower Oil",
      category: "Cooking Essentials",
      weight: "1 L",
      price: 165,
      originalPrice: 190,
      discount: 13,
      rating: "4.7",
      stock: 60,
      deliveryTime: "18 MINS",
      description: "Healthy sunflower cooking oil.",
      highlights: [
        "Heart Healthy",
        "Refined Oil",
        "Trusted Brand",
      ],
      image:
        "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Tata Salt",
      category: "Cooking Essentials",
      weight: "1 kg",
      price: 28,
      originalPrice: 30,
      discount: 7,
      rating: "4.9",
      stock: 300,
      deliveryTime: "12 MINS",
      description: "Vacuum evaporated iodized salt.",
      highlights: [
        "Pure",
        "Iodized",
        "Trusted Brand",
      ],
      image:
        "https://images.unsplash.com/photo-1518110925495-5fe2fda0442f?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Maggi Noodles",
      category: "Snacks",
      weight: "280 g",
      price: 58,
      originalPrice: 65,
      discount: 11,
      rating: "4.9",
      stock: 200,
      deliveryTime: "10 MINS",
      description: "India's favourite instant noodles.",
      highlights: [
        "Ready in 2 Minutes",
        "Best Seller",
        "Tasty",
      ],
      image:
        "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Lay's Classic Chips",
      category: "Snacks",
      weight: "52 g",
      price: 20,
      originalPrice: 25,
      discount: 20,
      rating: "4.7",
      stock: 150,
      deliveryTime: "10 MINS",
      description: "Crispy salted potato chips.",
      highlights: [
        "Crunchy",
        "Best Snack",
        "Fresh Pack",
      ],
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Coca Cola",
      category: "Cold Drinks",
      weight: "750 ml",
      price: 40,
      originalPrice: 45,
      discount: 11,
      rating: "4.6",
      stock: 130,
      deliveryTime: "12 MINS",
      description: "Refreshing soft drink served chilled.",
      highlights: [
        "Refreshing",
        "Popular Drink",
        "Ice Cold",
      ],
      image:
        "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Bisleri Water",
      category: "Beverages",
      weight: "1 L",
      price: 20,
      originalPrice: 22,
      discount: 9,
      rating: "4.9",
      stock: 300,
      deliveryTime: "8 MINS",
      description: "Safe and purified drinking water.",
      highlights: [
        "Mineral Water",
        "Safe",
        "Fresh",
      ],
      image:
        "https://images.unsplash.com/photo-1564419320461-6870880221ad?w=500",
    },

    {
      id: crypto.randomUUID(),
      name: "Surf Excel Detergent",
      category: "Cleaning",
      weight: "1 kg",
      price: 210,
      originalPrice: 250,
      discount: 16,
      rating: "4.8",
      stock: 70,
      deliveryTime: "18 MINS",
      description:
        "Powerful detergent powder for deep stain removal.",
      highlights: [
        "Removes Tough Stains",
        "Fresh Fragrance",
        "Trusted Brand",
      ],
      image:
        "https://images.unsplash.com/photo-1583947582886-f40ec95dd752?w=500",
    },
  ];

  res.status(200).json({
    success: true,
    total: products.length,
    products,
  });
});

app.get("/product_2", (req, res) => {
  const products = [
    {
      id: crypto.randomUUID(),
      name: "Dettol Original Soap",
      category: "Personal Care",
      weight: "125 g",
      price: 45,
      originalPrice: 50,
      discount: 10,
      rating: "4.8",
      stock: 200,
      deliveryTime: "12 MINS",
      description: "Antibacterial bathing soap bar for daily germ protection.",
      highlights: [
        "100% Germ Protection",
        "Recommended by Doctors",
        "Fresh Fragrance",
      ],
      image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Dove Beauty Bar Soap",
      category: "Personal Care",
      weight: "100 g",
      price: 62,
      originalPrice: 70,
      discount: 11,
      rating: "4.9",
      stock: 150,
      deliveryTime: "12 MINS",
      description: "Gentle moisturizing cream bar for soft and smooth skin.",
      highlights: [
        "1/4 Moisturizing Cream",
        "Dermatologist Tested",
        "Gentle Cleansing",
      ],
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Colgate MaxFresh Toothpaste",
      category: "Personal Care",
      weight: "150 g",
      price: 95,
      originalPrice: 110,
      discount: 13,
      rating: "4.7",
      stock: 180,
      deliveryTime: "10 MINS",
      description: "Cooling crystals toothpaste for intense fresh breath.",
      highlights: [
        "Cooling Crystals",
        "Fresh Breath",
        "Cavity Protection",
      ],
      image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Fortune Royal Basmati Rice",
      category: "Atta & Rice",
      weight: "5 kg",
      price: 549,
      originalPrice: 650,
      discount: 15,
      rating: "4.8",
      stock: 50,
      deliveryTime: "25 MINS",
      description: "Long grain aromatic basmati rice ideal for biryani.",
      highlights: [
        "Extra Long Grain",
        "Rich Aroma",
        "Premium Quality",
      ],
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Aashirvaad Shudh Chakki Atta",
      category: "Atta & Rice",
      weight: "5 kg",
      price: 245,
      originalPrice: 280,
      discount: 12,
      rating: "4.9",
      stock: 90,
      deliveryTime: "20 MINS",
      description: "100% pure whole wheat flour for soft rotis.",
      highlights: [
        "0% Maida",
        "Rich in Fiber",
        "Soft Rotis",
      ],
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Everest Garam Masala",
      category: "Spices & Masalas",
      weight: "100 g",
      price: 82,
      originalPrice: 90,
      discount: 9,
      rating: "4.7",
      stock: 120,
      deliveryTime: "15 MINS",
      description: "Authentic blend of aromatic spices for Indian curries.",
      highlights: [
        "Authentic Flavor",
        "Rich Aroma",
        "Hygienically Packed",
      ],
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Tata Tea Premium",
      category: "Tea & Coffee",
      weight: "500 g",
      price: 260,
      originalPrice: 290,
      discount: 10,
      rating: "4.8",
      stock: 110,
      deliveryTime: "15 MINS",
      description: "Desh ki chai with rich taste and strong flavor.",
      highlights: [
        "Unique Blend",
        "Strong Flavor",
        "Fresh Tea Leaves",
      ],
      image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Nescafe Classic Coffee",
      category: "Tea & Coffee",
      weight: "50 g",
      price: 175,
      originalPrice: 195,
      discount: 10,
      rating: "4.9",
      stock: 140,
      deliveryTime: "12 MINS",
      description: "100% pure instant coffee powder for rich coffee experience.",
      highlights: [
        "Rich Aroma",
        "Instant Soluble",
        "Premium Beans",
      ],
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Cadbury Dairy Milk Silk",
      category: "Chocolates & Sweets",
      weight: "150 g",
      price: 175,
      originalPrice: 190,
      discount: 8,
      rating: "4.9",
      stock: 160,
      deliveryTime: "10 MINS",
      description: "Smooth, creamy chocolate bar for sweet cravings.",
      highlights: [
        "Silky Smooth",
        "Rich Milk Chocolate",
        "Best Seller",
      ],
      image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Head & Shoulders Shampoo",
      category: "Personal Care",
      weight: "340 ml",
      price: 285,
      originalPrice: 330,
      discount: 13,
      rating: "4.6",
      stock: 75,
      deliveryTime: "15 MINS",
      description: "Anti-dandruff shampoo for clean and healthy scalp.",
      highlights: [
        "Dandruff Free",
        "Smooth Hair",
        "Fresh Scent",
      ],
      image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500",
    },
  ];

  res.status(200).json({
    success: true,
    total: products.length,
    products,
  });
});

app.get("/product_3", (req, res) => {
  const products = [
    {
      id: crypto.randomUUID(),
      name: "Quaker Rolled Oats",
      category: "Breakfast",
      weight: "1 kg",
      price: 190,
      originalPrice: 225,
      discount: 15,
      rating: "4.8",
      stock: 100,
      deliveryTime: "14 MINS",
      description: "100% natural whole grain oats rich in dietary fiber.",
      highlights: [
        "100% Whole Grain",
        "Helps Reduce Cholesterol",
        "High Protein & Fiber",
      ],
      image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Kellogg's Corn Flakes",
      category: "Breakfast",
      weight: "475 g",
      price: 185,
      originalPrice: 210,
      discount: 12,
      rating: "4.7",
      stock: 120,
      deliveryTime: "14 MINS",
      description: "Crispy golden corn flakes enriched with vitamins and iron.",
      highlights: [
        "High in B Vitamins",
        "Iron Rich",
        "Crispy & Crunchy",
      ],
      image: "https://images.unsplash.com/photo-1521483451569-e33803c0330c?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Amul Pasteurised Butter",
      category: "Dairy & Spread",
      weight: "500 g",
      price: 275,
      originalPrice: 285,
      discount: 3,
      rating: "4.9",
      stock: 180,
      deliveryTime: "10 MINS",
      description: "Delicious salted butter made from pure milk fat.",
      highlights: [
        "Utterly Butterly Delicious",
        "Pure Milk Butter",
        "Kitchen Essential",
      ],
      image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Amul Processed Cheese Slices",
      category: "Dairy & Spread",
      weight: "200 g",
      price: 140,
      originalPrice: 150,
      discount: 6,
      rating: "4.8",
      stock: 130,
      deliveryTime: "10 MINS",
      description: "Rich and cheesy slices perfect for sandwiches and burgers.",
      highlights: [
        "10 Slices Pack",
        "Rich Calcium",
        "Melt in Mouth",
      ],
      image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Kissan Fresh Tomato Ketchup",
      category: "Sauces & Spreads",
      weight: "950 g",
      price: 135,
      originalPrice: 160,
      discount: 15,
      rating: "4.7",
      stock: 110,
      deliveryTime: "15 MINS",
      description: "Tangy tomato ketchup made with 100% real ripe tomatoes.",
      highlights: [
        "100% Real Tomatoes",
        "Tangy Taste",
        "Family Pack",
      ],
      image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Nutella Hazelnut Spread",
      category: "Sauces & Spreads",
      weight: "350 g",
      price: 380,
      originalPrice: 420,
      discount: 9,
      rating: "4.9",
      stock: 85,
      deliveryTime: "12 MINS",
      description: "Delicious cocoa hazelnut spread for toast, pancakes and crepes.",
      highlights: [
        "Real Hazelnuts",
        "Creamy Texture",
        "Imported Quality",
      ],
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "McCain French Fries",
      category: "Frozen Foods",
      weight: "425 g",
      price: 115,
      originalPrice: 130,
      discount: 11,
      rating: "4.6",
      stock: 95,
      deliveryTime: "15 MINS",
      description: "Crispy frozen potato fries ready to fry or bake.",
      highlights: [
        "Ready in 3 Mins",
        "Crispy Outside",
        "Trans Fat Free",
      ],
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Vim Lemon Dishwash Gel",
      category: "Cleaning & Household",
      weight: "750 ml",
      price: 195,
      originalPrice: 220,
      discount: 11,
      rating: "4.8",
      stock: 150,
      deliveryTime: "16 MINS",
      description: "Concentrated liquid dishwash gel infused with lemon power.",
      highlights: [
        "Power of 100 Lemons",
        "Removes Tough Grease",
        "No Residue",
      ],
      image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Harpic Power Plus Toilet Cleaner",
      category: "Cleaning & Household",
      weight: "1 L",
      price: 215,
      originalPrice: 240,
      discount: 10,
      rating: "4.8",
      stock: 140,
      deliveryTime: "16 MINS",
      description: "Disinfectant toilet cleaner gel for 10x stain removal.",
      highlights: [
        "Kills 99.9% Germs",
        "10x Stain Removal",
        "Fresh Fragrance",
      ],
      image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500",
    },
    {
      id: crypto.randomUUID(),
      name: "Pedigree Chicken & Vegetables Dog Food",
      category: "Pet Care",
      weight: "1.2 kg",
      price: 340,
      originalPrice: 380,
      discount: 10,
      rating: "4.7",
      stock: 60,
      deliveryTime: "20 MINS",
      description: "Complete nutrition dry food for adult dogs.",
      highlights: [
        "High Protein",
        "Strong Bones & Teeth",
        "Healthy Coat",
      ],
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500",
    },
  ];

  res.status(200).json({
    success: true,
    total: products.length,
    products,
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server Running at http://localhost:${PORT}`);
});