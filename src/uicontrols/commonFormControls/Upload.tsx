import React from "react";
import { Upload, Button } from "antd";
import { UploadOutlined } from "@ant-design/icons";

const UploadComponent = ({ ...props }) => {
    const { name, label, error = null, defaultFileList, beforeUpload, maxCount, validFileFormat, fileRequired, isOptional, customFileFormatMessage } = props;

    return (
        <div style={{ width: 250 }}>
            {label && (
                <label htmlFor={name} style={{ marginBottom: '8px', display: 'block' }}>
                    {label}
                </label>
            )}
            <Upload
                id={name}
                name={name}
                defaultFileList={defaultFileList}
                beforeUpload={beforeUpload}
                maxCount={maxCount}
                listType="picture"
            >
                <Button icon={<UploadOutlined translate={undefined} />}>Upload File</Button>
            </Upload>

            {!isOptional && fileRequired ? (
                <div className="text-danger">Attachment is Required</div>
            ) : null}
            {validFileFormat ? (
                <div className="text-danger" style={{ marginTop: "8px" }}>
                    {customFileFormatMessage || "Invalid file format allowed!"}
                </div>
            ) : null}
            {error ? (
                <div className="text-danger">{error}</div>
            ) : null}
        </div>
    );
};

export default UploadComponent;
