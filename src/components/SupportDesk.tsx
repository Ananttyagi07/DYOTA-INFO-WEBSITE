import { useState } from "react";
import { Headphones } from "lucide-react";
import SupportTicketForm from "./support/SupportTicketForm";

const SupportDesk = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      {/* Floating Support Button */}
      <button
        onClick={() => setIsFormOpen(true)}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="Open Support Desk"
      >
        <Headphones className="w-7 h-7 group-hover:rotate-12 transition-transform duration-300" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
      </button>

      {/* Support Ticket Form Modal */}
      {isFormOpen && (
        <SupportTicketForm onClose={() => setIsFormOpen(false)} />
      )}
    </>
  );
};

export default SupportDesk;
