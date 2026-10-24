const CALCULATOR_ALIASES = new Set(['calc', 'calcular', 'calculadora']);

export async function handleCalculatorCommand(command, context) {
  if (!CALCULATOR_ALIASES.has(command)) return false;
  const { calculator, reply, prefix, q, args } = context;
  if (!calculator) return reply("Sistema de calculadora temporariamente indisponível.");

  if (!q) {
    return reply(`🧮 *Calculadora Científica*

${prefix}calc <expressão> - Calcula expressão
${prefix}calc converter <valor> <de> <para>

*Operadores:* + - * / ^ % !
*Funções:* sin, cos, tan, sqrt, log, abs, ceil, floor
*Constantes:* pi, e, phi

*Exemplos:*
${prefix}calc 2+2*3
${prefix}calc sqrt(144)
${prefix}calc sin(45)
${prefix}calc 5!
${prefix}calc converter 100 km mi`);
  }

  if (args[0]?.toLowerCase() === 'converter' || args[0]?.toLowerCase() === 'convert') {
    const valor = parseFloat(args[1]);
    const de = args[2]?.toLowerCase();
    const para = args[3]?.toLowerCase();
    if (isNaN(valor) || !de || !para) {
      return reply(`❌ Uso: ${prefix}calc converter <valor> <de> <para>\nExemplo: ${prefix}calc converter 100 km mi`);
    }
    const result = calculator.convert(valor, de, para);
    return reply(result.message);
  }

  const resultCalc = calculator.calculate(q, prefix);
  return reply(resultCalc.message);
}

export { CALCULATOR_ALIASES };
