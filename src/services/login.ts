import { FormDataProps } from "@/modules/Auth/Login/dto/FormDataProps"
import axios from "axios"

export const login = async (formData: FormDataProps) => {
    const res = await axios.post(`/api/auth/login`, {email: formData.email, password: formData.password})
    return res
}