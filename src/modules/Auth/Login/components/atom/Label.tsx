type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;


const Label = (props: LabelProps) => {
    return(
        <label {...props}></label>
    )
}

export default Label;