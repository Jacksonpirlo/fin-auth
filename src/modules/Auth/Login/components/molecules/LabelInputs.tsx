import { InputFileds } from "../../dto/InputFields";

const LabelInputs = ({text, onClick, name, className, type}: InputFileds) => {
    return(
        <>
        <div>
           <label className={`${className} ml-5 text-center font`}>{text}</label>
           <input className={`${className} flex justify-center items-center text-white bg-[#6B7280] m-4 rounded-xs p-2`} type={type} onClick={onClick} name={name} />
        </div>
        </>
    )
}

export default LabelInputs;