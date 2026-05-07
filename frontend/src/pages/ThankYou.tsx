import { DotLottieReact } from '@lottiefiles/dotlottie-react';

export default function ThankYou() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
            <div className="text-center">
                <DotLottieReact
                    src="https://lottie.host/0b3f771b-bb7c-41ed-a8e5-95420543794a/YnWhd8mdbI.lottie"
                    loop
                    autoplay
                />
                <h1 className="text-3xl font-bold text-primary mb-4">Čestitamo!</h1>
                <p className="text-text-muted text-lg">
                    Hvala Vam što ste učestvovali u našoj nagradnoj igri.
                </p>
            </div>
        </div>
    );
}