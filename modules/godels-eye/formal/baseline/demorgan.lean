import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem deMorgan {α : Type*} (A B : Set α) : (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ := by
  ext x
  simp

#print axioms deMorgan
end GodelsEyeBaseline
