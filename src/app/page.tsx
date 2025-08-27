"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Shield, RefreshCw } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { GoogleSignIn } from "@/components/google-signin";

export default function Home() {
  const { googleLogin, isLoading: authLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  // Redirect if already authenticated
  if (isAuthenticated) {
    router.push("/dashboard");
    return null;
  }

  const handleGoogleSuccess = async (credential: string) => {
    try {
      const success = await googleLogin(credential);
      if (success) {
        toast.success("Successfully signed in with Google!");
        router.push("/dashboard");
      } else {
        toast.error("Google sign-in failed");
      }
    } catch (error) {
      toast.error("Google sign-in failed. Please try again.");
    }
  };

  const handleGoogleError = (error: any) => {
    console.error("Google sign-in error:", error);
    toast.error("Google sign-in failed. Please try again.");
  };

  // Show loading if auth is still loading
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Shield className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Pelican</h1>
          <p className="text-muted-foreground text-lg">
            Simple. Secure. Connected.
          </p>
        </div>
        
        {/* Sign In Card */}
        <Card className="border-2">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Welcome</CardTitle>
            <CardDescription className="text-base">
              Continue with your Google account to get started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Google Sign-In */}
            <div className="flex justify-center">
              <GoogleSignIn
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                disabled={authLoading}
              />
            </div>

            {/* Info note */}
            <div className="p-4 bg-muted/50 rounded-lg border">
              <p className="text-sm text-muted-foreground text-center">
                <strong>One-click authentication</strong><br />
                Sign up or log in automatically with your Google account.
                Your account will be created if it doesn't exist.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 bg-green-500 rounded-full" />
                <span>Secure OAuth authentication</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 bg-blue-500 rounded-full" />
                <span>Real-time system monitoring</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 bg-purple-500 rounded-full" />
                <span>Modern dashboard interface</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          Built with Next.js, React, and TypeScript
        </div>
      </div>
    </div>
  );
}