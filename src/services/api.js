const BASE_URL = import.meta.env.VITE_API_URL.replace(/\/$/, "");

const getToken = () => localStorage.getItem('token');

const handleResponse = async (res) => {
  if (!res.ok) {
    const text = await res.text();
    let message = `Server error ${res.status}`;
    try {
      const json = JSON.parse(text);
      message = json.message || json.error || message;
    } catch {}
    throw new Error(message);
  }
  const json = await res.json();
  return json.data !== undefined ? json.data : json;
};

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`,
});

export const analyzeSymptoms = async (symptoms) => {
  const res = await fetch(`${BASE_URL}/api/symptoms/analysis`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ symptoms }),
  });
  return handleResponse(res);
};

export const getLogs = async () => {
  const res = await fetch(`${BASE_URL}/api/logs`);
  return handleResponse(res);
};

export const getLogsBySeverity = async (severity) => {
  const res = await fetch(`${BASE_URL}/api/logs/severity/${encodeURIComponent(severity)}`);
  return handleResponse(res);
};

export const getLogsBySpecialization = async (specialization) => {
  const res = await fetch(`${BASE_URL}/api/logs/specialization/${encodeURIComponent(specialization)}`);
  return handleResponse(res);
};

export const getAllDoctors = async () => {
  const res = await fetch(`${BASE_URL}/api/doctors`);
  return handleResponse(res);
};

export const adminLogin = async (username, password) => {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  return handleResponse(res);
};

export const addDoctor = async (doctor) => {
  const res = await fetch(`${BASE_URL}/api/doctors`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(doctor),
  });
  return handleResponse(res);
};

export const isLoggedIn = () => {
  const token = getToken();
  return !!token;
};

export const logout = () => {
  localStorage.removeItem('token');
};