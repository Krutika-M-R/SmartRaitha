import AsyncStorage from '@react-native-async-storage/async-storage';

// Change this to your backend's address.
// - Android emulator: http://10.0.2.2:5000/api
// - Physical phone with Expo Go: http://<your-laptop-LAN-IP>:5000/api
export const BASE_URL = 'https://smartraitha-backend.onrender.com/api';

async function getToken() {
  return AsyncStorage.getItem('token');
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = await getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    throw new Error(`Cannot connect to SmartRaitha server at ${BASE_URL}. Check that the backend is running and your device is on the same Wi-Fi.`);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong. Please try again.');
  }

  return data;
}

export default request;
