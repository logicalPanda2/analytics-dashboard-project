export default function Card({value, label, children}: CardProps) {
    return (
        <div className="p-4 bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4/5 rounded-lg">
            <p className="text-3xl mb-1">{value}</p>
            <p className="text-2xl mb-4 text-neutral-700">{label}</p>
            {children}
        </div>
    );
}