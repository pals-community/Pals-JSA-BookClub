import { builders } from 'prettier/doc'
import { printers } from 'prettier/plugins/estree'

const { breakParent } = builders
const { estree } = printers

const isMultiKeyPattern = (node) => node.type === 'ObjectPattern' && node.properties.length > 1

const shouldBreak = ({ node, parent }) => {
    return Array.isArray(parent?.params) &&
    parent.params.includes(node) &&
    (parent.params.length > 1 || isMultiKeyPattern(node))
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
                return shouldBreak(path) ? forceBreak(doc) : doc
            },
        },
    },
}
