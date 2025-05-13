const querys = {
  baseUrl: "http://127.0.0.1:1337/api",
  getPieza: async (slug) => {
    const res = await fetch(
      `${querys.baseUrl}/piezas?filters[slug][$eq]=${slug}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
      }
    );
    const resData = await res.json();
    if (resData.data[0] == undefined) return;
    return resData.data[0];
  },
  getPiezas: async () => {
    const res = await fetch(`http://127.0.0.1:1337/api/piezas`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
    });

    const resData = await res.json();
    if (resData.data[0] === undefined) return;
    return resData.data;
  },
  getSerie: "por definir",
  getSeries: async () => {
    const res = await fetch("http://127.0.0.1:1337/api/series", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
    });
    const resData = await res.json();
    if (resData.data[0] === undefined) return;
    return resData.data;
  },
};
export default querys;
