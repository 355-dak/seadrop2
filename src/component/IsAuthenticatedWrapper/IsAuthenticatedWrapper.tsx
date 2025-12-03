"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface IsAuthenticatedWrapperProps {
  children: React.ReactNode;
}

const IsAuthenticatedWrapper: React.FC<IsAuthenticatedWrapperProps> = ({
  children,
}) => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("seaDropToken");
    if (!token) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
};

export default IsAuthenticatedWrapper;
