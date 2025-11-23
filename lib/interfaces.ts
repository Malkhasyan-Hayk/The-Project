export interface NavLinkProps {
    href: string;
    isActive?: boolean;
    label: string;
}

export interface ServiceProps {
    id?:number;
    title: string;
    description: string;
    buttonLabel: string;
}