import { InputFileds } from "./InputFields";

export interface FormProps {
    title: string;
    buttonText: string;
    className: string;
    fields: InputFileds[];
    onSubmit?: (data: Record<string, string>) => void;
}