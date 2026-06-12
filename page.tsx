"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "../context/AppContext";

function OnboardingForm() {
  const { lang, t } = useApp();
  const searchParams = useSearchParams();

  // Pre-fill fields from URL query parameters if present
  const orderIdFromUrl = searchParams.get("orderId") || searchParams.get("order") || "";
  const emailFromUrl = searchParams.get("email") || "";

  const [orderId, setOrderId] = useState(orderIdFromUrl);
  const [googleUrl, setGoogleUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim() || !googleUrl.trim()) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: orderId.trim(),
          googleUrl: googleUrl.trim(),
          email: emailFromUrl,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || t.onboarding.errorTitle);
      }

      setIsSuccess(true);
    } catch (err) {
      console.error("[Onboarding] Submission error:", err);
      setErrorMessage(err instanceof Error ? err.message : t.onboarding.errorTitle);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="w-full max-w-lg mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-brand-blue-100 text-center animate-fade-in">
        <div className="w-16 h-16 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-brand-blue-950 mb-4 font-montserrat">
          {t.onboarding.successTitle}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          {t.onboarding.successDesc}
        </p>
        <button
          onClick={() => (window.location.href = "/")}
          className="px-6 py-3 bg-brand-blue-600 hover:bg-brand-blue-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer"
        >
          {lang === "fr"
            ? "Retour à l'accueil"
            : lang === "es"
            ? "Volver al inicio"
            : lang === "ca"
            ? "Tornar a l'inici"
            : "Back to Home"}
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-2xl border border-brand-blue-50 relative overflow-hidden">
      {/* Decorative top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-blue-600 via-brand-gold-500 to-brand-blue-800" />

      <h2 className="text-2xl md:text-3xl font-extrabold text-brand-blue-950 mb-2 font-montserrat">
        {t.onboarding.title}
      </h2>
      <p className="text-sm md:text-base text-gray-600 mb-8 leading-relaxed">
        {t.onboarding.subtitle}
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-brand-blue-950 mb-2">
            {t.onboarding.orderLabel}
          </label>
          <input
            type="text"
            required
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. 1001"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue-600 focus:border-transparent outline-none transition text-brand-blue-950 bg-gray-50/50"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-brand-blue-950 mb-2">
            {t.onboarding.urlLabel}
          </label>
          <input
            type="url"
            required
            value={googleUrl}
            onChange={(e) => setGoogleUrl(e.target.value)}
            placeholder={t.onboarding.urlPlaceholder}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue-600 focus:border-transparent outline-none transition text-brand-blue-950 bg-gray-50/50"
          />
          <span className="text-xs text-gray-500 mt-2 block leading-relaxed">
            {lang === "fr"
              ? "Astuce : Vous pouvez trouver ce lien sur Google Maps en cliquant sur 'Partager' sur la fiche de votre entreprise."
              : lang === "es"
              ? "Consejo: Puedes encontrar este enlace en Google Maps haciendo clic en 'Compartir' en la ficha de tu negocio."
              : lang === "ca"
              ? "Consell: Pots trobar aquest enllaç a Google Maps fent clic a 'Comparteix' a la fitxa del teu negoci."
              : "Tip: You can find this link on Google Maps by clicking 'Share' on your business profile."}
          </span>
        </div>

        {errorMessage && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-center space-x-2">
            <svg
              className="w-5 h-5 flex-shrink-0 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-gradient-to-r from-brand-blue-600 to-brand-blue-800 text-white font-semibold rounded-xl hover:opacity-95 transition shadow-lg disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>{t.onboarding.loadingBtn}</span>
            </>
          ) : (
            <span>{t.onboarding.submitBtn}</span>
          )}
        </button>
      </form>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <div className="flex-1 bg-gray-50/50 min-h-screen py-20 px-4 flex items-center justify-center grid-bg">
      <Suspense
        fallback={
          <div className="w-full max-w-lg mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-brand-blue-50 flex flex-col items-center justify-center min-h-[300px]">
            <svg
              className="animate-spin h-10 w-10 text-brand-blue-600 mb-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </div>
        }
      >
        <OnboardingForm />
      </Suspense>
    </div>
  );
}
