
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";
import { deleteDocument } from "@/lib/actions/documents";
import { Button } from "@/components/ui/button";

export function DeleteDocumentButton({
  id,
  tracking,
  redirectTo,
  label,
}: {
  id: string;
  tracking: string;
  redirectTo?: string;
  label?: boolean;
}) {
  const [pending, setPending] = useState(false);
  const router = useRouter();

  const go = async () => {
    if (
      !confirm(
        `Permanently delete ${tracking} and its tracking history? This cannot be undone.`
      )
    ) {
      return;
    }

    setPending(true);

    try {
      const r = await deleteDocument(id);

      if (!r.ok) {
        toast.error(r.error);
        return;
      }

      toast.success(`${tracking} deleted`);

      if (redirectTo) {
        router.push(redirectTo);
      }

      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete document."
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <Button
      variant={label ? "destructive" : "ghost"}
      size={label ? "default" : "icon"}
      title="Delete"
      disabled={pending}
      onClick={go}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2
          className={
            label ? "h-4 w-4" : "h-4 w-4 text-destructive"
          }
        />
      )}
      {label && "Delete"}
    </Button>
  );
}
