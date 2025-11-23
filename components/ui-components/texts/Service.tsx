import {ServiceProps} from "@/lib/interfaces";
import Button from "@/components/ui-components/buttons/Button";

export default function Service({title, description, buttonLabel}: ServiceProps) {

    return (
        <div>
            <h3 className="text-neutral-800 font-semibold tracking-wid mb-4 lg:mb-14 pl-2 text-lg border-l-4 border-l-indigo-600">{title}</h3>
            <p className="text-neutral-500 mb-2 lg:mb-6">{description}</p>
            <Button label={buttonLabel} color="info"/>
        </div>
    )
}