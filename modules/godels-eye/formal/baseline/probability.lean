import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem finiteAdditivity {ι Ω : Type*} [Fintype ι] [Fintype Ω]
    (w : Ω → ℝ) (a : Ω → ℝ) (b : ι → Ω → ℝ)
    (h : ∀ x, (∑ i, b i x) = 1) :
    (∑ x, w x * a x) = ∑ i, ∑ x, w x * a x * b i x := by
  rw [Finset.sum_comm]
  apply Finset.sum_congr rfl
  intro x hx
  rw [← Finset.mul_sum, h x, mul_one]

#print axioms finiteAdditivity
end GodelsEyeBaseline
