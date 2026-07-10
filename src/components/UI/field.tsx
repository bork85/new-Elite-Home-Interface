type FieldProps = {
    icon: React.ReactNode;
    label: string;
    htmlFor?: string;
    children: React.ReactNode;
    className?: string;
}

export function Field({icon, label, children, className}:FieldProps) {
    return (
        <div className={`flex items-center gap-3 border border-gray-300 w-max-4/5 ${className ?? ''}`}>
            <div className="px-2 ml-2">{icon}</div>
            <div className="flex-1 py-2 w-full">
                <label className="block mb-1 text-sm font-medium text-start">{label}</label>
                {children}
            </div>
        </div>
    )
}