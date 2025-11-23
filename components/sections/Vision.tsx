import Image from "next/image";

export default function Vision({title, description}: { title: string; description: string }) {

    return (
        <div className="py-4 lg:py-26 px-4 lg:px-0 flex flex-col-reverse lg:flex-row bg-neutral-50 gap-10 lg:gap-20">
            <div className="flex-1/2 flex justify-end">
                <div className="max-w-none md:max-w-[560px] mx-auto lg:mx-0 lg:max-w-[600px]">
                    <Image
                        className="mb-4"
                        src="/images/vision.png"
                        alt="star-rating"
                        width={40}
                        height={40}
                    />
                    <h2 className="mb-4 font-bold text-neutral-800 text-xl md:text-2xl lg:text-3xl">{title}</h2>
                    <p className="text-neutral-500 text-sm lg:text-lg font-light">{description}</p>
                </div>
            </div>
            <div className="flex-1/2 flex items-center justify-center">
                <Image
                    src="/images/main-vision.png"
                    alt="star-rating"
                    width={550}
                    height={366}
                />
            </div>
        </div>
    )
}