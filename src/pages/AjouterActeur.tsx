import { useState } from "react"
import MyTextInput from "../composants/MyTextInput";
import { publicAxios } from "../axios/MyAxios";
import MyButtons from "../composants/MyButtons";


type creatCompteDataType = {
    magaisinId: number,
    firstName: string,
    lastName: string,
    username: string,
    email: string,
    telephone: string,
    motDePasse: string,
    matricule?: string,
    poste?: "",
    roles: string[]
}

const defaultNewCompteData:creatCompteDataType = {
    magaisinId: 0,
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    telephone: "",
    motDePasse: "",
    roles: [] as string[],
    matricule: "",
    poste: ""
}

const newUserAccount_url:string = "/utilisateurs/nouveau/enregistrer";

export default function AjouterActeur() {

    const [newCompteData, setNewComptedata]= useState<creatCompteDataType>(defaultNewCompteData);
    const [messages, setMessages] = useState<string>("");
    
    const handleCompteDataChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const {name, value} = e.target;
        setNewComptedata((prev)=>({
            ...prev,
            [name]:value
        }));
    }

    const handleRoleSelect = (e: React.ChangeEvent<HTMLSelectElement>)=>{
        const selectedOptions = Array.from(e.target.selectedOptions).map(option => option.value);
        setNewComptedata((prev)=>({
            ...prev,
            roles: selectedOptions
        }));
    }

    const getMagasinNameFromId = (magasinId: number): string => {
        const magasins = [
            { id: 1, name: "Magasin A" },
            { id: 2, name: "Magasin B" }
        ];
        const magasin = magasins.find(m => m.id === magasinId);
        return magasin ? magasin.name : "Magasin inconnu";
    };

    const handleBtnSubmit = async (e: React.SubmitEvent)=>{
        e.preventDefault();
        try {
            await publicAxios.post(newUserAccount_url, newCompteData);
            
        } catch (error) {
            setMessages("Echec de l'enregistrement du compte");            
        }

    }


  return (
    <div>
        <p className="text text-center">Inscription d'un nouvel utilisateur</p>
        {messages && <p className="text text-danger">{messages}</p>}
        <form onSubmit={handleBtnSubmit}>
            
            {/* Information sur le magasin */}
            <fieldset>
                <legend>Information sur le magasin</legend>
                <div className="d-flex flex-row mb-3">
                    <input type="number" name="magaisinId" value={newCompteData.magaisinId} onChange={handleCompteDataChange} required className="text w-20" placeholder="ID du magasin"/>
                    <label className="form-label">{getMagasinNameFromId(newCompteData.magaisinId)}</label>
                </div>
            </fieldset>

            <fieldset>
                <legend>Informations generales</legend>
                <MyTextInput label="Prenoms" name="firstName" value={newCompteData.firstName} onValueChange={handleCompteDataChange} required />
                <MyTextInput label="Nom" name="lastName" value={newCompteData.lastName} onValueChange={handleCompteDataChange} required />
                <MyTextInput label="username" name="username" value={newCompteData.username} onValueChange={handleCompteDataChange} />
                <MyTextInput label="email" name="email" value={newCompteData.email} onValueChange={handleCompteDataChange} type="email" required />
                <MyTextInput label="telephone" name="telephone" value={newCompteData.telephone} onValueChange={handleCompteDataChange} type="tel" required />
                <MyTextInput label="Password" name="motDePasse" value={newCompteData.motDePasse} onValueChange={handleCompteDataChange} type="password" required />
            </fieldset>

            {/* selection des roles de l'utilisateur */} 
            <div className="flex-container flex-column mb-3">
                <label htmlFor="role" className="form-label">Roles</label>
                <select name="role" multiple required onChange={handleRoleSelect} className="form-select mb-3" >
                    <option value="client" selected >Client</option>
                    <option value="employe">Employe</option>
                </select>
            </div>
            

            {
                newCompteData.roles.includes("employe") && (
                    <fieldset>
                        <legend>Details pour employes</legend>
                        <div>
                            <MyTextInput label="matricule" name="matricule" value={newCompteData.matricule!} onValueChange={handleCompteDataChange} type="number" required />
                            <MyTextInput label="poste" name="poste" value={newCompteData.poste!} onValueChange={handleCompteDataChange} required />
                        </div>
                    </fieldset>
                )
            }            
            
            <MyButtons label="Ajouter"/>
        </form>
    </div>
  )
}
