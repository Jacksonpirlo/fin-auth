"use client"
import Link from "next/link";
import { FormProps } from "../../dto/FormProps";
import LabelInputs from "../molecules/LabelInputs";
import { usePathname } from "next/navigation";

const Form = ({title, buttonText, className, fields, onSubmit}: FormProps) => {
    const pathName = usePathname();
    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries()) as Record<string, string>;
        onSubmit?.(data);
    };

    return(
        <form className={`${className} flex justify-center items-center p-10 mt-50 w-125 flex-col m-5 rounded-xs`} onSubmit={handleSubmit}>
            <h1 className="text-center m-5 font-bold text-2xl">{title}</h1>
            {fields.map((field, index) => (
                <LabelInputs 
                    key={index} 
                    text={field.text} 
                    className="text-[16px]" 
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                />
            ))}
            {pathName == "/auth/forgot-password" ? <Link href="/auth/login" className="m-2 text-[13px]">Volver a login</Link> : <Link href="/auth/forgot-password" className="m-2 text-[13px]">¿Olvidaste tu contraseña?</Link>}
            <button type="submit" className="bg-[#FFC400] w-[50%] text-black p-3 mt-5 rounded-xs text-center">{buttonText}</button>
        </form>
    )
}

export default Form;