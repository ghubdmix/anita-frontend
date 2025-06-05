const querys = {
  baseUrl: "http://127.0.0.1:1337/api",

  // Helper method to create headers
  getHeaders: () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
  }),

  // Helper method for error handling
  handleResponse: async (response, expectArray = false) => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const resData = await response.json();

    if (expectArray) {
      return resData.data?.length ? resData.data : null;
    }

    return resData.data?.[0] || null;
  },

  getPieza: async (slug) => {
    try {
      const response = await fetch(
        `${querys.baseUrl}/piezas?filters[slug][$eq]=${encodeURIComponent(
          slug
        )}&populate=*`,
        {
          method: "GET",
          headers: querys.getHeaders(),
        }
      );

      return await querys.handleResponse(response);
    } catch (error) {
      console.error("Error fetching pieza:", error);
      return null;
    }
  },

  getPiezas: async () => {
    try {
      const response = await fetch(`${querys.baseUrl}/piezas?populate=*`, {
        method: "GET",
        headers: querys.getHeaders(),
      });

      return await querys.handleResponse(response, true);
    } catch (error) {
      console.error("Error fetching piezas:", error);
      return null;
    }
  },

  getPiezasBySerie: async (slug) => {
    try {
      const response = await fetch(
        `${querys.baseUrl}/series?filters[slug][$eq]=${encodeURIComponent(
          slug
        )}&populate=*`,
        {
          method: "GET",
          headers: querys.getHeaders(),
        }
      );

      return await querys.handleResponse(response);
    } catch (error) {
      console.error("Error fetching piezas by serie:", error);
      return null;
    }
  },

  getSerie: async (slug) => {
    try {
      const response = await fetch(
        `${querys.baseUrl}/series?filters[slug][$eq]=${encodeURIComponent(
          slug
        )}&populate=*`,
        {
          method: "GET",
          headers: querys.getHeaders(),
        }
      );

      return await querys.handleResponse(response);
    } catch (error) {
      console.error("Error fetching serie:", error);
      return null;
    }
  },

  getSeries: async () => {
    try {
      const response = await fetch(`${querys.baseUrl}/series?populate=*`, {
        method: "GET",
        headers: querys.getHeaders(),
      });

      return await querys.handleResponse(response, true);
    } catch (error) {
      console.error("Error fetching series:", error);
      return null;
    }
  },
};

export default querys;
