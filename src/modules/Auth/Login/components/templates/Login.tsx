import useLogin from "../../hooks/useLogin";
import Form from "../organisms/Form"

const Login = () => {
    const {loginFileds, handleData} = useLogin()
    return(
        <Form fields={loginFileds} buttonText="Ingresar" title="Login" className="bg-white/10
            backdrop-blur-lg
            border border-white/20
            shadow-xl" onSubmit={handleData}/>
    )
}

export default Login;