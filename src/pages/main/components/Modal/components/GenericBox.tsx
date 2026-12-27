import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
}

const GenericBox = ({ children }: Props) => {
  return <div>{children}</div>;
};

export default GenericBox;
