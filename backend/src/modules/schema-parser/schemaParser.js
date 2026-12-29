const {parse}=require('pgsql-ast-parser')

function parseSchema(sql){
    if (!sql || typeof sql != 'string'){
        throw new Error('SQL input must be a non-empty string')
    }
    try {
        return parse(sql)
    } catch (error) {
        throw new Error(`SQL parsing failed: ${error.message}`)
    }
    
}
module.exports={parseSchema}