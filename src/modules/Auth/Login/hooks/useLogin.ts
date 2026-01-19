import { login } from "@/services/login";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

const useLogin = () => {
    const router = useRouter()
     const loginFileds = [
        {text: "Correo", type: "email", name: "email", placeholder: "Ingresa tu correo"},
        {text: "Contraseña", type: "password", name: "password", placeholder: "Ingresa tu contraseña"}
    ];

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })

    const handleData = async (data: Record<string, string>) => {
        console.log("Datos recibidos:", data);
        const loginData = {
        email: data.email || "",
        password: data.password || "",
    };
        setFormData(loginData);

        try {
            const res = await login(loginData);
            if (res.status === 200) {
            toast.success(`Bienvenido ${res.data.user.email}`, {autoClose: 2000})
            setTimeout(() => {
                window.location.href = 'https://fin-dashboard-kappa.vercel.app/'
            }, 2000)
        } 
        } catch (error) {
            toast.error(`${error}`, {})
        }
        
    }


    return {
        loginFileds,
        handleData,
        formData
    }
}

export default useLogin;