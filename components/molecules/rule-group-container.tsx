export function RuleGroupContainer(props: any) {
    const { combinatorSelector, addRuleAction, addGroupAction, removeGroupAction, children } = props;

    return (
        <div className="border border-[#5a6b8a] rounded-lg p-4 mt-3 bg-[#22345a]">

            {/* Header */}
            <div className="flex items-center gap-2 mb-3">
                {combinatorSelector}

                {addRuleAction}

                {addGroupAction}

                {removeGroupAction}
            </div>

            {/* Body */}
            <div className="space-y-2 pl-2 border-l border-[#5a6b8a]">
                {children}
            </div>

        </div>
    );
}