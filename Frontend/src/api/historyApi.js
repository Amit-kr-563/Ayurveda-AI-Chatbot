// import axios from "axios";

// const API_BASE = "http://localhost:3000/api/history";

// const getToken = () => localStorage.getItem("token");

// // Fetch logged-in user history only
// export const getHistory = async () => {
//   const token = getToken();
//   if (!token) throw new Error("No token found");

//   const res = await axios.get(`${API_BASE}/all`, {
//     headers: { Authorization: `Bearer ${token}` },
//   });
//   return res.data;
// };
