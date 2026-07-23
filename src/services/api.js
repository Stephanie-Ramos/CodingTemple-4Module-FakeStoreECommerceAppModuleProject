// imports Axios and creates a reusable API instance with the 
// FakeStore API as the base URL. This allows the application to make 
// HTTP requests more efficiently while keeping the code organized and 
// consistent.
import axios from "axios";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
});

export default api;
