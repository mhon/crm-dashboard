import { Switch, Route, Router as WouterRouter, useLocation, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Loader2 } from "lucide-react";
import { setAuthTokenGetter, setBaseUrl } from "@workspace/api-client-react";
import { supabase } from "@/lib/supabase";
import { ThemeProvider } from "next-themes";

// In development, Vite proxies /api to the Express server automatically.
// In production, VITE_API_URL should point to your deployed API (e.g. Render, Railway).
let apiConfigError: string | null = null;
const apiUrl = import.meta.env.VITE_API_URL?.trim();
if (!apiUrl) {
  if (import.meta.env.PROD) {
    apiConfigError =
      "The CRM API address is not configured. Set VITE_API_URL to the deployed Express API origin.";
  }
} else {
  try {
    const parsedApiUrl = new URL(apiUrl);
    if (
      (parsedApiUrl.protocol !== "https:" && import.meta.env.PROD) ||
      parsedApiUrl.username ||
      parsedApiUrl.password ||
      parsedApiUrl.pathname !== "/" ||
      parsedApiUrl.search ||
      parsedApiUrl.hash
    ) {
      apiConfigError =
        "VITE_API_URL must be a credential-free HTTPS origin without a path or query string.";
    } else {
      setBaseUrl(parsedApiUrl.origin);
    }
  } catch {
    apiConfigError =
      "VITE_API_URL must be an absolute API origin, for example https://api.example.com.";
  }
}

setAuthTokenGetter(async () => {
  if (
    import.meta.env.DEV &&
    typeof window !== "undefined" &&
    localStorage.getItem("orbit_dev_session")
  ) {
    return "dev-token";
  }
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
});

// Pages
import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import LandingPage from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Customers from "@/pages/customers";
import CustomerDetail from "@/pages/customer-detail";
import Orders from "@/pages/orders";
import Companies from "@/pages/companies";
import Leads from "@/pages/leads";
import Tasks from "@/pages/tasks";
import Analytics from "@/pages/analytics";
import Workflows from "@/pages/workflows";
import Demo from "@/pages/demo";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[100dvh] w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) {
    return <Redirect to="/login" />;
  }

  return (
    <AppLayout>
      <Component />
    </AppLayout>
  );
}

function LoginRoute() {
  const { session, loading } = useAuth();
  const [location] = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-[100dvh] w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (session && location === "/login") {
    return <Redirect to="/dashboard" />;
  }

  return <Login />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/demo" component={Demo} />
      <Route path="/login" component={LoginRoute} />
      <Route path="/dashboard">
        <ProtectedRoute component={Dashboard} />
      </Route>
      <Route path="/customers">
        <ProtectedRoute component={Customers} />
      </Route>
      <Route path="/customers/:id">
        <ProtectedRoute component={CustomerDetail} />
      </Route>
      <Route path="/orders">
        <ProtectedRoute component={Orders} />
      </Route>
      <Route path="/companies">
        <ProtectedRoute component={Companies} />
      </Route>
      <Route path="/leads">
        <ProtectedRoute component={Leads} />
      </Route>
      <Route path="/tasks">
        <ProtectedRoute component={Tasks} />
      </Route>
      <Route path="/analytics">
        <ProtectedRoute component={Analytics} />
      </Route>
      <Route path="/workflows">
        <ProtectedRoute component={Workflows} />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  if (apiConfigError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
        <section
          role="alert"
          className="w-full max-w-xl space-y-3 rounded-lg border bg-card p-6 text-card-foreground shadow-sm"
        >
          <h1 className="text-lg font-semibold">CRM API configuration required</h1>
          <p className="text-sm text-muted-foreground">{apiConfigError}</p>
          <p className="text-sm text-muted-foreground">
            Please contact the application administrator. No dashboard requests have been sent to the frontend host.
          </p>
        </section>
      </main>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="crm-theme" disableTransitionOnChange>
            <AuthProvider>
              <Router />
            </AuthProvider>
          </ThemeProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
