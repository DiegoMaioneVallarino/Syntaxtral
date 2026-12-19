import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem uniqueIdentity {α : Type*} [Mul α] (e f : α)
    (he : ∀ x : α, e*x=x) (hf : ∀ x : α, x*f=x) : e=f := by
  calc
    e = e*f := (hf e).symm
    _ = f := he f

#print axioms uniqueIdentity
end GodelsEyeBaseline
