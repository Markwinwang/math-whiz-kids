import { GameMode, MathProblem, Operator } from '../types';

export const generateProblem = (mode: GameMode): MathProblem => {
  const id = Math.random().toString(36).substr(2, 9);
  
  if (mode === GameMode.TwoNumbers) {
    // 20以内的两个数字加减法
    // Constraint: Result must be between 0 and 20.
    let n1, n2, op, ans;
    do {
      n1 = Math.floor(Math.random() * 21); // 0-20
      n2 = Math.floor(Math.random() * 21); // 0-20
      op = Math.random() > 0.5 ? Operator.Add : Operator.Subtract;
      
      if (op === Operator.Add) {
        ans = n1 + n2;
      } else {
        ans = n1 - n2;
      }
    } while (ans < 0 || ans > 20);

    return {
      id,
      numbers: [n1, n2],
      operators: [op],
      answer: ans,
      text: `${n1} ${op} ${n2} = ?`
    };
  } else {
    // 10以内的三位数字加减法
    // Constraint: Numbers <= 10. Intermediate and final results >= 0.
    let n1, n2, n3, op1, op2, ans;
    do {
      n1 = Math.floor(Math.random() * 11); // 0-10
      n2 = Math.floor(Math.random() * 11);
      n3 = Math.floor(Math.random() * 11);
      op1 = Math.random() > 0.5 ? Operator.Add : Operator.Subtract;
      op2 = Math.random() > 0.5 ? Operator.Add : Operator.Subtract;

      let intermediate = op1 === Operator.Add ? n1 + n2 : n1 - n2;
      
      // Keep intermediate simple (non-negative)
      if (intermediate < 0) {
        ans = -1; // Force retry
        continue;
      }

      ans = op2 === Operator.Add ? intermediate + n3 : intermediate - n3;

    } while (ans < 0 || ans > 20); // Keep final answer reasonably within 20 for simplicity, though prompt implied input constraints.

    return {
      id,
      numbers: [n1, n2, n3],
      operators: [op1, op2],
      answer: ans,
      text: `${n1} ${op1} ${n2} ${op2} ${n3} = ?`
    };
  }
};