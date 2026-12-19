import axios from "axios";
import qs from 'qs';
export const BASE_URL_API = "https://web.rishivallyherbals.com";

const api = axios.create({
  baseURL: BASE_URL_API,
  headers: {
    "Content-Type": "application/json",
  },
});


export const TESTIMONIAL_GET_API = "/api/web/testimonial_get";
export const BLOG_GET_API = "/api/web/blog_get?sortOrder=ASC";
export const FAQ_GET_API = "/api/web/faq_get";
export const CATEGORY_GET_API = "/api/web/category_get";
export const PRODUCT_LIST_GET_API = "/api/web/product_list_get";
export const CERTIFICATE_GET_API = "/api/web/certificate_get";
export const STATIC_GET_API = "/api/web/static_get";
export const PAGE_DATA_GET_API = "/api/web/page_data_get";
export const PRODUCT_GET_BY_SLUG_API = "/api/web/products/";
export const SLIDER_GET_API = "/api/web/slider_get";
export const COMBO_LIST_GET_API = "/api/web/combo_list_get?assc=0&sortOrder=ASC";
export const COMBO_GET_BY_SLUG_API = "/api/web/combos/";
export const LOGIN_API = "/api/users/login";
export const REGISTER_API = "/api/auth/register";
export const RESET_PASSWORD_API = "/api/auth/resetPassword";
export const CREATE_ORDER_API = "/api/web/create-order";
export const VERIFY_PAYMENT_API = "/api/web/verify-payment";
export const ORDER_GET_API = "/api/orders/order_get";
export const ORDER_GET_BY_ID_API = "/api/web/orders";
export const CHANGE_PASSWORD_API = "/api/users/change_password";
export const UPDATE_PROFILE_API = "/api/users/update-profile";
export const CREATE_ENQUIRY_CALL_API = "/api/web/createEnquiryCall";
export const CREATE_ENQUIRY_API = "/api/web/createEnquiry";
export const COUNT_DOWN_PRODUCTS_API = "/api/web/count_down_products";
export const PRODUCT_LIST_PAGINATED_API = "/api/web/product_list_get";
export const NEWLY_LAUNCHED_PRODUCTS_API = "/api/web/product_list_get";

export const getTestimonials = async () => {
  try {
    const response = await api.get(TESTIMONIAL_GET_API);
    return response.data;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    throw error;
  }
};

export const getBlogs = async () => {
  try {
    const response = await api.get(BLOG_GET_API);
    return response.data;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    throw error;
  }
};

export const getFaqs = async () => {
  try {
    const response = await api.get(FAQ_GET_API);
    return response.data;
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    throw error;
  }
};

export const getCategories = async () => {
  try {
    const response = await api.get(CATEGORY_GET_API);
    return response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

export const getProductList = async (categorySlug, filters = {}) => {
  try {
    const params = {
      assc: 0,
      sortOrder: 'ASC',
      limit: 9,
      ...filters,
    };

    if (categorySlug) {
      params.category = categorySlug;
    } else if (filters.slug) {
      params.slug = filters.slug;
      delete params.slug;
      params.slug = filters.slug;
    }

    const queryParams = qs.stringify(params, { arrayFormat: 'repeat' });
    const response = await api.get(`${PRODUCT_LIST_GET_API}?${queryParams}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching product list:", error);
    throw error;
  }
};

export const getComboList = async (slug) => {
  try {
    const response = await api.get(`${COMBO_LIST_GET_API}${slug}`, {
      params: {
        limit: 100
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching combo list:", error);
    throw error;
  }
};

export const getCertificates = async () => {
  try {
    const response = await api.get(CERTIFICATE_GET_API);
    return response.data;
  } catch (error) {
    console.error("Error fetching certificates:", error);
    throw error;
  }
};

export const getStaticContent = async () => {
  try {
    const response = await api.get(STATIC_GET_API);
    return response.data;
  } catch (error) {
    console.error("Error fetching static content:", error);
    throw error;
  }
};

export const getHomePageData = async (pageType) => {
  try {
    const response = await api.get(`${PAGE_DATA_GET_API}/${pageType}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching ${pageType} data:`, error);
    throw error;
  }
};


export const getProductBySlug = async (slug) => {
  try {
    const response = await api.get(`${PRODUCT_GET_BY_SLUG_API}${slug}`);

    return response.data;
  } catch (error) {
    console.error("Error fetching product by slug:", error);
    throw error;
  }
};

export const getSliders = async () => {
  try {
    const response = await api.get(SLIDER_GET_API);
    return response.data;
  } catch (error) {
    console.error("Error fetching sliders:", error);
    throw error;
  }
};


export const getComboBySlug = async (slug) => {
  try {
    const response = await api.get(`${COMBO_GET_BY_SLUG_API}${slug}`);

    return response.data;
  } catch (error) {
    console.error("Error fetching combo by slug:", error);
    throw error;
  }
};

export const loginUser = async (loginData) => {
  try {
    const response = await api.post(LOGIN_API, loginData);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await api.post(REGISTER_API, {
      name: userData.name,
      phone: userData.phone,
      email: userData.email,
      password: userData.password
    });
    return response.data;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  }
};

export const resetPassword = async (email) => {
  try {
    const response = await api.post(RESET_PASSWORD_API, { email });
    return response.data;
  } catch (error) {
    console.error("Error requesting password reset:", error);
    throw error;
  }
};


export const createOrder = async (orderData) => {
  try {
    const response = await api.post(CREATE_ORDER_API, orderData);
    return response.data;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

export const verifyPayment = async (paymentData) => {
  try {
    const response = await api.post(VERIFY_PAYMENT_API, {
      razorpay_order_id: paymentData.razorpay_order_id,
      razorpay_payment_id: paymentData.razorpay_payment_id,
      razorpay_signature: paymentData.razorpay_signature,
      order_token: paymentData.order_token
    });
    return response.data;
  } catch (error) {
    console.error("Error verifying payment:", error);
    throw error;
  }
};

export const getOrders = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await api.get(ORDER_GET_API, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching orders:", error);
    throw error;
  }
};

export const getOrderById = async (orderId) => {
  try {
    const token = localStorage.getItem('token');
    const response = await api.get(`${ORDER_GET_BY_ID_API}/${orderId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching order by ID:", error);
    throw error;
  }
};

export const changePassword = async (passwordData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await api.post(CHANGE_PASSWORD_API, passwordData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error changing password:", error);
    throw error;
  }
};

export const updateUserProfile = async (profileData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await api.put(UPDATE_PROFILE_API, profileData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
};

export const createEnquiryCall = async (enquiryData) => {
  try {
    const response = await api.post(CREATE_ENQUIRY_CALL_API, enquiryData);
    return response.data;
  } catch (error) {
    console.error("Error creating enquiry call:", error);
    throw error;
  }
};

export const createEnquiry = async (enquiryData) => {
  try {
    const response = await api.post(CREATE_ENQUIRY_API, enquiryData);
    return response.data;
  } catch (error) {
    console.error("Error creating enquiry:", error);
    throw error;
  }
};

export const getCountDownProducts = async () => {
  try {
    const response = await api.get(COUNT_DOWN_PRODUCTS_API);
    return response.data;
  } catch (error) {
    console.error("Error fetching count down products:", error);
    throw error;
  }
};

export const getPaginatedProductList = async (params = {}) => {
  try {
    const defaultParams = {
      page: 1,
      limit: 50,
      sortOrder: 'ASC',
      assc: 0
    };
    const queryParams = {
      ...defaultParams,
      ...params
    };
    const queryString = qs.stringify(queryParams, { arrayFormat: 'repeat' });
    const response = await api.get(`${PRODUCT_LIST_PAGINATED_API}?${queryString}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching paginated product list:", error);
    throw error;
  }
};

export const getNewlyLaunchedProducts = async (params = {}) => {
  try {
    const defaultParams = {
      page: 1,
      limit: 50,
      collection_id: 'newly-launched-products',
      sortOrder: 'ASC',
      assc: 0
    };

    const queryParams = {
      ...defaultParams,
      ...params
    };
    const queryString = qs.stringify(queryParams, { arrayFormat: 'repeat' });

    const response = await api.get(`${NEWLY_LAUNCHED_PRODUCTS_API}?${queryString}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching newly launched products:", error);
    throw error;
  }
};


export default api;