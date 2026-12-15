import { LoaderCircle, Send } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

export function SubmitButton({ loading, label }: { loading: boolean; label: string }) {
  return (
    <button type="submit" disabled={loading} className={buttonClasses("gold", "lg", "w-full disabled:opacity-70 sm:w-auto")}>
      {loading ? (
        <>
          <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
          <span>Sending...</span>
        </>
      ) : (
        <>
          <span>{label}</span>
          <Send className="h-4 w-4" aria-hidden="true" />
        </>
      )}
    </button>
  );
}
