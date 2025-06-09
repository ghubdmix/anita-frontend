const BASE_URL = "http://127.0.0.1:1337/api";
const AUTH_HEADER = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
};

const querys = {
  getPieza: async (slug) => {
    try {
      const res = await fetch(
        `${BASE_URL}/piezas?filters[slug][$eq]=${slug}&populate=*`,
        {
          method: "GET",
          headers: AUTH_HEADER,
        }
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status} ${res.statusText}`);
      }

      const resData = await res.json();
      return resData.data[0];
      
    } catch (error) {
      console.error("API fetch error:", error);
      return null;
    }
  },
  getPiezas: async () => {
    try {
      const res = await fetch(
        `${BASE_URL}/piezas?&populate=*`, 
        {
          method: "GET",
          headers: AUTH_HEADER,
        }
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status} ${res.statusText}`);
      }

      const resData = await res.json();
      return resData.data;

    } catch (error) {
      console.error("API fetch error:", error);
      return null;
    }
  },
  getPiezasBySerie: async (slug) => {
    try {
      const res = await fetch(
        `${BASE_URL}/piezas?filters[serie][slug][$eq]=${slug}&populate=*`,
        {
          method: "GET",
          headers: AUTH_HEADER,
        }
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status} ${res.statusText}`);
      }

      const resData = await res.json();
      return resData.data[0];

    } catch (error) {
      console.error("API fetch error:", error);
      return null;
    }
  },
  getSerie: async (slug) => {
    try {
      const res = await fetch(
        `${BASE_URL}/series?filters[slug][$eq]=${slug}&populate=*`,
        {
          method: "GET",
          headers: AUTH_HEADER,
        }
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status} ${res.statusText}`);
      }

      const resData = await res.json();
      return resData.data[0];

    } catch (error) {
      console.error("API fetch error:", error);
      return null;
    }
  },
  getSeries: async () => {
    try {
      const res = await fetch(
        `${BASE_URL}/series?&populate=*`, 
        {
          method: "GET",
          headers: AUTH_HEADER,
        }
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status} ${res.statusText}`);
      }

      const resData = await res.json();
      return resData.data;

    } catch (error) {
      console.error("API fetch error:", error);
      return null;
    }
  },
};

export default querys;
