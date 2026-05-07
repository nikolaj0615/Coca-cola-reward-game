import { useState } from 'react';
import { loginApi } from './api/auth.api';
import OnboardingModal from './onboarding/OnboardingModal';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showOnboarding, setShowOnboarding] = useState(false);
    const [onboardingStep, setOnboardingStep] = useState<'password' | 'mfa'>('password');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await loginApi(email, password);
            const { access_token, onboardingStep } = response.data;

            localStorage.setItem('token', access_token);
            localStorage.setItem('onboardingStep', onboardingStep);

            if (onboardingStep === 'done') {
                window.location.href = '/admin';
            } else {
                setOnboardingStep(onboardingStep);
                setShowOnboarding(true);
            }
        } catch (err) {
            setError('Pogrešan email ili lozinka.');
        } finally {
            setLoading(false);
        }
    };

    const handleOnboardingComplete = () => {
        const currentStep = localStorage.getItem('onboardingStep');
        if (currentStep === 'mfa') {
            setOnboardingStep('mfa');
        } else {
            window.location.href = '/admin';
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-md">

                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-white">Poruči Poklon</h1>
                    <p className="text-text-muted mt-1">Admin panel</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-text-muted mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                            placeholder="admin@poklon.ba"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-text-muted mb-1">Lozinka</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && <p className="text-primary text-sm">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg py-2.5 transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Prijava...' : 'Prijavi se'}
                    </button>
                </form>
            </div>

            {showOnboarding && (
                <OnboardingModal
                    step={onboardingStep}
                    onComplete={handleOnboardingComplete}
                />
            )}
        </div>
    );
}