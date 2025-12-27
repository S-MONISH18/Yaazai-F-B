// API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

type RequestOptions = {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
};

async function apiCall(endpoint: string, options: RequestOptions = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Add token if available
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("authToken");
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `HTTP Error: ${response.status}`);
  }

  return response.json();
}

// Auth API
export const authAPI = {
  login: (phone: string, password: string) =>
    apiCall("/auth/login", {
      method: "POST",
      body: { phone, password },
    }),

  signup: (phone: string, name: string, password: string, email?: string) =>
    apiCall("/auth/signup", {
      method: "POST",
      body: { phone, name, password, email },
    }),

  getProfile: (phone: string) => apiCall(`/auth/profile/${phone}`),
};

// Products API
export const productsAPI = {
  getAllProducts: () => apiCall("/products"),

  getFarmerProducts: (phone: string) => apiCall(`/products/farmer/${phone}`),

  getProduct: (id: string) => apiCall(`/products/${id}`),

  createProduct: (
    farmerPhone: string,
    name: string,
    quantity: number,
    unit: string,
    price: number,
    image?: string,
    upiLink?: string
  ) =>
    apiCall("/products", {
      method: "POST",
      body: {
        farmerPhone,
        name,
        quantity,
        unit,
        price,
        image,
        upiLink,
      },
    }),

  updateProduct: (
    id: string,
    name?: string,
    quantity?: number,
    unit?: string,
    price?: number,
    status?: string,
    image?: string
  ) =>
    apiCall(`/products/${id}`, {
      method: "PUT",
      body: {
        name,
        quantity,
        unit,
        price,
        status,
        image,
      },
    }),

  deleteProduct: (id: string) =>
    apiCall(`/products/${id}`, {
      method: "DELETE",
    }),

  toggleProductStatus: (id: string, status?: string) =>
    apiCall(`/products/${id}/status`, {
      method: "PATCH",
      body: { status },
    }),
};

// Transactions API
export const transactionsAPI = {
  getAllTransactions: () => apiCall("/transactions"),

  getFarmerTransactions: (phone: string) =>
    apiCall(`/transactions/farmer/${phone}`),

  getTransactionSummary: (phone: string) =>
    apiCall(`/transactions/farmer/${phone}/summary`),

  createTransaction: (
    farmerPhone: string,
    productName: string,
    quantity: number,
    amount: number,
    unit?: string,
    paymentMethod?: string,
    buyerName?: string
  ) =>
    apiCall("/transactions", {
      method: "POST",
      body: {
        farmerPhone,
        productName,
        quantity,
        unit,
        amount,
        paymentMethod,
        buyerName,
      },
    }),

  updateTransactionStatus: (id: string, status: string) =>
    apiCall(`/transactions/${id}/status`, {
      method: "PATCH",
      body: { status },
    }),
};

// Profile API
export const profileAPI = {
  getProfile: (phone: string) => apiCall(`/profile/${phone}`),

  updateProfile: (
    phone: string,
    name?: string,
    email?: string,
    farmName?: string,
    location?: string,
    experience?: string,
    specialties?: string[],
    bio?: string
  ) =>
    apiCall(`/profile/${phone}`, {
      method: "PUT",
      body: {
        name,
        email,
        farmName,
        location,
        experience,
        specialties,
        bio,
      },
    }),
};
