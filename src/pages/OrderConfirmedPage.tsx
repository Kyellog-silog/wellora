import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export function OrderConfirmedPage() {
  return (
    <div className="flex min-h-screen flex-col bg-tint">
      <Header />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-5 py-8 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-light text-4xl">
          ✅
        </div>
        <h1 className="mb-2 text-2xl font-bold text-ink">Order confirmed!</h1>
        <p className="mb-6 text-muted">
          Thanks for joining Wellora. Your personalized plan is on its way — check your inbox in
          the next 2-3 business days.
        </p>
      </main>
      <Footer />
    </div>
  );
}
