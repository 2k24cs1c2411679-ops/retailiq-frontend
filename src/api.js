const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const session = {
  get token() {
    return localStorage.getItem("retailiq_token");
  },

  get user() {
    try {
      return JSON.parse(localStorage.getItem("retailiq_user"));
    } catch {
      return null;
    }
  },

  save(token, user) {
    localStorage.setItem("retailiq_token", token);
    localStorage.setItem("retailiq_user", JSON.stringify(user));
  },

  clear() {
    localStorage.removeItem("retailiq_token");
    localStorage.removeItem("retailiq_user");
  },
};

export async function api(path, { method = "GET", body, form } = {}) {
  const headers = {};

  if (session.token) {
    headers.Authorization = `Bearer ${session.token}`;
  }

  if (body) {
    headers["Content-Type"] = "application/json";
  }

  const payload = form || (body ? JSON.stringify(body) : undefined);

  const res = await fetch(BASE + path, {
    method,
    headers,
    body: payload,
  });

  if (res.status === 401 && session.token) {
    session.clear();
    window.location.assign("/login");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }

  return data;
}

export const toUiProduct = (p) => ({
  id: p.id,
  name: p.name,
  category: p.category || "Other",
  supplier: p.supplier || "-",
  price: p.price,
  cost: p.cost,
  stock: p.stock?.quantity ?? 0,
  lowStockThreshold: p.stock?.lowStockThreshold ?? 10,
  expiryDate: p.stock?.expiryDate || null,
});

export const toUiSale = (s) => ({
  id: s.id,
  productId: s.productId,
  product: s.product?.name,
  quantity: s.quantitySold,
  price: s.salePrice,
  total: s.quantitySold * s.salePrice,
  payment: s.paymentMethod || "Cash",
  date: new Date(s.saleDate).toLocaleDateString("en-IN"),
  soldBy: s.soldBy?.name,
});
