import axios from "axios"
const API=axios.create({
    baseURL:"https://fullstack-tz36.vercel.app"
})

export default API;