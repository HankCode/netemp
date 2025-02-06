import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

export default function ConsultationButton() {
  return (
    <Button
      size="lg"
      className="bg-gradient-to-r from-indigo-500 to-primary hover:from-indigo-600 hover:to-primary text-white font-semibold px-6 rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
    >
      <Calendar className="mr-1.5 !h-5 !w-5" />
      <span className="!text-base">Book a free consultation</span>
    </Button>
  );
}
