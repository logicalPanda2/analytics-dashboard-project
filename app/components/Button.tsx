export default function Button({onClick, content, styles}: ButtonProps) {
    return(
        <button
            onClick={onClick}
            className={`px-3 py-1 rounded transition border border-solid border-neutral-300 ${styles}`}
        >
            {content}
        </button>
    );
}