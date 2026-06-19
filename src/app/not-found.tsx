import type { Metadata } from "next";
import type { FC } from "react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
};

const NotFoundPage: FC = () => null;

export default NotFoundPage;
