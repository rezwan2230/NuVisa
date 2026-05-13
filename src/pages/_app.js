import ToastProvider from "@/contexts/ToastContext";
import ReduxProvider from "@/store/redux-provider";
import "@/styles/globals.css";
import { useEffect } from "react";
import Router from "next/router";
import { trackPageView } from "@/lib/gtag";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    const handleRouteChange = (url) => {
      trackPageView({
        page_path: url,
        page_title: typeof document !== 'undefined' ? document.title : "",
        page_location: typeof window !== 'undefined' ? window.location.href : "",
      });
    };

    handleRouteChange(
      typeof window !== 'undefined'
        ? `${window.location.pathname}${window.location.search}${window.location.hash}`
        : "/"
    );

    Router.events.on("routeChangeComplete", handleRouteChange);

    // Initialize Stripe when the script loads (with error handling to prevent app crash)
    if (typeof window !== 'undefined') {
      const initStripe = () => {
        try {
          if (window.Stripe && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
            window.stripeInstance = window.Stripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
            console.log('Stripe initialized successfully');
          } else if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
            console.warn('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not set');
          }
        } catch (error) {
          // Silently catch Stripe initialization errors to prevent app crash
          console.warn('Stripe initialization skipped:', error.message);
          window.stripeInstance = null;
        }
      };
      
      // If Stripe is already loaded
      if (window.Stripe) {
        initStripe();
      } else {
        // Wait for the script to load
        const handleLoad = () => {
          initStripe();
          window.removeEventListener('load', handleLoad);
        };
        window.addEventListener('load', handleLoad);
        
        // Also try after a short delay in case load already fired
        const timeoutId = setTimeout(() => {
          if (window.Stripe && !window.stripeInstance) {
            initStripe();
          }
        }, 100);
        
        return () => {
          Router.events.off("routeChangeComplete", handleRouteChange);
          window.removeEventListener('load', handleLoad);
          clearTimeout(timeoutId);
        };
      }

      return () => {
        Router.events.off("routeChangeComplete", handleRouteChange);
      };
    }
  }, []);

  return (
    <ReduxProvider>
      <ToastProvider>
        <Component {...pageProps} />
      </ToastProvider>
    </ReduxProvider>
  );
}
