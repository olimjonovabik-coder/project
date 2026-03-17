
import axios from "axios"
const instance = axios.create({
  baseURL: 'https://6980b5576570ee87d5101c82.mockapi.io/',
  headers: {'Content-Type': 'application/json'},
});

export default instance ;

    