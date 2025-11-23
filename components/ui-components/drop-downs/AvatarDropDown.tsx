import Image from "next/image";
import Link from "next/link";

interface AvatarDropDownProps {
    action: (payload: FormData) => void
    isAuth: boolean | string;
    email?: string;
    href: string
    logoutLabel: string
}

export function AvatarDropDown({isAuth, email, href, action, logoutLabel}: AvatarDropDownProps) {

    return (
        <div className="h-[40px] group">
            {isAuth ?
                <div className="relative w-[35px] h-[35px]">
                    <Image src={"/images/avatar.png"} alt={"avatar"} width={35} height={35}/>
                    <div
                        className="hidden group-hover:block absolute top-[120%] right-0 lg:right-auto lg:left-1/2 translate-x-1/4 lg:-translate-x-1/2 p-4 bg-white shadow-lg rounded-md">
                            <span
                                className="block text-sm border-b border-b-neutral-200 py-2 font-semibold"
                            >
                                {email}
                            </span>

                        <form action={action}>
                            <button
                                className="mt-2 w-full flex items-center justify-between gap-2 m-0 p-2 transition-colors duration-200 hover:bg-gray-100 cursor-pointer text-sm"
                            >
                                <span>{logoutLabel}</span>
                                <Image src={"/images/logout-1.png"} alt={"logout"} width={16} height={16}/>
                            </button>
                        </form>
                    </div>

                </div>
                :
                <Link
                    href={href}
                    className="w-[35px] h-[35px] bg-transparent hover:bg-neutral-50 transition-colors duration-200 cursor-pointer flex items-center justify-center"
                >
                    <Image src={"/images/login.png"} alt={"avatar"} width={20} height={20}/>
                </Link>
            }
        </div>
    )
}