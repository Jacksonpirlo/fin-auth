import Form from "../../Login/components/organisms/Form";
import useForgotPassword from "../../Login/hooks/useForgotPassword";
const ForgotPassword = () => {
    const {ForgotPassWordFields} = useForgotPassword();
    return(
        <Form title="Olvide mi contaseña" buttonText="Enviar" className="bg-white/10
                    backdrop-blur-lg
                    border border-white/20
                    shadow-xl" 
                    fields={ForgotPassWordFields} onSubmit={() => {}} />
    )
}

export default ForgotPassword;