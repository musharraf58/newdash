export function createStack() {
  return [];
}

export function push(stack, value) {
  const next = [...stack, value];
  return next;
}

export function pop(stack) {
  if (stack.length === 0) return { next: stack, popped: null };
  const next = stack.slice(0, -1);
  const popped = stack[stack.length - 1];
  return { next, popped };
}

export function evaluateRPN(expression) {
  if (!expression.trim()) return null;
  const tokens = expression.trim().split(/\s+/);
  const stack = [];
  for (const token of tokens) {
    if (!Number.isNaN(Number(token))) {
      stack.push(Number(token));
    } else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) return NaN;
      switch (token) {
        case '+':
          stack.push(a + b);
          break;
        case '-':
          stack.push(a - b);
          break;
        case '*':
          stack.push(a * b);
          break;
        case '/':
          stack.push(a / b);
          break;
        default:
          return NaN;
      }
    }
  }
  return stack.length === 1 ? stack[0] : NaN;
}
