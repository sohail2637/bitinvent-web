import React from "react";
import Footer from "@/app/components/Footer/Footer"
import Header  from '@/app/components/Header/Header';

export default function Layout({ children }) {
  return (
    
    <div className="flex flex-col min-h-screen">
    <Header />
    <main className="flex-1">
      {children}
    </main>
    <Footer />
  </div>

);
}