function extractSchema(ast) {
    if (!Array.isArray(ast)) {
        throw new Error('AST must be an array')


    }
    const tables = []
    for (const statement of ast) {
        if (statement.type !== 'create table') {
            continue
        }
        const table = {
            name: statement.name.name,
            columns: []
        };
        for (const column of statement.columns || []) {

            // Ignore non-column elements for now
            if (column.kind !== "column") {
                continue;
            }

            const constraints = column.constraints || [];

            const primaryKey = constraints.some(
                constraint => constraint.type === "primary key"
            );

            const unique = constraints.some(
                constraint => constraint.type === "unique"
            );

            const notNull = constraints.some(
                constraint => constraint.type === "not null"
            );

            const reference = constraints.find(
                constraint => constraint.type === "reference"
            );

            const dataType = column.dataType;

            const columnInfo = {
                name: column.name.name,
                type: dataType.name,
                config: dataType.config || null,
                nullable: !primaryKey && !notNull,
                primaryKey,
                unique,
                foreignKey: reference
                    ? {
                        table: reference.foreignTable.name,
                        columns: reference.foreignColumns.map(
                            item => item.name
                        )
                    }
                    : null
            };

            table.columns.push(columnInfo);
        }

        tables.push(table);
    }

    return { tables };
}

module.exports = { extractSchema };