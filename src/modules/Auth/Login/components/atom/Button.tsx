import { ButtonProps } from "../../dto/Button.types";

const Button = ({onClick, className, text}: ButtonProps) => {
    return(
        <button onClick={onClick} className={className}>{text}</button>
    )
}

export default Button;