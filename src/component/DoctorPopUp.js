import React, { useState, useEffect, useContext } from "react";
import { RxCross2, RxChevronLeft } from "react-icons/rx";
import { useNavigate } from "react-router-dom";
import "../styles/DoctorPopUp.css";
import Login from "./Login";
import { getCategories, getProductList } from '../API/Api';
import { AuthContext } from "../context/AuthContext";
import { generateCombinedProductPDF, generateProductPDF } from "./PdfGenerator";

const DoctorPopUp = ({ isOpen, onClose }) => {
  const [step, setStep] = useState("main");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [productLoading, setProductLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [generatingPDF, setGeneratingPDF] = useState(false);
  const [tempSelectedProducts, setTempSelectedProducts] = useState([]);
  const navigate = useNavigate();
  const { user, login } = useContext(AuthContext);

  useEffect(() => {
    if (step === "disease-list") {
      fetchCategories();
    }

    if (user && step === "login" && selectedProducts.length > 0) {
      handlePostLoginPDFGeneration();
    }
  }, [step, user]);

  useEffect(() => {
    const storedProducts = localStorage.getItem('selectedProducts');
    if (storedProducts) {
      setSelectedProducts(JSON.parse(storedProducts));
    }
  }, []);

  // Get products for current disease only
  const getCurrentDiseaseProducts = () => {
    if (!selectedDisease) return [];
    
    // Return only products that match the current disease
    return selectedProducts.filter(product => 
      product.disease === selectedDisease.title
    );
  };

  // Get all selected products (for PDF generation)
  const getAllSelectedProducts = () => {
    return selectedProducts;
  };

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await getCategories();
      if (response.status) {
        setCategories(response.data);
      } else {
        setError("No categories found.");
      }
    } catch (err) {
      console.error("Failed to fetch categories:", err);
      setError("Failed to load categories. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const fetchProductsByDisease = async (categorySlug) => {
    setProductLoading(true);
    try {
      const response = await getProductList(categorySlug, {
        page: 1,
        per_page: 10
      });

      if (response.status && response.data) {
        const productsData = response.data.products || response.data;
        
        // Mark products that are in temporary selection OR in permanent storage for this disease
        const currentDiseaseProducts = getCurrentDiseaseProducts();
        const updatedProducts = productsData.map(product => ({
          ...product,
          isSelected: tempSelectedProducts.some(p => p.id === product.id) || 
                     currentDiseaseProducts.some(p => p.id === product.id)
        }));
        setProducts(updatedProducts);
      } else {
        setProducts([]);
        setError("No products found for this disease.");
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
      setError("Failed to load products. Please try again later.");
    } finally {
      setProductLoading(false);
    }
  };

  const addProductToTempSelection = (product) => {
    const newTempSelected = [...tempSelectedProducts, {
      id: product.id,
      name: product.name,
      price: product.price,
      sale_price: product.sale_price,
      default_image: product.default_image,
      selectedDate: new Date().toISOString(),
      disease: selectedDisease?.title
    }];
    setTempSelectedProducts(newTempSelected);
    
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === product.id ? { ...p, isSelected: true } : p
      )
    );
  };

  const removeProductFromTempSelection = (productId) => {
    const newTempSelected = tempSelectedProducts.filter(p => p.id !== productId);
    setTempSelectedProducts(newTempSelected);
    
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, isSelected: false } : p
      )
    );
  };

  const saveProductsToLocalStorage = () => {
    if (tempSelectedProducts.length > 0) {
      const storedProducts = localStorage.getItem('selectedProducts');
      let existingProducts = storedProducts ? JSON.parse(storedProducts) : [];
      
      // Remove any existing products for the same disease to avoid duplicates
      const filteredProducts = existingProducts.filter(p => 
        p.disease !== selectedDisease?.title
      );
      
      // Add new selections for current disease
      const mergedProducts = [...filteredProducts, ...tempSelectedProducts];
      
      localStorage.setItem('selectedProducts', JSON.stringify(mergedProducts));
      setSelectedProducts(mergedProducts);
    }
  };

  const clearTempSelections = () => {
    setTempSelectedProducts([]);
    
    setProducts(prevProducts =>
      prevProducts.map(p => ({ ...p, isSelected: false }))
    );
  };

  const generatePDFForStoredProducts = async () => {
    if (user && selectedProducts.length > 0) {
      setGeneratingPDF(true);

      setTimeout(() => {
        onClose();
      }, 500);

      try {
        // Generate PDF with all selected products
        await generateCombinedProductPDF(selectedProducts, {
          name: user.name || user.username,
          email: user.email,
          phone: user.phone
        }, "Selected Products");

        localStorage.removeItem('selectedProducts');
        setSelectedProducts([]);
        setTempSelectedProducts([]);
        setGeneratingPDF(false);
        setStep("main");
      } catch (error) {
        console.error("Error generating combined PDF:", error);
        setGeneratingPDF(false);
      }
    }
  };

  const handlePostLoginPDFGeneration = () => {
    setStep("auth-choice");
  };

  if (!isOpen && step !== "login") return null;

  const handleMedicineOption = () => {
    navigate('/shop');
    onClose();
  };

  const handleDiseaseOption = () => {
    setStep("disease-list");
  };

  const handleBack = () => {
    if (step === "product-list") {
      clearTempSelections();
      setStep("disease-list");
      setProducts([]);
      setSelectedDisease(null);
    } else if (step === "disease-list") {
      setStep("main");
      setSearchTerm("");
    } else if (step === "auth-choice") {
      setStep("product-list");
    } else if (step === "login") {
      setStep("auth-choice");
    }
  };

  const handleDiseaseSelect = async (category) => {
    setSelectedDisease(category);
    setStep("product-list");
    await fetchProductsByDisease(category.slug);
  };

  const handleProductSelect = (product) => {
    if (product.isSelected) {
      removeProductFromTempSelection(product.id);
    } else {
      addProductToTempSelection(product);
    }
  };

  const handleProceedToAuth = () => {
    // Combine temporary selections with existing permanent selections for display
    const currentSelections = [...getCurrentDiseaseProducts(), ...tempSelectedProducts];
    
    if (currentSelections.length > 0) {
      saveProductsToLocalStorage();
      setStep("auth-choice");
    } else {
      alert("Please select at least one product to proceed.");
    }
  };

  const handleProductClick = (product) => {
    handleProductSelect(product);
  };

  const handleLoginChoice = () => {
    setStep("login");
  };

  const handleSignupChoice = () => {
    if (tempSelectedProducts.length > 0) {
      saveProductsToLocalStorage();
    }
    navigate('/sign-up');
    onClose();
  };

  const handleCloseLogin = () => {
    setStep("auth-choice");
  };

  const handleLoginSuccess = () => {
    // Login success handler
  };

  const filteredCategories = categories.filter(category =>
    category.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderContent = () => {
    switch (step) {
      case "main":
        return (
          <>
            <h3 className="doc-popup-title">How may I help you?</h3>
            <div className="doc-buttons-container">
              <button
                onClick={handleMedicineOption}
                className="doc-btn doc-medicine-btn"
              >
                Do you need any medicine?
              </button>
              <button
                onClick={handleDiseaseOption}
                className="doc-btn doc-disease-btn"
              >
                Are you suffering from any disease?
              </button>
            </div>
          </>
        );

      case "disease-list":
        return (
          <>
            <h3 className="doc-popup-title">Search for your disease</h3>

            <div className="disease-search-container">
              <input
                type="text"
                placeholder="Search diseases..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="disease-search-input"
              />
            </div>

            <div className="disease-list-container">
              {loading ? (
                <div className="loading-text">Loading diseases...</div>
              ) : error ? (
                <div className="error-text">{error}</div>
              ) : filteredCategories.length > 0 ? (
                <div className="disease-list">
                  {filteredCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleDiseaseSelect(category)}
                      className="disease-item"
                    >
                      {category.title}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="no-results">No diseases found matching your search.</div>
              )}
            </div>
          </>
        );

      case "product-list":
        const currentSelectionsCount = tempSelectedProducts.length + getCurrentDiseaseProducts().length;
        
        return (
          <>
            <h3 className="doc-popup-title">
              Products for {selectedDisease?.title}
            </h3>

            <div className="selected-products-count">
              Selected: {currentSelectionsCount} product(s)
            </div>

            <div className="product-list-container">
              {productLoading ? (
                <div className="loading-text">Loading products...</div>
              ) : error ? (
                <div className="error-text">{error}</div>
              ) : products.length > 0 ? (
                <div className="product-list">
                  {products.slice(0, 5).map((product) => (
                    <div
                      key={product.id}
                      className={`product-item ${product.isSelected ? 'selected' : ''}`}
                      onClick={() => handleProductClick(product)}
                    >
                      <div className="product-image">
                        {product.default_image ? (
                          <img src={product.default_image} alt={product.name} />
                        ) : (
                          <div className="product-image-placeholder">No Image</div>
                        )}
                        {product.isSelected && (
                          <div className="selection-indicator">✓</div>
                        )}
                      </div>
                      <div className="product-info">
                        <div className="product-name">{product.name}</div>
                        <div className="product-price">
                          ₹{Number(product.sale_price || product.price)
                            .toString()
                            .replace(/\.0+$/, '')}

                          {product.sale_price !== null &&
                            product.sale_price !== undefined &&
                            product.sale_price !== 0 &&
                            +product.sale_price < +product.price && (
                              <span className="original-price">
                                ₹{Number(product.price).toString().replace(/\.0+$/, '')}
                              </span>
                            )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-results">No products found for this disease.</div>
              )}
            </div>

            <div className="proceed-container">
              <button
                onClick={handleProceedToAuth}
                className="doc-btn doc-proceed-btn"
                disabled={currentSelectionsCount === 0}
              >
                Proceed to Consultation ({currentSelectionsCount})
              </button>
            </div>
          </>
        );

      case "auth-choice":
        if (user && selectedProducts.length > 0 && !generatingPDF) {
          generatePDFForStoredProducts();
          return (
            <div className="pdf-generation-message">
              <h3 className="doc-popup-title">Generating PDF Prescriptions</h3>
              <div className="loading-text">Your prescriptions are being downloaded...</div>
              <div className="pdf-progress">
                <div className="progress-bar"></div>
              </div>
            </div>
          );
        }

        // Show only products for current disease in preview
        const productsToShow = selectedDisease ? 
          selectedProducts.filter(product => product.disease === selectedDisease.title) : 
          selectedProducts;

        return (
          <>
            <h3 className="doc-popup-title">
              {productsToShow.length} Product(s) Selected for {selectedDisease?.title}
            </h3>
            <div className="selected-products-preview">
              {productsToShow.map(product => (
                <div key={product.id} className="selected-product-preview">
                  {product.name}
                </div>
              ))}
            </div>
            <div className="doc-buttons-container">
              <button
                onClick={handleLoginChoice}
                className="doc-btn doc-login-btn"
              >
                Login & Download PDF
              </button>
              <button
                onClick={handleSignupChoice}
                className="doc-btn doc-signup-btn"
              >
                Sign Up & Download PDF
              </button>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {step !== "login" && (
        <div className={`overlayss ${isOpen ? "show" : ""}`} onClick={onClose}></div>
      )}

      {step !== "login" && (
        <div className={`doc-popup ${isOpen ? "doc-open" : ""}`}>
          <div
            className="doc-popup-content"
            onClick={(e) => e.stopPropagation()}
          >
            {step !== "main" && step !== "auth-choice" && (
              <button className="doc-back-btn" onClick={handleBack}>
                <RxChevronLeft size={20} />
              </button>
            )}

            {renderContent()}

            <button className="doc-close-btn" onClick={onClose}>
              <RxCross2 />
            </button>
          </div>
        </div>
      )}

      {step === "login" && (
        <Login
          onClose={handleCloseLogin}
          onLoginSuccess={handleLoginSuccess}
          isOpen={step === "login"}
        />
      )}
    </>
  );
};

export default DoctorPopUp;