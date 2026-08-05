import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function Container({ children, className = '', id }: ContainerProps) {
  return (
    <div 
      id={id} 
      className={`mx-auto max-w-[1200px] px-6 md:px-12 w-full ${className}`}
    >
      {children}
    </div>
  );
}
