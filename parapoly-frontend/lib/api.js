const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function getToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("parapoly_token");
  }
  return null;
}

export function saveToken(token) {
  localStorage.setItem("parapoly_token", token);
}

export function clearToken() {
  localStorage.removeItem("parapoly_token");
}

export async function fetchProducts() {
  const res = await fetch(`${API_BASE_URL}/api/products/`);
  if (!res.ok) throw new Error("فشل في جلب المنتجات");
  return res.json();
}

export async function fetchProductById(id) {
  const res = await fetch(`${API_BASE_URL}/api/products/${id}`);
  if (!res.ok) throw new Error("المنتج غير موجود");
  return res.json();
}

export async function fetchMyProducts() {
  const token = getToken();
  if (!token) throw new Error("يجب تسجيل الدخول أولاً");

  const res = await fetch(`${API_BASE_URL}/api/products/my-products`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("فشل في جلب منتجاتك");
  return res.json();
}

export async function login(email, password) {
  const formData = new URLSearchParams();
  formData.append("username", email);
  formData.append("password", password);

  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: formData.toString(),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "فشل تسجيل الدخول");
  }

  const data = await res.json();
  saveToken(data.access_token);
  return data;
}

export async function register(userData) {
  const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "فشل إنشاء الحساب");
  }

  return res.json();
}

export async function addProduct(formData) {
  const token = getToken();
  if (!token) throw new Error("يجب تسجيل الدخول أولاً");

  const res = await fetch(`${API_BASE_URL}/api/products/`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "فشل إضافة المنتج");
  }

  return res.json();
}

export async function fetchCurrentUser() {
  const token = getToken();
  if (!token) throw new Error("يجب تسجيل الدخول أولاً");

  const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("فشل جلب بيانات المستخدم");
  return res.json();
}

// ✅ طلب تنبيه عند توفر المنتج
export async function notifyWhenAvailable(productId, email, phone = null) {
  const res = await fetch(`${API_BASE_URL}/api/products/${productId}/notify-me`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, phone }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "فشل تسجيل التنبيه");
  }

  return res.json();
}

// ✅ طلب منتج مخصص (غير متوفر في المنصة)
export async function requestCustomProduct(requestData) {
  const res = await fetch(`${API_BASE_URL}/api/products/request-product`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestData),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "فشل إرسال الطلب");
  }

  return res.json();
}