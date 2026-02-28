export function RuleContainer(props: any) {
    const { children, removeRuleAction } = props;

    return (
        <div className="flex items-center gap-2 p-2 rounded bg-[#2c3e63]/30">
            <div className="flex-1 min-w-0">
                {children}
            </div>
            {removeRuleAction}
        </div>
    );
}