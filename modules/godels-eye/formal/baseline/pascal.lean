import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem pascal (n k : ℕ) : Nat.choose (n+1) (k+1) = Nat.choose n k + Nat.choose n (k+1) := by
  rw [Nat.choose_succ_succ]

#print axioms pascal
end GodelsEyeBaseline
