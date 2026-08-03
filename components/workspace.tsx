"use client";

import { ReactNode } from "react";

type Props = {
  left: ReactNode;
  right: ReactNode;
};

export default function Workspace({ left, right }: Props) {
  return (
    <section id="workspace" className="workspace-v2">

      <div className="workspace-left">
        {left}
      </div>

      <div className="workspace-right">
        {right}
      </div>

    </section>
  );
}