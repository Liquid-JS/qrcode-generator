const { readFileSync } = require('fs')
const { registerHooks } = require('module')
const { dirname, resolve } = require('path')
const { fileURLToPath } = require('url')
const ts = require('typescript')

// Transpile TypeScript test sources in-process (no type checking; `tsc -p tsconfig.test.json --noEmit` covers that)

const configFile = resolve(__dirname, '../tsconfig.test.json')
const { config } = ts.readConfigFile(configFile, ts.sys.readFile)
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, dirname(configFile))
const compilerOptions = {
    ...options,
    module: ts.ModuleKind.ESNext,
    declaration: false,
    sourceMap: false,
    inlineSourceMap: true,
    inlineSources: true
}

registerHooks({
    resolve: (specifier, context, nextResolve) => {
        try {
            return nextResolve(specifier, context)
        } catch (err) {
            // Sources import siblings as `./foo.js`; fall back to `./foo.ts`
            if (/^\.\.?\//.test(specifier) && specifier.endsWith('.js'))
                return nextResolve(specifier.slice(0, -3) + '.ts', context)
            throw err
        }
    },
    load: (url, context, nextLoad) => {
        if (!url.startsWith('file:') || !url.endsWith('.ts'))
            return nextLoad(url, context)

        const fileName = fileURLToPath(url)
        const { outputText } = ts.transpileModule(readFileSync(fileName, 'utf8'), { compilerOptions, fileName })
        return { format: 'module', source: outputText, shortCircuit: true }
    }
})

process.setSourceMapsEnabled(true)

// Better Set inspection for failed tests

Set.prototype.inspect = function () {
    return `Set { ${Array.from(this.values()).join(', ')} }`
}
