import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem differenceSquares (a b : ℝ) : a^2-b^2=(a-b)*(a+b) := by ring

#print axioms differenceSquares
end GodelsEyeBaseline
