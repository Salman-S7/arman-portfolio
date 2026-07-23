import { MotionProvider } from "@/components/motion";

export default function Template({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <MotionProvider>{children}</MotionProvider>;
}
