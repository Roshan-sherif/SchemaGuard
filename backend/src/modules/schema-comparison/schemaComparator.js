function findRemovedTables(oldSchema, newSchema) {

    const removedTables = [];

    for (const table of oldSchema.tables) {

        const exists = newSchema.tables.some(
            item => item.name === table.name
        );

        if (!exists) {
            removedTables.push({
                table: table.name,
                change: "REMOVED"
            });
        }
    }

    return removedTables;
}
function findAddedTables(oldSchema, newSchema) {
    const addedTables = []

    for (const table of newSchema.tables) {
        const exists = oldSchema.tables.some(
            item => item.name === table.name
        );
        if (!exists) {
            addedTables.push({
                table: table.name,
                change: "ADDED"
            });
        }
    }
    return addedTables
}
function findRemovedColumns(oldSchema, newSchema) {

    const removedCol = [];

    for (const oldTable of oldSchema.tables) {

        const newTable = newSchema.tables.find(
            item => item.name === oldTable.name
        );

        if (newTable) {

            for (const column of oldTable.columns) {

                const exist = newTable.columns.some(
                    item => item.name === column.name
                );

                if (!exist) {
                    removedCol.push({
                        table: oldTable.name,
                        column: column.name,
                        change: "REMOVED"
                    });
                }
            }
        }
    }

    return removedCol;
}

function findAddedColumns(oldSchema, newSchema) {

    const addedCol = [];

    for (const table of newSchema.tables) {

        const oldTable = oldSchema.tables.find(
            item => item.name === table.name
        );

        if (oldTable) {

            for (const col of table.columns) {

                const exist = oldTable.columns.some(
                    item => item.name === col.name
                );

                if (!exist) {
                    addedCol.push({
                        table: table.name,
                        column: col.name,
                        change: "ADDED"
                    });
                }
            }
        }
    }

    function findModifiedColumns(oldSchema, newSchema) {

    const modifiedColumns = [];

    for (const oldTable of oldSchema.tables) {

        const newTable = newSchema.tables.find(
            item => item.name === oldTable.name
        );

        if (newTable) {

            for (const oldColumn of oldTable.columns) {

                const newColumn = newTable.columns.find(
                    item => item.name === oldColumn.name
                );

                if (newColumn) {

                    // Check data type changes
                    if (oldColumn.type !== newColumn.type) {

                        modifiedColumns.push({
                            table: oldTable.name,
                            column: oldColumn.name,
                            change: "TYPE_CHANGED",
                            oldValue: oldColumn.type,
                            newValue: newColumn.type
                        });
                    }

                    // Check nullability changes
                    if (oldColumn.nullable !== newColumn.nullable) {

                        modifiedColumns.push({
                            table: oldTable.name,
                            column: oldColumn.name,
                            change: "NULLABILITY_CHANGED",
                            oldValue: oldColumn.nullable,
                            newValue: newColumn.nullable
                        });
                    }
                }
            }
        }
    }

    return modifiedColumns;
}
    return addedCol;
}    module.exports = { findRemovedTables, findAddedTables, findRemovedColumns, findAddedColumns }