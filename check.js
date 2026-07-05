const ts = require('typescript');

const configFile = ts.readConfigFile('tsconfig.json', ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, './');
const program = ts.createProgram(parsed.fileNames, parsed.options);
const diagnostics = ts.getPreEmitDiagnostics(program);

diagnostics.forEach(diagnostic => {
  if (diagnostic.file && diagnostic.file.fileName.includes('App.tsx')) {
    const { line, character } = ts.getLineAndCharacterOfPosition(diagnostic.file, diagnostic.start);
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
    const lines = diagnostic.file.text.split('\n');
    console.log(`${diagnostic.file.fileName} (${line + 1},${character + 1}): ${message}`);
    console.log(`Line content: "${lines[line]}"`);
  }
});
