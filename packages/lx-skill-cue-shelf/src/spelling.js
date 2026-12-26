// Optimal string alignment distance (adjacent transpositions count as one).
// Reuse two preceding rows, and stop once no edit fits the caller's budget.
export function distance(a, b, limit) {
  const x = Array.from(a),
    y = Array.from(b)
  if (Math.abs(x.length - y.length) > limit) return limit + 1
  let last = Array.from({ length: y.length + 1 }, (_, j) => j),
    older
  for (let i = 1; i <= x.length; i++) {
    const row = [i]
    let low = i
    for (let j = 1; j <= y.length; j++) {
      let n = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && x[i - 2] === y[j - 1] && x[i - 1] === y[j - 2])
        n = Math.min(n, older[j - 2] + 1)
      row.push(n)
      if (n < low) low = n
    }
    if (low > limit) return limit + 1
    older = last
    last = row
  }
  return last[y.length]
}
