import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/app/queryClient";
import { Toaster } from "react-hot-toast";

interface AppProvidersProps {
    children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
    return (
        <QueryClientProvider client={queryClient}>
            {children}

            <Toaster
                position="top-right"
                reverseOrder={false}
                containerStyle={{
                    zIndex: 99999,
                }}
                toastOptions={{
                    duration: 3000,
                    style: {
                        fontSize: "13px",
                        borderRadius: "8px",
                    },
                    success: {
                        duration: 3000,
                    },
                    error: {
                        duration: 4000,
                    },
                }}
            />
        </QueryClientProvider>
    );
}