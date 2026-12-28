import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL || '/api';
const API_KEY = import.meta.env.VITE_API_KEY;

// Membuat konfigurasi Axios
const axiosInstance = axios.create({
  baseURL: BASE,
  headers: {
    'x-api-key': API_KEY,
  },
});

// Menambahkan token JWT secara otomatis
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Format error agar tetap cocok dengan komponen yang sudah ada
export class ApiError extends Error {
  constructor(status, message, detail) {
    super(message);
    this.status = status;
    this.detail = detail;
  }
}

// Fungsi API menggunakan Axios
export async function api(path, { method = 'GET', body } = {}) {
  try {
    const response = await axiosInstance({
      url: path,
      method,
      data: body,
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new ApiError(
        error.response.status,
        error.response.data?.message ||
          `Terjadi kesalahan (HTTP ${error.response.status})`,
        error.response.data?.detail
      );
    }

    throw new ApiError(
      0,
      'Tidak dapat terhubung ke server. Pastikan backend berjalan.'
    );
  }
}
