import React from 'react';
import { Input } from 'antd';

const { TextArea: AntdTextArea } = Input;

const TextArea = ({ ...props }) => {
    const { name, value, onChange, rows, placeholder, maxLength, error = null } = props;

    const convertToDefEventPara = (name: any, value: any) => ({
        target: {
            name,
            value,
        },
    });

    return (
        <>
            <AntdTextArea
                name={name}
                value={value}
                rows={rows}
                placeholder={placeholder}
                maxLength={maxLength}
                onChange={(e) =>
                    onChange(convertToDefEventPara(name, e.target.value))
                }
            />
            {error && (
                <div className="error-message" style={{ color: 'red' }}>
                    {error}
                </div>
            )}
        </>
    );
};

export default TextArea;
