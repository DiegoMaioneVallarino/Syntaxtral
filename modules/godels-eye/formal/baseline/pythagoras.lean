import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem pythagorasAlgebra (a b c : ℝ)
    (h : (a+b)^2 = 4*(a*b/2)+c^2) : a^2+b^2=c^2 := by nlinarith

#print axioms pythagorasAlgebra
end GodelsEyeBaseline
