import { useState } from "react"
import MyTextInput from "../composants/MyTextInput";
import { publicAxios } from "../axios/MyAxios";
import MyButtons from "../composants/MyButtons";


type creatCompteDataType = {
    firstName: string,
    lastName: string,
    username: string,
    email: string,
    telephone: string,
    motDePasse: string
}

const defaultNewCompteData:creatCompteDataType = {
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    telephone: "",
    motDePasse: ""
}

const newUserAccount_url:string = "/utilisateurs/nouveau/enregistrer";

export default function AjouterActeur() {

    const [newCompteData, setNewComptedata]= useState<creatCompteDataType>(defaultNewCompteData);
    
    const handleCompteDataChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const {name, value} = e.target;
        setNewComptedata((prev)=>({
            ...prev,
            [name]:value
        }));
    }

    const handleBtnSubmit = async (e: React.SubmitEvent)=>{
        e.preventDefault();
        try {
            await publicAxios.post(newUserAccount_url, newCompteData);
            
        } catch (error) {
            
        }

    }


  return (
    <div>
        <form onSubmit={handleBtnSubmit}>
            <MyTextInput label="Prenoms" name="firstName" value={newCompteData.firstName} onValueChange={handleCompteDataChange} required />
            <MyTextInput label="Nom" name="lastName" value={newCompteData.lastName} onValueChange={handleCompteDataChange} required />
            <MyTextInput label="username" name="username" value={newCompteData.username} onValueChange={handleCompteDataChange} />
            <MyTextInput label="email" name="email" value={newCompteData.email} onValueChange={handleCompteDataChange} type="email" required />
            <MyTextInput label="telephone" name="telephone" value={newCompteData.telephone} onValueChange={handleCompteDataChange} type="tel" required />
            <MyTextInput label="Password" name="motDePasse" value={newCompteData.motDePasse} onValueChange={handleCompteDataChange} type="password" required />
            <MyButtons label="Ajouter"/>
        </form>
    </div>
  )
}
