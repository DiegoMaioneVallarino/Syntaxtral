import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem oddSum (n : ℕ) : (∑ k ∈ Finset.range n, (2*k+1)) = n^2 := by
  induction n with
  | zero => simp
  | succ n ih => rw [Finset.sum_range_succ, ih]; ring

#print axioms oddSum
end GodelsEyeBaseline
