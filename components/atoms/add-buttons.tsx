import { Plus } from "lucide-react";
import { Button } from "../ui/button";

export function AddRuleButton({ handleOnClick }: any) {
    return (
        <Button
            size="sm"
            onClick={handleOnClick}
            className="bg-[#5a6b8a] hover:bg-[#6f82a8]"
        >
            <Plus size={14} /> Rule
        </Button>
    );
}

export function AddGroupButton({ handleOnClick }: any) {
    return (
        <Button
            size="sm"
            onClick={handleOnClick}
            className="bg-[#5a6b8a] hover:bg-[#6f82a8]"
        >
            <Plus size={14} /> Group
        </Button>
    );
}