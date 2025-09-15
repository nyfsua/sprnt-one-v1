import React, { createContext, useContext } from "react";

/**
 * Minimal Sidebar implementation so layout.js can render.
 * Replace with your real UI library (shadcn/ui, radix, etc.) when ready.
 */

const SidebarContext = createContext({});

export function SidebarProvider({ children }) {
  return <SidebarContext.Provider value={{}}>{children}</SidebarContext.Provider>;
}

export function Sidebar({ children, className }) {
  return <aside className={className || "w-72 bg-white border-r"}>{children}</aside>;
}

export function SidebarContent({ children, className }) {
  return <div className={className || "p-4"}>{children}</div>;
}

export function SidebarTrigger({ children, className, onClick }) {
  return (
    <button className={className || "p-1"} onClick={onClick} type="button">
      {children}
    </button>
  );
}

export function SidebarFooter({ children, className }) {
  return <div className={className || "p-4 border-t"}>{children}</div>;
}

// default export not required, but keep named exports as layout expects them.
