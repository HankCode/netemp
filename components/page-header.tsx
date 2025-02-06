// components/PageHeader.tsx
import React from "react";
import Container from "./Container";

interface PageHeaderProps {
  title: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title }) => {
  return (
    <header className="w-full dark:bg-zinc-900 bg-zinc-100 py-12">
      <Container>
        <h1 className="text-4xl font-bold text-white">{title}</h1>
      </Container>
    </header>
  );
};

export default PageHeader;
