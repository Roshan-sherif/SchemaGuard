function normalizeType(type, config) {

    const typeAliases = {
        "character varying": "varchar",
        "varchar": "varchar",
        "int": "integer",
        "int4": "integer",
        "int8": "bigint",
        "bool": "boolean"
    };

    const normalizedType =
        typeAliases[type.toLowerCase()] || type.toLowerCase();

    if (config && config.length > 0) {
        return `${normalizedType}(${config.join(",")})`;
    }

    return normalizedType;
}


function normalizeSchema(schema) {

    if (!schema || !Array.isArray(schema.tables)) {
        throw new Error("Invalid schema structure");
    }

    const normalizedTables = schema.tables.map(table => ({

        name: table.name.toLowerCase(),

        columns: table.columns.map(column => ({

            name: column.name.toLowerCase(),

            type: normalizeType(column.type, column.config),

            nullable: column.nullable,

            primaryKey: column.primaryKey,

            unique: column.unique,

            foreignKey: column.foreignKey
                ? {
                    table: column.foreignKey.table.toLowerCase(),

                    columns: column.foreignKey.columns.map(name =>
                        name.toLowerCase()
                    )
                }
                : null

        }))

    }));

    return {
        tables: normalizedTables
    };
}

module.exports = { normalizeSchema };