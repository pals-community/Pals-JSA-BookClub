import { builders } from 'prettier/doc'
import { printers } from 'prettier/plugins/estree'

const { breakParent } = builders
const { estree } = printers

const isMultiKeyParameter = ({ node, key, parent }) => {
    return node.type === 'ObjectPattern' &&
    node.properties.length > 1 &&
    key !== 'id' &&
    Array.isArray(parent.params) &&
    parent.params.includes(node)
}

const forceBreak = (doc) => {
    return doc.type === 'group' 
    ? { ...doc, break: true } 
    : [breakParent, doc]
}

export default {
    printers: {
        estree: {
            ...estree,
            print(path, ...rest) {
                const doc = estree.print(path, ...rest)
                return isMultiKeyParameter(path) ? forceBreak(doc) : doc
            },
        },
    },
}
