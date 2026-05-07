interface SuccessModalProps {
    onFinish: () => void;
}

export default function SuccessModal({ onFinish }: SuccessModalProps) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-lg shadow-lg text-center">
                <div className="text-5xl mb-4">🎉</div>
                <h2 className="text-xl font-bold text-text mb-4">
                    Uspješno ste potvrdili nagradu!
                </h2>
                <p className="text-text-muted mb-8">
                    Očekujte poziv od Pošte za preuzimanje nagrade.
                </p>
                <button
                    onClick={onFinish}
                    className="w-full bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg py-3 transition-colors"
                >
                    ZAVRŠI
                </button>
            </div>
        </div>
    );
}