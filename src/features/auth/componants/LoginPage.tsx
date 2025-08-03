import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema } from "../model/loginSchema";
import type z from "zod";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "@/api";

export function LoginPage({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  console.log("API URL:", import.meta.env.VITE_API_BASE_URL);

  const loginMutation = useMutation({
    mutationFn: async (payload: { email: string; password: string }) => {
      let result = await axiosInstance.post("/auth", payload);
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["taskdata"],
      });
      queryClient.invalidateQueries({
        queryKey: ["currentuser"],
      });
      queryClient.invalidateQueries({
        queryKey: ["fetchstatus"],
      });
      navigate("/workspace");
    },
    onError: (error: any) => {
      setError(error?.response?.data?.message);
    },
  });
  const [errorMsg, setError] = useState<string | null>(null);

  const submit = async (data: z.infer<typeof loginSchema>) => {
    loginMutation.mutate(data);
  };

  return (
    <div
      className={cn(
        "flex flex-col h-[100vh] gap-6 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-6",
        className
      )}
      {...props}
    >
      <Card className="w-full max-w-md h-auto shadow-lg rounded-2xl border border-indigo-200 bg-white">
        <CardHeader>
          <CardTitle className="text-indigo-900 font-extrabold">
            Login to your account
          </CardTitle>
          <CardDescription className="text-indigo-700">
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(submit)}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email" className="text-indigo-800 font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  placeholder="m@example.com"
                  {...register("email")}
                  className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label
                    htmlFor="password"
                    className="text-indigo-800 font-medium"
                  >
                    Password
                  </Label>
                  <a
                    href="#"
                    className="ml-auto text-sm text-indigo-600 hover:text-indigo-800 underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input
                  id="password"
                  type="password"
                  {...register("password")}
                  className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <Button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                  disabled={loginMutation.isPending}
                >
                  Login
                </Button>
                {errorMsg && (
                  <p className="text-red-500 text-center mt-2">{errorMsg}</p>
                )}
              </div>
            </div>
            <div className="mt-4 text-center text-indigo-700 text-sm">
              Don&apos;t have an account?{" "}
              <Link
                to={"signup"}
                className="text-indigo-600 font-semibold hover:text-indigo-800 underline"
              >
                Sign up
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
