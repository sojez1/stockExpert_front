import axios from "axios";

const refreshTokenUrl = "";

export const publicAxios = axios.create({
    baseURL:"http://localhost:8180/stock-expert"
})

export const privateAxios = axios.create({
    baseURL:"http://localhost:8180/stock-expert",
    withCredentials: true
})

privateAxios.interceptors.response.use(
    response => response,
    async error =>{
        if(error.response.status === 401){
            try{
                await privateAxios.post(refreshTokenUrl);
                return privateAxios(error.config); // re-executer la requete qui avait echouee
            }catch(e){
                window.location.href=("/login")
            }
        }
    }

)

