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
import type z from "zod";
import { signupSchema } from "../model/signupSchema";
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "@/api";
import type { AxiosError } from "axios";
export function SignupPage({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const navigate = useNavigate();

  const signupMutation = useMutation({
    mutationFn: async (payload: {
      roleId: number;
      email: string;
      password: string;
      firstName: string;
      lastName: string;
    }) => {
      let result = await axiosInstance.post("/user/signup", payload);
      return result.data;
    },
    onSuccess: () => {
      navigate("/auth");
    },
  });

  const submit = async (data: z.infer<typeof signupSchema>) => {
    const payLoad = {
      ...data,
      roleId: 1,
    };
    signupMutation.mutate(payLoad);
  };

  return (
    <div
      className={cn(
        "flex flex-col h-[100vh] gap-6 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-6",
        className
      )}
      {...props}
    >
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto shadow-lg rounded-2xl border border-indigo-200 bg-white">
        <CardHeader>
          <CardTitle className="text-indigo-900 font-extrabold">
            Hello, welcome
          </CardTitle>
          <CardDescription className="text-indigo-700">
            signup to getting started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(submit)}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label
                  htmlFor="firstName"
                  className="text-indigo-800 font-medium"
                >
                  First Name
                </Label>
                <Input
                  id="firstName"
                  placeholder="firstName"
                  {...register("firstName")}
                  className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              <div className="grid gap-3">
                <Label
                  htmlFor="lastName"
                  className="text-indigo-800 font-medium"
                >
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  placeholder="lastName"
                  {...register("lastName")}
                  className="border-indigo-300 focus:border-indigo-500 focus:ring-indigo-500"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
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
                <Label
                  htmlFor="password"
                  className="text-indigo-800 font-medium"
                >
                  Password
                </Label>
                <Input
                  id="password"
                  placeholder="password"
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
                  disabled={signupMutation.isPending}
                >
                  {signupMutation.isPending ? "Signing up..." : "Signup"}
                </Button>
                {signupMutation.isError && (
                  <p className="text-red-500 text-sm mt-2">
                    {
                      (
                        signupMutation.error as AxiosError<{
                          message: string;
                        }>
                      ).response?.data.message
                    }
                  </p>
                )}
                {signupMutation.isSuccess && (
                  <p className="text-green-600 text-sm mt-2">
                    Signup successful!
                  </p>
                )}
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
