import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaWhatsapp, FaThLarge, FaShoppingCart, FaPepperHot, 
  FaLeaf, FaAppleAlt, FaCheese, FaBreadSlice, FaSnowflake
} from 'react-icons/fa';
import './ProductsPage.css';

const categoriesData = [
  { 
    id: 'all', 
    name: 'All Items', 
    icon: <FaThLarge />, 
    bannerImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1600'
  },
  { 
    id: 'grocery', 
    name: 'Grocery Items', 
    icon: <FaShoppingCart />, 
    bannerImage: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=1600'
  },
  { 
    id: 'masala', 
    name: 'Masala Items', 
    icon: <FaPepperHot />, 
    bannerImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=1600'
  },
  { 
    id: 'vegetables', 
    name: 'Vegetables', 
    icon: <FaLeaf />, 
    bannerImage: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&q=80&w=1600'
  },
  { 
    id: 'sweets', 
    name: 'Sweets', 
    icon: <FaAppleAlt />, 
    bannerImage: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=1600'
  },
  { 
    id: 'frozen', 
    name: 'Frozen / Deep Freeze Items', 
    icon: <FaSnowflake />, 
    bannerImage: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2a09c?auto=format&fit=crop&q=80&w=1600'
  },
];

// Using 100% reliable category banner images as product images to guarantee visibility
const groceryImg = 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=400';
const masalaImg = 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=400';
const vegImg = 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&q=80&w=400';
const fruitImg = 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400';
const dairyImg = 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&q=80&w=400';
const bakeryImg = 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400';
const frozenImg = 'https://images.unsplash.com/photo-1588964895597-cfccd6e2a09c?auto=format&fit=crop&q=80&w=400';

const mockProducts = [
  // Grocery
  { id: 1, categoryId: 'grocery', name: 'Basmati Rice', weight: '5KG', image: '/images/basmati_rice.png', stock: 50 },
  { id: 2, categoryId: 'grocery', name: 'Sunflower Oil', weight: '1L', image: '/images/sunflower_oil.png', stock: 20 },
  { id: 3, categoryId: 'grocery', name: 'Toor Dal', weight: '1KG', image: '/images/toor_dal.png', stock: 0 },
  { id: 4, categoryId: 'grocery', name: 'Red Lentils', weight: '1KG', image: '/images/red_lentils.png', stock: 30 },
  { id: 5, categoryId: 'grocery', name: 'Wheat Flour', weight: '5KG', image: '/images/wheat_flour.png', stock: 15 },
  { id: 6, categoryId: 'grocery', name: 'White Sugar', weight: '1KG', image: '/images/white_sugar.png', stock: 0 },
  { id: 7, categoryId: 'grocery', name: 'Sea Salt', weight: '1KG', image: '/images/sea_salt.png', stock: 100 },
  
  // Masala
  { id: 8, categoryId: 'masala', name: 'Curry Powder', weight: '500G', image: '/images/curry_powder.png', stock: 40 },
  { id: 9, categoryId: 'masala', name: 'Chili Powder', weight: '500G', image: '/images/chili_powder.png', stock: 25 },
  { id: 10, categoryId: 'masala', name: 'Turmeric Powder', weight: '500G', image: '/images/turmeric_powder.png', stock: 60 },
  { id: 11, categoryId: 'masala', name: 'Garam Masala', weight: '250G', image: '/images/garam_masala.png', stock: 0 },

  // Vegetables
  { id: 12, categoryId: 'vegetables', name: 'Fresh Tomatoes', weight: '1KG', image: '/images/fresh_tomatoes.png', stock: 15 },
  { id: 13, categoryId: 'vegetables', name: 'Fresh Potatoes', weight: '1KG', image: '/images/fresh_potatoes.png', stock: 20 },
  { id: 14, categoryId: 'vegetables', name: 'Fresh Onions', weight: '1KG', image: '/images/fresh_onions.png', stock: 30 },
  { id: 15, categoryId: 'vegetables', name: 'Carrots', weight: '1KG', image: '/images/carrots.png', stock: 0 },
  { id: 16, categoryId: 'vegetables', name: 'Cabbage', weight: '1PC', image: '/images/fresh_onions.png', stock: 10 },
  { id: 17, categoryId: 'vegetables', name: 'Green Beans', weight: '500G', image: '/images/fresh_potatoes.png', stock: 5 },

  // Fruits (Mapped to grocery)
  { id: 18, categoryId: 'grocery', name: 'Red Apples', weight: '1KG', image: '/images/apples_fruits.png', stock: 40 },
  { id: 19, categoryId: 'grocery', name: 'Bananas', weight: '1KG', image: '/images/apples_fruits.png', stock: 0 },
  { id: 20, categoryId: 'grocery', name: 'Oranges', weight: '1KG', image: '/images/apples_fruits.png', stock: 25 },
  { id: 21, categoryId: 'grocery', name: 'Fresh Mangoes', weight: '1KG', image: '/images/apples_fruits.png', stock: 15 },
  { id: 22, categoryId: 'grocery', name: 'Papaya', weight: '1PC', image: '/images/apples_fruits.png', stock: 8 },
  
  // Dairy (Mapped to grocery)
  { id: 23, categoryId: 'grocery', name: 'Fresh Milk', weight: '1L', image: '/images/fresh_milk.png', stock: 50 },
  { id: 24, categoryId: 'grocery', name: 'Cheddar Cheese', weight: '200G', image: '/images/fresh_milk.png', stock: 10 },
  { id: 25, categoryId: 'grocery', name: 'Butter', weight: '250G', image: '/images/fresh_milk.png', stock: 0 },
  { id: 26, categoryId: 'grocery', name: 'Natural Yogurt', weight: '500G', image: '/images/natural_yogurt.png', stock: 20 },

  // Bakery (Mapped to grocery)
  { id: 27, categoryId: 'grocery', name: 'Brown Bread', weight: '1PC', image: '/images/brown_bread.png', stock: 15 },
  { id: 28, categoryId: 'grocery', name: 'White Bread', weight: '1PC', image: '/images/brown_bread.png', stock: 0 },
  { id: 29, categoryId: 'grocery', name: 'Burger Buns', weight: '4PCS', image: '/images/brown_bread.png', stock: 25 },
  { id: 30, categoryId: 'grocery', name: 'Chocolate Cake', weight: '500G', image: '/images/brown_bread.png', stock: 5 },
  
  // Frozen
  { id: 31, categoryId: 'frozen', name: 'Fresh Seer Fish', weight: '1KG', image: '/images/fresh_potatoes.png', stock: 10 },
  { id: 32, categoryId: 'frozen', name: 'Frozen Chicken', weight: '1KG', image: '/images/fresh_onions.png', stock: 0 },
  { id: 33, categoryId: 'frozen', name: 'Frozen Peas', weight: '1KG', image: '/images/carrots.png', stock: 30 },
  { id: 34, categoryId: 'frozen', name: 'Frozen French Fries', weight: '1KG', image: '/images/carrots.png', stock: 40 },

  // Sweets
  { id: 35, categoryId: 'sweets', name: 'Premium Laddoos', weight: '500G', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400', stock: 20 },
  { id: 36, categoryId: 'sweets', name: 'Mixed Sweets Box', weight: '1KG', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400', stock: 15 },
];

const ProductsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const categoryParam = searchParams.get('category') || 'all';

  const [activeCategoryId, setActiveCategoryId] = useState(categoryParam);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortType, setSortType] = useState('default');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (categoryParam) {
      setActiveCategoryId(categoryParam);
      setCurrentPage(1);
    }
  }, [categoryParam]);

  const activeCategory = categoriesData.find(c => c.id === activeCategoryId);

  const searchQuery = searchParams.get('search') || '';

  // Filter Logic Only
  const filteredProducts = useMemo(() => {
    let products = [...mockProducts];
    if (activeCategoryId !== 'all') {
      products = products.filter(p => p.categoryId === activeCategoryId);
    }
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(lowerQuery));
    }
    
    if (sortType === 'name-asc') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortType === 'name-desc') {
      products.sort((a, b) => b.name.localeCompare(a.name));
    }
    
    return products;
  }, [activeCategoryId, searchQuery, sortType]);

  const handleCategoryClick = (id) => {
    setActiveCategoryId(id);
    setCurrentPage(1);
    navigate(id === 'all' ? '/products' : `/products?category=${id}`);
  };

  // Pagination Logic
  const itemsPerPage = 12;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const currentProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleEnquiry = (product) => {
    const phoneNumber = '31612345678';
    
    const categoryObj = categoriesData.find(c => c.id === product.categoryId);
    const categoryName = categoryObj ? categoryObj.name : 'Unknown Category';
    const weight = product.weight || 'N/A';
    const price = product.price || '€12.99'; // Note: update this if products get real prices
    
    const message = `Hello 👋\n\nI would like to enquire about the following product:\n\n🛒 Product Name: ${product.name}\n📦 Category: ${categoryName}\n⚖️ Weight/Size: ${weight}\n💰 Price: ${price}\n\nPlease provide more details regarding availability and ordering.\n\nThank you.`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="products-page">
      {/* Dynamic Banner */}
      <div 
        className="page-banner" 
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.3)), url('${activeCategory.bannerImage}')` 
        }}
      >
        <div className="container">
          <div className="page-banner-content">
            <h1 className="page-banner-title">{activeCategory.name === 'All Items' ? 'OUR PRODUCTS' : activeCategory.name.toUpperCase()}</h1>
            <div className="breadcrumb">
              <Link to="/">Home</Link> <span className="breadcrumb-separator">&gt;</span> Products
              {activeCategory.id !== 'all' && (
                <> <span className="breadcrumb-separator">&gt;</span> {activeCategory.name}</>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="products-layout">
          {/* Sidebar Filter System */}
          <aside className="sidebar">
            <div className="sidebar-box">
              <h3 className="sidebar-title">CATEGORIES</h3>
              <div className="category-list">
                {categoriesData.map((cat) => (
                  <button 
                    key={cat.id} 
                    className={`category-item ${activeCategoryId === cat.id ? 'active' : ''}`}
                    onClick={() => handleCategoryClick(cat.id)}
                  >
                    <span className="cat-icon">{cat.icon}</span>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="promo-box">
              <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200" alt="Basket" className="promo-img"/>
              <div className="promo-content">
                <strong>Best Quality</strong>
                <span className="promo-highlight">Fresh Products</span>
                <p>Delivered to your door step</p>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="main-content">
            
            {/* Simple Toolbar */}
            <div className="products-toolbar-simple">
              <div className="results-count">
                Showing {filteredProducts.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, filteredProducts.length)} of {filteredProducts.length} products
              </div>
              <div className="sort-control">
                <label htmlFor="sort">Sort by:</label>
                <select id="sort" value={sortType} onChange={(e) => setSortType(e.target.value)}>
                  <option value="default">Featured</option>
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="name-desc">Name (Z-A)</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {currentProducts.length > 0 ? (
              <div className="products-page-grid">
                {currentProducts.map(product => (
                  <div className="product-card-simple" key={product.id}>
                    <div className="product-img-wrapper">
                      {product.weight && <div className="product-weight-badge">{product.weight}</div>}
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="product-img-simple"
                      />
                    </div>
                    
                    <div className="product-details">
                      <h3 className="product-name-simple">{product.name}</h3>
                      <div className={`product-availability ${product.stock > 0 ? 'available' : 'unavailable'}`}>
                        <span className={`status-dot ${product.stock > 0 ? 'green' : 'red'}`}></span>
                        {product.stock > 0 ? 'Available' : 'Currently Unavailable'}
                      </div>
                      <button 
                        className={`enquiry-btn-simple ${product.stock === 0 ? 'disabled' : ''}`} 
                        aria-label="Enquire about product"
                        disabled={product.stock === 0}
                        title={product.stock === 0 ? "Enquiry is unavailable because this product is currently out of stock." : "Enquire via WhatsApp"}
                        onClick={() => handleEnquiry(product)}
                      >
                        <FaWhatsapp className="whatsapp-icon" /> {product.stock > 0 ? 'Enquiry' : 'Currently Unavailable'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-products-found">
                <h3>No products found!</h3>
                <p>We couldn't find any products matching your search.</p>
                <button 
                  className="auth-nav-btn" 
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '15px' }}
                  onClick={() => window.open(`https://wa.me/1234567890?text=${encodeURIComponent(searchQuery ? `Hello, I searched for "${searchQuery}" on your website but couldn't find it. Can you help me order it?` : 'Hello, I am looking for a product that is not listed on your website. Can you help me?')}`, '_blank')}
                >
                  <FaWhatsapp /> Request Product
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  className="page-btn" 
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  &lt;
                </button>
                
                {[...Array(totalPages)].map((_, i) => (
                  <button 
                    key={i}
                    className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
                    onClick={() => handlePageChange(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}

                <button 
                  className="page-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  &gt;
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
