import axios from "axios"

const API = axios.create({
baseURL:"http://localhost:3000/api/auth",
withCredentials:true
})

export function loginUser(data){

return API.post("/login",data)

}

export function registerUser(data){

return API.post("/register",data)

}