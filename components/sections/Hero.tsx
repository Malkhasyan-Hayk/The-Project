import Image from "next/image";
import Button from "@/components/ui-components/buttons/Button";

interface HeroProps {
    title: string;
    description: string;
    buttonLabel: string;
}

export function Hero({title, description, buttonLabel}: HeroProps) {

    return (
        <div className="w-full flex flex-col-reverse gap-20 lg:gap-0 lg:flex-row py-0 lg:py-20">
            <div className="max-w-[600px] mx-auto w-full lg:w-1/2 lg:max-w-none flex justify-center items-center">
                <div className="pl-4 pr-4 lg:pl-8 lg:pr-2">
                    <h1 className="mb-4 font-bold text-neutral-800 text-xl md:text-2xl lg:text-4xl">{title}</h1>
                    <p className="text-neutral-500 text-sm lg:text-lg mb-12">
                        {description}
                    </p>
                    <Button label={buttonLabel} color="success"/>
                </div>
            </div>
            <div className="w-full lg:w-1/2 flex justify-center items-center">
                <Image
                    preload={true}
                    width={698}
                    height={338}
                    src={"/images/hero.webp"}
                    alt={"Hero image"}
                />
            </div>
        </div>
    )
}