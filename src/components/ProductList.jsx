import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductList.css";

const ProductList = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showCategories, setShowCategories] = useState(true);
  const navigate = useNavigate();

  // Load existing cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const allProducts = {
    // ------------------- Hair Care -------------------
    Shampoo: [
      {
        id: 1,
        name: "Pantene Lively Clean Shampoo",
        description: "Removes oil and dirt for lively, refreshed hair.",
        price: "₹350",
        rating: 4.5,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSE-CMyt6kjs8Z-YZsX6g8nkyyYzaLVGdI-COut66XpJgicKP9Yl0wG3-ObzlxJZ2kfCrFeh_j3l1PO0-EvriT0VPnJP3X355oEUoUtqwH1LODRITPVd2--rXyYaNS1L0f5&usqp=CAc",
      },
      {
        id: 2,
        name: "Tresemme Smooth & Shine Shampoo",
        description: "Gives soft, shiny, and manageable hair.",
        price: "₹420",
        rating: 4.7,
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT1U22KL-1heWZKglrEiqcKBu3ZAtjKNwjQqOuevOag6_jcxVAb4kHf3Iq055x_yktOozy_VLilBMeYzxk1RJod5HPI7Hr9V9UuCRsV44wxDebkD_9Y-9sZ4rOlhS35Zl-tSA&usqp=CAc",
      },
      {
        id: 3,
        name: "L'Oreal Total Repair 5 Shampoo",
        description: "Repairs damaged hair and restores strength.",
        price: "₹399",
        rating: 4.6,
        image: "data:image/jpeg;base64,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",
      },
    ],

    Conditioner: [
      {
        id: 4,
        name: "Dove Intense Repair Conditioner",
        description: "Deeply nourishes and repairs damaged hair.",
        price: "₹380",
        rating: 4.6,
        image: "data:image/jpeg;base64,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",
      },
      {
        id: 5,
        name: "L'Oreal Smooth Intense Conditioner",
        description: "Smoothens frizzy hair with long-lasting softness.",
        price: "₹410",
        rating: 4.4,
        image: "data:image/jpeg;base64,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",
      },
      {
        id: 6,
        name: "Tresemme Keratin Smooth Conditioner",
        description: "Infused with keratin and argan oil for silky hair.",
        price: "₹450",
        rating: 4.8,
        image: "data:image/jpeg;base64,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",
      },
    ],

    "Hair Mask": [
      {
        id: 7,
        name: "Mamaearth Argan Hair Mask",
        description: "Repairs frizzy and dry hair with natural oils.",
        price: "₹549",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61qgecKUn6L._SL1500_.jpg",
      },
      {
        id: 8,
        name: "L'Oreal Total Repair 5 Mask",
        description: "Deep repair treatment for damaged hair.",
        price: "₹499",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61U05q01q8L._SL1500_.jpg",
      },
      {
        id: 9,
        name: "WOW 10-in-1 Hair Mask",
        description: "Strengthens weak and dull hair naturally.",
        price: "₹570",
        rating: 4.5,
        image: "https://m.media-amazon.com/images/I/71-rlQeZfiL._SL1500_.jpg",
      },
    ],

    "Hair Serum": [
      {
        id: 10,
        name: "L'Oreal Extraordinary Oil Serum",
        description: "Adds instant shine and smoothness.",
        price: "₹600",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/71T-EqQzUBL._SL1500_.jpg",
      },
      {
        id: 11,
        name: "Livon Hair Serum",
        description: "Gives smooth and frizz-free hair instantly.",
        price: "₹250",
        rating: 4.3,
        image: "https://m.media-amazon.com/images/I/71ZkOk7nL3L._SL1500_.jpg",
      },
      {
        id: 12,
        name: "Streax Hair Serum",
        description: "Protects hair from dryness and dullness.",
        price: "₹220",
        rating: 4.4,
        image: "https://m.media-amazon.com/images/I/61NfM1r+NEL._SL1500_.jpg",
      },
    ],

    // ------------------- Skincare -------------------
    Sunscreen: [
      {
        id: 13,
        name: "Neutrogena Ultra Sheer Dry-Touch SPF 50+",
        description: "Lightweight, non-greasy sunscreen for daily use.",
        price: "₹599",
        rating: 4.8,
        image: "https://m.media-amazon.com/images/I/61uT6kBAhxL._SL1500_.jpg",
      },
      {
        id: 14,
        name: "La Shield SPF 40 Sunscreen Gel",
        description: "Oil-free sunscreen for sensitive skin.",
        price: "₹630",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61hAzFKZcnL._SL1500_.jpg",
      },
      {
        id: 15,
        name: "Lotus Herbals Safe Sun SPF 50",
        description: "Matte-look formula suitable for oily skin.",
        price: "₹395",
        rating: 4.4,
        image: "https://m.media-amazon.com/images/I/61JDaXFCb3L._SL1500_.jpg",
      },
    ],

    Toner: [
      {
        id: 16,
        name: "Plum Green Tea Toner",
        description: "Alcohol-free toner that tightens pores.",
        price: "₹399",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61mA87LFEoL._SL1500_.jpg",
      },
      {
        id: 17,
        name: "Biotique Cucumber Pore Tightening Toner",
        description: "Refreshes and tones skin naturally.",
        price: "₹175",
        rating: 4.5,
        image: "https://m.media-amazon.com/images/I/61Ut4hbRE9L._SL1500_.jpg",
      },
      {
        id: 18,
        name: "The Derma Co Pore Minimizing Toner",
        description: "Controls oil and minimizes pores.",
        price: "₹499",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61HjVfUbtJL._SL1500_.jpg",
      },
    ],

    "Face Serum": [
      {
        id: 19,
        name: "Minimalist Niacinamide 10% Serum",
        description: "Reduces acne marks and improves texture.",
        price: "₹599",
        rating: 4.8,
        image: "https://m.media-amazon.com/images/I/51ULwQ0HT9L._SL1500_.jpg",
      },
      {
        id: 20,
        name: "L'Oreal Revitalift Hyaluronic Acid Serum",
        description: "Hydrates and plumps skin instantly.",
        price: "₹799",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61oRnqEzTUL._SL1500_.jpg",
      },
      {
        id: 21,
        name: "The Ordinary Vitamin C Serum",
        description: "Brightens skin and fades dark spots.",
        price: "₹950",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61HnZa7mAoL._SL1500_.jpg",
      },
    ],

    "Night Cream": [
      {
        id: 22,
        name: "Olay Regenerist Night Cream",
        description: "Hydrates and firms skin overnight.",
        price: "₹999",
        rating: 4.8,
        image: "https://m.media-amazon.com/images/I/61BdEcezWGL._SL1500_.jpg",
      },
      {
        id: 23,
        name: "Pond's Age Miracle Night Cream",
        description: "Reduces fine lines and promotes glow.",
        price: "₹699",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61oVtJ5MQGL._SL1500_.jpg",
      },
      {
        id: 24,
        name: "MCaffeine Night Cream",
        description: "Tones skin with coffee and vitamin E.",
        price: "₹575",
        rating: 4.5,
        image: "https://m.media-amazon.com/images/I/71MzxI+7yDL._SL1500_.jpg",
      },
    ],

    // ------------------- Body & Spa -------------------
    "Body Lotion": [
      {
        id: 25,
        name: "Nivea Nourishing Body Milk",
        description: "Deep moisturization for dry skin.",
        price: "₹450",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61v8T2ZFejL._SL1500_.jpg",
      },
      {
        id: 26,
        name: "Vaseline Intensive Care Body Lotion",
        description: "Heals dry skin with micro-droplets of Vaseline jelly.",
        price: "₹399",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61Q7+M4H6GL._SL1500_.jpg",
      },
      {
        id: 27,
        name: "Mamaearth Ubtan Body Lotion",
        description: "Brightens and nourishes skin with turmeric.",
        price: "₹499",
        rating: 4.5,
        image: "https://m.media-amazon.com/images/I/61n+Bt3R5zL._SL1500_.jpg",
      },
    ],

    "Massage Oil": [
      {
        id: 28,
        name: "Himalaya Stress Relief Massage Oil",
        description: "Relaxes muscles and relieves tension.",
        price: "₹250",
        rating: 4.5,
        image: "https://m.media-amazon.com/images/I/61SyO7IR6LL._SL1500_.jpg",
      },
      {
        id: 29,
        name: "Khadi Herbal Massage Oil",
        description: "Natural ingredients that improve circulation.",
        price: "₹320",
        rating: 4.4,
        image: "https://m.media-amazon.com/images/I/61rZJXwRZsL._SL1500_.jpg",
      },
      {
        id: 30,
        name: "Biotique Bio Citron Massage Oil",
        description: "Tones and rejuvenates body skin.",
        price: "₹375",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61CTBYb5WwL._SL1500_.jpg",
      },
    ],

    "Body Scrub": [
      {
        id: 31,
        name: "MCaffeine Coffee Body Scrub",
        description: "Exfoliates and removes tan gently.",
        price: "₹449",
        rating: 4.8,
        image: "https://m.media-amazon.com/images/I/61M4Sx2CfRL._SL1500_.jpg",
      },
      {
        id: 32,
        name: "The Body Shop Shea Scrub",
        description: "Nourishes and smooths dry skin.",
        price: "₹995",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61XvUGGZ8OL._SL1500_.jpg",
      },
      {
        id: 33,
        name: "Dove Exfoliating Body Polish",
        description: "Leaves skin soft and glowing.",
        price: "₹650",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/71cQocdKc2L._SL1500_.jpg",
      },
    ],

    "Bath Salt": [
      {
        id: 34,
        name: "The Body Shop Himalayan Bath Salt",
        description: "Relaxes muscles and detoxifies skin.",
        price: "₹899",
        rating: 4.8,
        image: "https://m.media-amazon.com/images/I/61uQBtYeWFL._SL1500_.jpg",
      },
      {
        id: 35,
        name: "Soulflower Lavender Bath Salt",
        description: "Calms mind and soothes sore muscles.",
        price: "₹599",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61U2-KUBSFL._SL1500_.jpg",
      },
      {
        id: 36,
        name: "Tree Hut Epsom Salt Soak",
        description: "Exfoliates and refreshes tired skin.",
        price: "₹750",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61jAgbpQ6eL._SL1500_.jpg",
      },
    ],

    // ------------------- Tools & Accessories -------------------
    "Hair Dryer": [
      {
        id: 37,
        name: "Philips HP8120 Hair Dryer",
        description: "Compact, foldable, and easy to carry.",
        price: "₹1,099",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61SMkFE8DML._SL1500_.jpg",
      },
      {
        id: 38,
        name: "Havells Compact Hair Dryer",
        description: "Quick drying with heat balance technology.",
        price: "₹1,249",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61KD69ErT2L._SL1500_.jpg",
      },
      {
        id: 39,
        name: "Dyson Supersonic Hair Dryer",
        description: "Fast drying with intelligent heat control.",
        price: "₹32,900",
        rating: 4.9,
        image: "https://m.media-amazon.com/images/I/71W8zL0YraL._SL1500_.jpg",
      },
    ],

    Straightener: [
      {
        id: 40,
        name: "Philips Selfie Straightener HP8302",
        description: "Ceramic plates for smooth straight hair.",
        price: "₹1,299",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61WSE1KR1zL._SL1500_.jpg",
      },
      {
        id: 41,
        name: "Havells Wide Plate Straightener",
        description: "Heats up quickly for easy styling.",
        price: "₹1,499",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61OnuF4AUXL._SL1500_.jpg",
      },
      {
        id: 42,
        name: "Dyson Corrale Straightener",
        description: "Cordless straightener with intelligent heat control.",
        price: "₹34,900",
        rating: 4.9,
        image: "https://m.media-amazon.com/images/I/71+ZBvQ2b9L._SL1500_.jpg",
      },
    ],

    "Curling Iron": [
      {
        id: 43,
        name: "Vega Long Curl Hair Curler",
        description: "Creates natural curls with ceramic coating.",
        price: "₹1,899",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61IuCvmGYvL._SL1500_.jpg",
      },
      {
        id: 44,
        name: "Havells Curling Wand",
        description: "Salon-style curls with adjustable temperature.",
        price: "₹2,299",
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61C+zEt+zHL._SL1500_.jpg",
      },
      {
        id: 45,
        name: "Dyson Airwrap Multi-Styler",
        description: "Curls, waves, and dries with no heat damage.",
        price: "₹44,900",
        rating: 4.9,
        image: "https://m.media-amazon.com/images/I/81Q6H43UEaL._SL1500_.jpg",
      },
    ],
  };

  const products = selectedCategory ? allProducts[selectedCategory] || [] : [];

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    let updatedCart;
    if (existing) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }
    setCart(updatedCart);
    
    // Navigate to cart page after adding item
    navigate('/cart');
  };

  const buyNow = (product) => {
    addToCart(product);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setShowCategories(false);
  };

  const handleBackToCategories = () => {
    setShowCategories(true);
    setSelectedCategory(null);
  };

  // Group categories for better organization
  const categorizedProducts = {
    "Hair Care": ["Shampoo", "Conditioner", "Hair Mask", "Hair Serum"],
    "Skincare": ["Sunscreen", "Toner", "Face Serum", "Night Cream"],
    "Body & Spa": ["Body Lotion", "Massage Oil", "Body Scrub", "Bath Salt"],
    "Tools & Accessories": ["Hair Dryer", "Straightener", "Curling Iron"],
  };

  return (
    <div className="product-list-page">
      {showCategories ? (
        <div>
          <div className="header-section">
            <h1 className="page-title">Our Premium Products</h1>
          </div>
          <div className="categories-view">
            <p className="subtitle">
              Discover luxury beauty, hair, and skincare essentials curated just for you.
            </p>
            
            <div className="category-list">
              {Object.keys(categorizedProducts).map((mainCategory) => (
                <div key={mainCategory} className="main-category-card">
                  <h2 className="main-category-title">{mainCategory}</h2>
                  <div className="subcategory-buttons">
                    {categorizedProducts[mainCategory].map((subCategory) => (
                      <button
                        key={subCategory}
                        className="subcategory-btn"
                        onClick={() => handleCategorySelect(subCategory)}
                      >
                        {subCategory}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="products-view">
          <button className="back-btn" onClick={handleBackToCategories}>
            ← Back to Categories
          </button>

          <h2 className="category-title">{selectedCategory}</h2>

          <div className="product-grid">
            {products.length > 0 ? (
              products.map((product) => (
                <div key={product.id} className="product-card">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="description">{product.description}</p>
                    <p className="price">{product.price}</p>
                    <p className="rating">⭐ {product.rating}</p>

                    <div className="btn-group">
                      <button
                        className="add-btn"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                      <button className="buy-btn" onClick={() => buyNow(product)}>
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-products">No products available in this category.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;