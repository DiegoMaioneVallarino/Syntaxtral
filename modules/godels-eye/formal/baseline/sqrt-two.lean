import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem sqrtTwo : Irrational (Real.sqrt 2) := by
  exact irrational_sqrt_two

#print axioms sqrtTwo
end GodelsEyeBaseline
