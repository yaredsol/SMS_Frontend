import React, { useState } from "react";
import { AutoComplete, Input } from "antd";

interface OptionType {
    id: number;
    name: any;
}

interface AutocompleteComponentProps {
    name: any;
    label: any;
    value: any | null;
    error?: any | null;
    onChange: (value: any) => void;
    options: OptionType[];
    required?: boolean;
    style?: React.CSSProperties; // Add style prop
}

const AutocompleteComponent: React.FC<AutocompleteComponentProps> = ({
    name,
    label,
    value,
    error = null,
    onChange,
    options,
    required = false,
    style, // Destructure style
}) => {
    const [validationError, setValidationError] = useState<string | null>(null);
    const [inputValue, setInputValue] = useState<string>(value || "");
    const [filteredOptions, setFilteredOptions] = useState<OptionType[]>([]);

    // Validate the input value
    const handleValidation = (val: string) => {
        const isValid = options.some((item) => item.name === val);
        if (!val) {
            setValidationError(null);
        } else if (!isValid) {
            setValidationError("Please select a valid option.");
        } else {
            setValidationError(null);
        }
    };

    // Handle input changes
    const handleChange = (val: string) => {
        setInputValue(val);
        onChange(val);
        handleValidation(val);

        setFilteredOptions(
            options.filter((item) =>
                item.name && typeof item.name === "string"
                    ? item.name.toLowerCase().includes(val.toLowerCase())
                    : false
            )
        );
    };

    return (
        <div
            style={{
                marginBottom: "16px",
                ...style,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                width: "100%", // Ensure responsiveness
            }}
        >
            <AutoComplete
                value={inputValue}
                style={{
                    width: "100%", // Full width for small screens
                    maxWidth: "357.31px", // Max width for larger screens
                    minWidth: "100px", // Minimum width for small screens
                    margin: "7px 0px",
                    borderRadius: "0",
                    ...style, // Additional styles passed via props
                }}
                allowClear={false}
                options={filteredOptions.map((item) => ({ value: item.name }))}
                onChange={handleChange}
                onFocus={() => setFilteredOptions(options)}
            >
                <Input
                    placeholder={label}
                    style={{
                        height: "56px",
                        borderRadius: "2",
                        width: "100%", // Input width adapts to parent
                    }}
                />
            </AutoComplete>
            {(validationError || error) && (
                <div
                    style={{
                        color: "#d32f2f",
                        paddingTop: "10px",
                        margin: "7px 10px",
                        textAlign: "left",
                        width: "100%",
                    }}
                >
                    {validationError || error}
                </div>
            )}
        </div>
    );
};

export default AutocompleteComponent;
