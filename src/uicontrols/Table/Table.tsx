import React, { forwardRef, Ref } from 'react';
import { Table, TableProps } from 'antd';

// Define the type for the ref
type PrintableTableProps<T> = TableProps<T> & { ref?: Ref<HTMLDivElement> };

// Forward the ref to the Table component
const PrintableTable = forwardRef<HTMLDivElement, PrintableTableProps<any>>((props, ref) => (
    <Table
        {...props}
        ref={ref as any}   // Ensure the ref matches the expected type for the Table component
    />
));

export default PrintableTable;
