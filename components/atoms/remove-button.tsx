import { Button } from "../ui/button";
import { X } from "lucide-react";
export function RemoveButton({ handleOnClick }: any) {
    return (
        <Button
            size="icon"
            variant="destructive"
            onClick={handleOnClick}
            className="h-8 w-8"
        >
            <X size={14} />
        </Button>
    );
}