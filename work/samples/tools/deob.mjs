// Static deobfuscator for javascript-obfuscator string-array output.
// Only the string-array, decoder and rotation functions are evaluated, inside a bare vm context.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import vm from 'node:vm';

const require = createRequire('/tmp/wc/');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');
const prettier = require('prettier');

const [, , inFile, outFile] = process.argv;
const src = fs.readFileSync(inFile, 'utf8');
const ast = parser.parse(src, { sourceType: 'unambiguous', errorRecovery: true });

let arrayFn, decoderFn, rotationPath;
traverse(ast, {
  FunctionDeclaration(p) {
    const body = p.node.body.body;
    const decl = body[0];
    if (
      decl?.type === 'VariableDeclaration' &&
      decl.declarations[0]?.init?.type === 'ArrayExpression' &&
      decl.declarations[0].init.elements.length > 20 &&
      decl.declarations[0].init.elements.every((e) => e?.type === 'StringLiteral')
    ) arrayFn = p;
  },
});
const arrayName = arrayFn.node.id.name;
traverse(ast, {
  FunctionDeclaration(p) {
    if (p === arrayFn || p.parentPath.type !== 'Program') return;
    if (generate(p.node).code.includes(arrayName + '()')) decoderFn = p;
  },
  CallExpression(p) {
    const [a0, a1] = p.node.arguments;
    if (
      p.node.callee.type === 'FunctionExpression' &&
      a0?.type === 'Identifier' && a0.name === arrayName &&
      a1?.type === 'NumericLiteral'
    ) rotationPath = p;
  },
});
const decoderName = decoderFn.node.id.name;

const ctx = vm.createContext({});
vm.runInContext(
  [generate(arrayFn.node).code, generate(decoderFn.node).code, '(' + generate(rotationPath.node).code + ');',
   `globalThis.__d = ${decoderName};`].join('\n'),
  ctx, { timeout: 5000 },
);
const decode = ctx.__d;

const aliases = new Set([decoderName]);
let grew = true;
while (grew) {
  grew = false;
  traverse(ast, {
    VariableDeclarator(p) {
      const { id, init } = p.node;
      if (id.type === 'Identifier' && init?.type === 'Identifier' && aliases.has(init.name) && !aliases.has(id.name)) {
        aliases.add(id.name);
        grew = true;
      }
    },
  });
}

if (rotationPath.parentPath.isSequenceExpression()) rotationPath.remove();
else rotationPath.parentPath.isExpressionStatement() ? rotationPath.parentPath.remove() : rotationPath.remove();
arrayFn.remove();
decoderFn.remove();

let decoded = 0;
traverse(ast, {
  CallExpression: {
    exit(p) {
      const { callee, arguments: args } = p.node;
      if (callee.type === 'Identifier' && aliases.has(callee.name) && args.length === 1 && args[0].type === 'NumericLiteral') {
        p.replaceWith(t.stringLiteral(String(decode(args[0].value))));
        decoded++;
      }
    },
  },
});

traverse(ast, {
  VariableDeclarator(p) {
    const { id, init } = p.node;
    if (id.type === 'Identifier' && init?.type === 'Identifier' && aliases.has(id.name)) p.remove();
  },
});

const isIdent = (s) => /^[A-Za-z_$][\w$]*$/.test(s);
traverse(ast, {
  BinaryExpression: {
    exit(p) {
      const { left, right, operator } = p.node;
      if (operator === '+' && left.type === 'StringLiteral' && right.type === 'StringLiteral') {
        p.replaceWith(t.stringLiteral(left.value + right.value));
      } else if (operator === '+' && right.type === 'StringLiteral' && left.type === 'BinaryExpression' &&
                 left.operator === '+' && left.right.type === 'StringLiteral') {
        p.replaceWith(t.binaryExpression('+', left.left, t.stringLiteral(left.right.value + right.value)));
      }
    },
  },
  UnaryExpression: {
    exit(p) {
      const { operator, argument } = p.node;
      if (operator === '!' && argument.type === 'NumericLiteral') p.replaceWith(t.booleanLiteral(!argument.value));
      else if (operator === '!' && argument.type === 'UnaryExpression' && argument.operator === '!' &&
               argument.argument.type === 'ArrayExpression') p.replaceWith(t.booleanLiteral(true));
      else if (operator === 'void' && argument.type === 'NumericLiteral') p.replaceWith(t.identifier('undefined'));
    },
  },
  MemberExpression: {
    exit(p) {
      const prop = p.node.property;
      if (p.node.computed && prop.type === 'StringLiteral' && isIdent(prop.value)) {
        p.node.computed = false;
        p.node.property = t.identifier(prop.value);
      }
    },
  },
  ObjectProperty(p) {
    const k = p.node.key;
    if (k.type === 'StringLiteral' && isIdent(k.value)) p.node.key = t.identifier(k.value);
  },
  NumericLiteral(p) {
    delete p.node.extra;
  },
  StringLiteral(p) {
    delete p.node.extra;
  },
});

const code = generate(ast, { jsescOption: { minimal: true } }).code;
const pretty = await prettier.format(code, { parser: 'babel', printWidth: 110 });
fs.writeFileSync(outFile, pretty);
console.error(`${inFile}: decoded ${decoded} string calls, aliases=${aliases.size}`);
