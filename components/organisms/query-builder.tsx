"use client";

import { QueryBuilder as RQB, RuleGroupType } from "react-querybuilder";
import { useQueryState } from "nuqs";
import { useMemo } from "react";

import { fields } from "@/lib/query-builder-config";
import { users } from "@/lib/dummy-data";

import { AddRuleButton, AddGroupButton } from "@/components/atoms/add-buttons";
import { CombinatorSelector } from "@/components/molecules/combinator-selector";
import { FieldSelector } from "@/components/atoms/field-selector";
import { RemoveButton } from "@/components/atoms/remove-button";
import { ValueEditor } from "@/components/atoms/value-editor";
import { OperatorSelector } from "@/components/atoms/operator-selector";

const defaultQuery: RuleGroupType = {
    combinator: "and",
    rules: [],
};

export function QueryBuilder() {

    // nuqs URL state sync
    const [query, setQuery] = useQueryState(
        "filter",
        {
            defaultValue: defaultQuery,
            parse: (value) => JSON.parse(value),
            serialize: (value) => JSON.stringify(value),
        }
    );

    // filtering logic
    const filteredUsers = useMemo(() => {

        if (!query || query.rules.length === 0) {
            return users;
        }

        return users.filter((user) => {

            return query.rules.every((rule: any) => {

                const fieldValue = user[rule.field as keyof typeof user];

                if (!fieldValue) return false;

                switch (rule.operator) {

                    case "=":
                        return fieldValue == rule.value;

                    case "!=":
                        return fieldValue != rule.value;

                    case ">":
                        return fieldValue > rule.value;

                    case "<":
                        return fieldValue < rule.value;

                    case "contains":
                        return String(fieldValue)
                            .toLowerCase()
                            .includes(rule.value.toLowerCase());

                    default:
                        return true;
                }
            });

        });

    }, [query]);

    return (
        <div className="bg-[#1b2a47] border border-[#3b4d6b] rounded-xl p-4 text-white">

            <RQB
                fields={fields}
                query={query || defaultQuery}
                onQueryChange={setQuery}
                controlElements={{
                    combinatorSelector: CombinatorSelector,
                    fieldSelector: FieldSelector,
                    operatorSelector: OperatorSelector,
                    valueEditor: ValueEditor,
                    addRuleAction: AddRuleButton,
                    addGroupAction: AddGroupButton,
                    removeRuleAction: RemoveButton,
                    removeGroupAction: RemoveButton,
                }}
            />

            {/* URL synced state */}
            <div className="mt-4">
                <h3 className="font-bold mb-2">URL Synced Query:</h3>

                <pre className="text-xs bg-black/30 p-2 rounded">
                    {JSON.stringify(query, null, 2)}
                </pre>
            </div>

            {/* filtered results */}
            <div className="mt-4">

                <h3 className="font-bold mb-2">
                    Filtered Users ({filteredUsers.length})
                </h3>

                <div className="space-y-1">

                    {filteredUsers.map(user => (

                        <div
                            key={user.id}
                            className="p-2 rounded bg-[#22345a]"
                        >
                            {user.name} — {user.email} — {user.age} — {user.role}
                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}