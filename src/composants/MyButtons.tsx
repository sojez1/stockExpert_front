
type btnInput = {
    label: string,
    type?: "submit" | "reset" | "button",
    btnDesign?: string, // for bootstrap design
    onClicFn?: ()=>void // action to execute when clic on the button
}

export default function MyButtons({label, type="submit", onClicFn, btnDesign="btn btn-primary btn-sm"}:btnInput) {
  return (
    <button 
        type={type}
        onClick={onClicFn}
        className={btnDesign}
    >
        {label}</button>
  )
}
