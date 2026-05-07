import ChangePassword from './ChangePassword.tsx';
import MfaSetup from './MfaSetup.tsx'

interface OnboardingModalProps {
    step: 'password' | 'mfa';
    onComplete: () => void;
}

export default function OnboardingModal({ step, onComplete }: OnboardingModalProps) {
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-md">

                <div className="flex items-center gap-2 mb-6">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        step === 'password' ? 'bg-primary text-white' : 'bg-primary text-white'
                    }`}>1</div>
                    <div className={`flex-1 h-0.5 ${step === 'mfa' ? 'bg-primary' : 'bg-border'}`} />
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        step === 'mfa' ? 'bg-primary text-white' : 'bg-border text-text-muted'
                    }`}>2</div>
                </div>

                <h2 className="text-xl font-bold text-white mb-1">
                    {step === 'password' ? 'Promjena lozinke' : 'Podešavanje MFA'}
                </h2>
                <p className="text-text-muted text-sm mb-6">
                    {step === 'password'
                        ? 'Molimo promijenite inicijalnu lozinku.'
                        : 'Skenirajte QR kod u Google Authenticatoru.'}
                </p>

                {step === 'password' && <ChangePassword onSuccess={onComplete} />}
                {step === 'mfa' && <MfaSetup onSuccess={onComplete} />}

            </div>
        </div>
    );
}