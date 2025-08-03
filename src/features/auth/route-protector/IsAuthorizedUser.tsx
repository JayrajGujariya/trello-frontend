import { axiosInstance } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { useEffect, type FC } from "react";
import { useNavigate } from "react-router";

type Props = {
  children?: React.ReactNode;
};

export const IsAuthorizedUser: FC<Props> = ({ children }) => {
  const {isError } = useQuery({
    queryKey: ["loggedInUser"],
    queryFn: async () => {
      let result = await axiosInstance.get("/auth/verify-token");
      return result.data;
    },
  });
  const navigate = useNavigate();
  useEffect(() => {
    if (isError) {
      navigate("/auth");
    }
  }, [isError]);
  return children;
};
