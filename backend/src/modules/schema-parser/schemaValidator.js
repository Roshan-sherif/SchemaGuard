
function validateSchema(schema) {

    if (!schema || !Array.isArray(schema.tables)) {
        throw new Error("Invalid schema structure");
    }

    const existingNames = [];

    for (const table of schema.tables) {

        // Check table name
        if (!table.name) {
            throw new Error("Table name is missing");
        }

        // Check columns array
        if (!Array.isArray(table.columns)) {
            throw new Error("Table columns must be an array");
        }

        // Check duplicate table names
        const duplicate = existingNames.some(
            name => name === table.name
        );

        if (duplicate) {
            throw new Error(`Duplicate table name: ${table.name}`);
        }

        existingNames.push(table.name);

        // Check duplicate column names
        const existingColumns = [];

        for (const column of table.columns) {

            if (!column.name) {
                throw new Error(`Column name is missing in table: ${table.name}`);
            }

            const duplicateColumn = existingColumns.some(
                name => name === column.name
            );

            if (duplicateColumn) {
                throw new Error(
                    `Duplicate column '${column.name}' in table '${table.name}'`
                );
            }

            existingColumns.push(column.name);
        }
    }

    return true;
}

module.exports = { validateSchema };
