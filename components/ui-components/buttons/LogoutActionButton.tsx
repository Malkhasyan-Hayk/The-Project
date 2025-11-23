interface LogoutActionButtonProps {
    action: (payload: FormData) => void
    label?: string | 'Logout'
}

export default function LogoutActionButton({action, label = 'Logout'}: LogoutActionButtonProps) {

    return (
        <form action={action}>
            <button
                type="submit"
                className="w-16 h-6 cursor-pointer text-xs font-semibold bg-neutral-600 text-white border border-neutral-600 py-1 px-2 rounded hover:bg-neutral-500 transition-colors duration-200"
            >
                {label}
            </button>
        </form>
    )
}