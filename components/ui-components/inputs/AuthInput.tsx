import {InputType} from "@/lib/types";

interface AuthInputProps {
    id: string
    label: string;
    name: string;
    type: InputType;
    placeholder: string;
    required?: boolean;
    error?: string[]
}

export default function AuthInput({
                                      id,
                                      label,
                                      name,
                                      type,
                                      placeholder,
                                      required,
                                      error,
                                  }: AuthInputProps
) {

    return (
        <>
            <label htmlFor={id} className="text-sm mb-2 ml-1 block font-semibold">{label} {required && (<sup>*</sup>)}</label>
            <input
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                className="w-full bg-white border-2 border-neutral-300 p-3 text-sm rounded-md"
            />
            {error?.map((item, index) => (
                <span key={`error-${name}-${index}`} className="text-xs text-red-500 mt-1">{item}</span>
            ))}
        </>
    )
}