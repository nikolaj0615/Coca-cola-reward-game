interface ViewCodeModalProps {
    code: string;
    onClose: () => void;
}

export default function ViewCodeModal({ code, onClose }: ViewCodeModalProps) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-sm shadow-lg text-center">

                <h2 className="text-xl font-bold text-white mb-2">Dobitni kod</h2>
                <p className="text-text-muted text-sm mb-6">
                    Kompletan kod za ovog dobitnika
                </p>

                <div className="bg-background border border-border rounded-lg px-6 py-4 mb-6">
                    <span className="text-white text-2xl font-mono tracking-widest">{code}</span>
                </div>

                <button
                    onClick={onClose}
                    className="w-full border border-border text-text-muted font-semibold rounded-lg py-2.5 hover:text-white transition-colors"
                >
                    Zatvori
                </button>

            </div>
        </div>
    );
}