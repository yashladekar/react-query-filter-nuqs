import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
export function OperatorSelector(props: any) {
    return (
        <Select value={props.value} onValueChange={props.handleOnChange}>
            <SelectTrigger className="w-37.5 bg-[#2c3e63] border-[#5a6b8a]">
                <SelectValue />
            </SelectTrigger>

            <SelectContent>
                {props.options.map((opt: any) => (
                    <SelectItem key={opt.name} value={opt.name}>
                        {opt.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}