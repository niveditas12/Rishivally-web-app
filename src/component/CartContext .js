// import { createContext, useState, useEffect } from 'react';

// export const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]);
//   const [addingIds, setAddingIds] = useState(new Set());

//   useEffect(() => {
//     const storedCart = localStorage.getItem('cart');
//     if (storedCart) {
//       setCart(JSON.parse(storedCart));
//     }
//   }, []);

//   const saveCart = (newCart) => {
//     setCart(newCart);
//     localStorage.setItem('cart', JSON.stringify(newCart));
//   };

//   const addToCart = (product, e, quantity = 1) => {
//     if (e) {
//       e.preventDefault();
//       e.stopPropagation();
//     }
  
//     if (addingIds.has(product.id)) return;
  
//     setAddingIds(prev => new Set(prev).add(product.id));
  
//     const existingItem = cart.find(item => item.id === product.id);
//     let updatedCart;
  
//     if (existingItem) {
//       updatedCart = cart.map(item =>
//         item.id === product.id 
//           ? { ...item, quantity: item.quantity + quantity } 
//           : item
//       );
//     } else {
//       updatedCart = [...cart, { ...product, quantity }];
//     }
  
//     saveCart(updatedCart);
  
//     setTimeout(() => {
//       setAddingIds(prev => {
//         const newSet = new Set(prev);
//         newSet.delete(product.id);
//         return newSet;
//       });
//     }, 500);
//   };
  

//   const removeFromCart = (productId) => {
//     const updatedCart = cart.filter(item => item.id !== productId);
//     saveCart(updatedCart);
//   };

//   const updateQuantity = (productId, newQuantity) => {
//     if (newQuantity < 1) return;
    
//     const updatedCart = cart.map(item =>
//       item.id === productId 
//         ? { ...item, quantity: newQuantity } 
//         : item
//     );
    
//     saveCart(updatedCart);
//   };

//   const clearCart = () => {
//     setCart([]);
//     localStorage.removeItem('cart');
//   };

//   const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//   const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

//   return (
//     <CartContext.Provider 
//       value={{ 
//         cart,
//         addToCart,
//         removeFromCart,
//         updateQuantity,
//         clearCart,
//         cartTotal,
//         itemCount,
//         addingIds,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };




import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [addingIds, setAddingIds] = useState(new Set());

  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  /**
   * @param {object|array} product 
   * @param {Event} [e] 
   * @param {number} [quantity=1] 
   */
  const addToCart = (product, e, quantity = 1) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (Array.isArray(product)) {
      const newCart = [...cart];
      const newAddingIds = new Set(addingIds);

      product.forEach(p => {
        if (newAddingIds.has(p.id)) return;
        newAddingIds.add(p.id);

        const existingItem = newCart.find(item => item.id === p.id);
        if (existingItem) {
          const index = newCart.findIndex(item => item.id === p.id);
          newCart[index] = {
            ...existingItem,
            quantity: existingItem.quantity + (p.quantity || 1),
          };
        } else {
          newCart.push({ ...p, quantity: p.quantity || 1 });
        }

        setTimeout(() => {
          setAddingIds(prev => {
            const newSet = new Set(prev);
            newSet.delete(p.id);
            return newSet;
          });
        }, 500);
      });

      setAddingIds(newAddingIds);
      saveCart(newCart);
    } else {
      if (addingIds.has(product.id)) return;

      setAddingIds(prev => new Set(prev).add(product.id));

      const existingItem = cart.find(item => item.id === product.id);
      let updatedCart;

      if (existingItem) {
        updatedCart = cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updatedCart = [...cart, { ...product, quantity }];
      }

      saveCart(updatedCart);

      setTimeout(() => {
        setAddingIds(prev => {
          const newSet = new Set(prev);
          newSet.delete(product.id);
          return newSet;
        });
      }, 500);
    }
  };

  const removeFromCart = (productId) => {
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    const updatedCart = cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    );

    saveCart(updatedCart);
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        itemCount,
        addingIds,
        saveCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
