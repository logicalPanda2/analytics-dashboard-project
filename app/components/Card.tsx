export default function Card({value, label, styles, children}: CardProps) {
    return (
        <div className={`p-4 bg-neutral-50 min-w-2xs max-w-4xl rounded-lg ${styles}`}>
            <p className="text-3xl mb-1">{value}</p>
            <p className="text-2xl mb-4 text-neutral-700">{label}</p>
            {children}
        </div>
    );
}