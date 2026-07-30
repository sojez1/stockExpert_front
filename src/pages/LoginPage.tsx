import { useState } from "react"
import MyTextInput from "../composants/MyTextInput"
import { privateAxios, publicAxios } from "../axios/MyAxios";
import MyButtons from "../composants/MyButtons";

type loginDataType = {
    usernameOrEmail: string,
    password: string,
    magasinId: number
};

const defaultLoginData:loginDataType = {
        usernameOrEmail:"",
        password:"",
        magasinId:0
    };

const login_url = "/authentification/login";


export default function LoginPage() {

    const [loginData, setLoginData] = useState<loginDataType>(defaultLoginData);
    const [messages, setMessages] = useState<string>("");

    const onLoginDataChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value} = e.target;
        setLoginData((prev)=>({
            ...prev,
            [name]:name ==="magasinId"?Number(value):value,
        }))
    };

    const connectBtn = async (e: React.SubmitEvent)=>{
        e.preventDefault();
        try {
            await publicAxios.post(login_url, loginData); 
            setMessages("connexion reussie"); 
        } catch (error) {
            setMessages("Echec de la connexion ");
            console.log(error);
        }   
    };

  return (
    <div className="container">
        {messages && <p className="text text-danger">{messages}</p>}
        <form onSubmit={connectBtn}>
            <MyTextInput label="username or email" name="usernameOrEmail" value={loginData.usernameOrEmail} onValueChange={onLoginDataChange} required/>
            <MyTextInput label="password" name="password" type="password" value={loginData.password} onValueChange={onLoginDataChange} required/>
            <MyTextInput label="magasin Id" name="magasinId" type="number" value={loginData.magasinId} onValueChange={onLoginDataChange} required />
            <MyButtons label="Se connecter"/>
        </form>
    </div>
  )
}
