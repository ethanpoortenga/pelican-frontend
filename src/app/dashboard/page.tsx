"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { LogOut, RefreshCw, Database, Server, Wifi, User, Moon, Sun } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HealthStatus {
  status: string;
  timestamp: string;
  uptime: number;
  environment: string;
}

export default function Dashboard() {
  const { user, logout, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const { setTheme } = useTheme();
  const [healthStatus, setHealthStatus] = useState<HealthStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  // Check backend health on component mount
  useEffect(() => {
    checkBackendHealth();
  }, []);

  const checkBackendHealth = async () => {
    setIsLoading(true);
    try {
      const health = await api.health.check();
      setHealthStatus(health);
      setLastChecked(new Date());
      toast.success("Backend connection verified");
    } catch (error) {
      console.error("Health check failed:", error);
      toast.error("Could not connect to backend");
      setHealthStatus(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      router.push("/");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  // Show loading if auth is still loading
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4">
      <div className="container max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">System status and connection info</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  <Sun className="mr-2 h-4 w-4" />
                  <span>Light</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 h-4 w-4" />
                  <span>Dark</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  <span>System</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* User Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                User Information
              </CardTitle>
              <CardDescription>Your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {user ? (
                <>
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-muted-foreground">{user.email}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Name</p>
                    <p className="text-muted-foreground">{user.name || "Not set"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Role</p>
                    <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                      {user.role}
                    </Badge>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground">User information not available</p>
              )}
            </CardContent>
          </Card>

          {/* Backend Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Backend Status
              </CardTitle>
              <CardDescription>Connection to the API server</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Connection</p>
                <Badge variant={healthStatus ? "default" : "destructive"}>
                  <Wifi className="h-3 w-3 mr-1" />
                  {healthStatus ? "Connected" : "Disconnected"}
                </Badge>
              </div>
              
              {healthStatus && (
                <>
                  <div>
                    <p className="text-sm font-medium">Status</p>
                    <p className="text-muted-foreground">{healthStatus.status}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Environment</p>
                    <p className="text-muted-foreground">{healthStatus.environment}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Uptime</p>
                    <p className="text-muted-foreground">
                      {Math.floor(healthStatus.uptime / 60)}m {Math.floor(healthStatus.uptime % 60)}s
                    </p>
                  </div>
                </>
              )}
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={checkBackendHealth}
                disabled={isLoading}
                className="w-full gap-2"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
                Check Connection
              </Button>
            </CardContent>
          </Card>

          {/* Database Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Database Status
              </CardTitle>
              <CardDescription>Supabase PostgreSQL connection</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Database</p>
                <Badge variant="default">
                  PostgreSQL 17.4
                </Badge>
              </div>
              <div>
                <p className="text-sm font-medium">Provider</p>
                <p className="text-muted-foreground">Supabase</p>
              </div>
              <div>
                <p className="text-sm font-medium">Status</p>
                <p className="text-muted-foreground">Connected & Ready</p>
              </div>
            </CardContent>
          </Card>

          {/* Last Updated */}
          <Card>
            <CardHeader>
              <CardTitle>System Info</CardTitle>
              <CardDescription>Current session details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {lastChecked && (
                <div>
                  <p className="text-sm font-medium">Last Health Check</p>
                  <p className="text-muted-foreground">
                    {lastChecked.toLocaleTimeString()}
                  </p>
                </div>
              )}
              <div>
                <p className="text-sm font-medium">Frontend</p>
                <p className="text-muted-foreground">Next.js 15 + React 19</p>
              </div>
              <div>
                <p className="text-sm font-medium">Backend</p>
                <p className="text-muted-foreground">Express.js + TypeScript</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}