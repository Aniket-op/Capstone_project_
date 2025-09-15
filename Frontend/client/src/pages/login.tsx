import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { authApi } from "@/lib/auth";
import { loginSchema, signupSchema, type LoginData, type SignupData } from "@shared/schema";
import { useLocation } from "wouter";

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const loginForm = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" }
  });

  const signupForm = useForm<SignupData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { username: "", email: "", password: "" }
  });

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: LoginData) => authApi.login(email, password),
    onSuccess: () => {
      toast({ title: "Login successful!", description: "Welcome back!" });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: error.message || "Invalid credentials",
        variant: "destructive"
      });
    }
  });

  const signupMutation = useMutation({
    mutationFn: ({ username, email, password }: SignupData) => 
      authApi.signup(username, email, password),
    onSuccess: () => {
      toast({ title: "Account created!", description: "Welcome to Solar Panel Monitor!" });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Signup failed",
        description: error.message || "Failed to create account",
        variant: "destructive"
      });
    }
  });

  const handleLogin = (data: LoginData) => {
    loginMutation.mutate(data);
  };

  const handleSignup = (data: SignupData) => {
    signupMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <div className="bg-blue-500 p-3 rounded-full">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
                </svg>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Smart Solar Panel Cleaner</h1>
            <p className="text-gray-600">Monitor and optimize your solar panel performance</p>
          </div>

          {/* Auth Toggle Buttons */}
          <div className="flex bg-gray-100 p-1 rounded-lg mb-8">
            <button
              onClick={() => setIsSignup(false)}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200 ${
                !isSignup 
                  ? "bg-white text-blue-500 shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              }`}
              data-testid="button-login-tab"
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignup(true)}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200 ${
                isSignup 
                  ? "bg-white text-blue-500 shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              }`}
              data-testid="button-signup-tab"
            >
              Sign Up
            </button>
          </div>

          {!isSignup ? (
            /* Login Form */
            <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-6">
              <div>
                <Label htmlFor="loginEmail">Email address</Label>
                <Input
                  id="loginEmail"
                  type="email"
                  {...loginForm.register("email")}
                  placeholder="Enter your email"
                  data-testid="input-login-email"
                />
                {loginForm.formState.errors.email && (
                  <p className="text-red-500 text-sm mt-1">{loginForm.formState.errors.email.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="loginPassword">Password</Label>
                <Input
                  id="loginPassword"
                  type="password"
                  {...loginForm.register("password")}
                  placeholder="Enter your password"
                  data-testid="input-login-password"
                />
                {loginForm.formState.errors.password && (
                  <p className="text-red-500 text-sm mt-1">{loginForm.formState.errors.password.message}</p>
                )}
              </div>
              <Button 
                type="submit" 
                className="w-full bg-blue-500 hover:bg-blue-600"
                disabled={loginMutation.isPending}
                data-testid="button-login-submit"
              >
                {loginMutation.isPending ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          ) : (
            /* Signup Form */
            <form onSubmit={signupForm.handleSubmit(handleSignup)} className="space-y-6">
              <div>
                <Label htmlFor="signupUsername">Username</Label>
                <Input
                  id="signupUsername"
                  type="text"
                  {...signupForm.register("username")}
                  placeholder="Choose a username"
                  data-testid="input-signup-username"
                />
                {signupForm.formState.errors.username && (
                  <p className="text-red-500 text-sm mt-1">{signupForm.formState.errors.username.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="signupEmail">Email address</Label>
                <Input
                  id="signupEmail"
                  type="email"
                  {...signupForm.register("email")}
                  placeholder="Enter your email"
                  data-testid="input-signup-email"
                />
                {signupForm.formState.errors.email && (
                  <p className="text-red-500 text-sm mt-1">{signupForm.formState.errors.email.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="signupPassword">Password</Label>
                <Input
                  id="signupPassword"
                  type="password"
                  {...signupForm.register("password")}
                  placeholder="Create a password"
                  data-testid="input-signup-password"
                />
                {signupForm.formState.errors.password && (
                  <p className="text-red-500 text-sm mt-1">{signupForm.formState.errors.password.message}</p>
                )}
              </div>
              <Button 
                type="submit" 
                className="w-full bg-green-500 hover:bg-green-600"
                disabled={signupMutation.isPending}
                data-testid="button-signup-submit"
              >
                {signupMutation.isPending ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
