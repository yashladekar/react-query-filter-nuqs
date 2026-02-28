import { Input } from "@/components/ui/input"
export function ValueEditor(props: any) {
    return (
        <Input
            value={props.value || ""}
            onChange={(e) => props.handleOnChange(e.target.value)}
            className="w-55 bg-[#2c3e63] border-[#5a6b8a]"
        />
    );
}