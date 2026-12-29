const { extractSchema } = require("../src/modules/schema-parser/schemaExtractor");
const { normalizeSchema } = require("../src/modules/schema-parser/schemaNormalizer");
const { parseSchema } = require("../src/modules/schema-parser/schemaParser");
const { validateSchema } = require("../src/modules/schema-parser/schemaValidator");

const sql = `
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE
);

CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    user_id INTEGER REFERENCES users(id)
);
`;

const schemaVal = {
    tables: [
        {
            name: "users",
            columns: [
                { name: "id" },
                { name: "email" },
                { name: "email" }
            ]
        }
    ]
};



const ast = parseSchema(sql);

const schema = extractSchema(ast);
const normalizedSchema = normalizeSchema(schema);
const result = validateSchema(normalizedSchema);
console.log(result)


console.dir(normalizedSchema, { depth: null });