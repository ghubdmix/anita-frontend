const BASE_URL = "http://127.0.0.1:1337/api";
const AUTH_HEADER = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
};

async function fetchFromApi (endpoint) {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: "GET",
      headers: AUTH_HEADER,
    });
    if (!res.ok) {
      throw new Error(`API error: ${res.status} ${res.statusText}`);
    }
    const resData = await res.json();
    return resData.data;
  }
  catch (error) {
    console.error("API fetch error:", error);
    return null;
  }
}


const querys = {
  getPieza: async (slug) => {
    const data = await fetchFromApi(`/piezas?filters[slug][$eq]=${slug}&populate=*`);
    return Array.isArray(data) && data.length > 0 ? data[0] : null;
  },
  getPiezas: async () => {
    const data = await fetchFromApi(`/piezas?populate=*`);
    return Array.isArray(data) ? data : [];
  },
  getPiezasBySerie: async (slug) => {
    const data = await fetchFromApi(`/series?filters[slug][$eq]=${slug}&populate=*`);
    return Array.isArray(data) && data.length > 0 ? data[0] : null;
  },
  getSerie: async (slug) => {
    const data = await fetchFromApi(`/series?filters[slug][$eq]=${slug}&populate=*`);
    return Array.isArray(data) && data.length > 0 ? data[0] : null;
  },
  getSeries: async () => {
    const data = await fetchFromApi(`/series?populate=*`);
    return Array.isArray(data) ? data : [];
  },
};

export default querys;