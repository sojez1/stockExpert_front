import { useId } from "react"

type inputData = {
    label: string,
    type?:"text" | "email"| "number" | "password" | "tel",
    name:string,
    value: string | number,
    onValueChange: (e: React.ChangeEvent<HTMLInputElement>)=>void,
    pattern?: string,
    placeholder?:string,
    required?:boolean;
    className?:string;

}

export default function MyTextInput({label, type="text", name, value, onValueChange, pattern, placeholder, required=false, className="form-control"}:inputData) {
   const inputId = useId();
    return (
        <div className="form-floating mb-3 flex-fill">
            
            <input
                id={inputId}
                type = {type}
                name={name}
                value={value}
                onChange={onValueChange}
                required = {required}
                pattern={pattern}
                placeholder={placeholder}
                className={className}
            />
            <label htmlFor={inputId} className="form-label">{label} {required && <span className="text text-danger">*</span>}</label>
            
        </div>
    
  )
}
