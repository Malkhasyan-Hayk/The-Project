import {Colors} from "@/lib/types";

interface ButtonProps {
    label: string,
    disabled?: boolean,
    color?: Colors,
}

export default function Button({label, disabled, color = "default"}: ButtonProps) {
    const buttonStyle = {
        default: "bg-white text-neutral-800 hover:bg-neutral-50",
        primary: "bg-indigo-600 text-white hover:bg-indigo-500",
        dark: "bg-neutral-800 text-white hover:bg-neutral-700",
        secondary: "bg-neutral-600 text-white hover:bg-neutral-500",
        success: "bg-green-600 text-white hover:bg-green-500",
        warning: "bg-orange-600 text-white hover:bg-orange-500",
        danger: "bg-red-600 text-white hover:bg-red-500",
        info: "bg-blue-500 text-white hover:bg-blue-400",
    }

    return (
        <button
            disabled={disabled}
            className={`${buttonStyle[color]} px-4 py-2 rounded cursor-pointer transition-colors duration-200`}
        >
            {label}
        </button>
    )
}