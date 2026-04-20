type Column<T> = {
    key: keyof T;
    label: string;
};

type Props<T> = {
    data: T[];
    columns: Column<T>[];
};

export function DataTable<T extends object>({ data, columns }: Props<T>) {
    return (
        <table>
        <thead>
            <tr>
            {columns.map((col) => (
                <th key={String(col.key)}>{col.label}</th>
            ))}
            </tr>
        </thead>

        <tbody>
            {data.map((row, i) => (
            <tr key={i}>
                {columns.map((col) => (
                <td key={String(col.key)}>
                    {String(row[col.key])}
                </td>
                ))}
            </tr>
            ))}
        </tbody>
        </table>
    );
}