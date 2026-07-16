import type { ReactElement } from 'react'

type BadgesProps = {
    icon: ReactElement;
    label: string;
}
export function Badges({icon, label}: BadgesProps) {
    return (
        <div className="w- flex items-center justify-start gap-4">
            {icon} {label}
        </div>

    )
}