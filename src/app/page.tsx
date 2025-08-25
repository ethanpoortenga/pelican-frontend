import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Zap, Shield, Palette } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container px-4 py-24 md:py-32">
          <div className="mx-auto max-w-[980px] text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              Welcome to <span className="text-primary">Pelican</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
              A modern web application built with Next.js, React, and shadcn/ui.
              Featuring a beautiful UI, authentication, and real-time data management.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="gap-2">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to build modern apps
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Powered by the latest technologies and best practices
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <Zap className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>Lightning Fast</CardTitle>
                  <CardDescription>
                    Built with Next.js 15 and React 19 for optimal performance and user experience
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Server components</li>
                    <li>• Optimized bundling</li>
                    <li>• Edge runtime support</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Shield className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>Secure by Default</CardTitle>
                  <CardDescription>
                    Enterprise-grade security with authentication and authorization built-in
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• JWT authentication</li>
                    <li>• Role-based access</li>
                    <li>• Data encryption</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Palette className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>Beautiful UI</CardTitle>
                  <CardDescription>
                    Modern, accessible components with dark mode support out of the box
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• shadcn/ui components</li>
                    <li>• Tailwind CSS</li>
                    <li>• Responsive design</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}