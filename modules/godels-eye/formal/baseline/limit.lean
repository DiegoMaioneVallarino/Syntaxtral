import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem uniqueLimit (u : ℕ → ℝ) (a b : ℝ)
    (ha : Filter.Tendsto u Filter.atTop (nhds a))
    (hb : Filter.Tendsto u Filter.atTop (nhds b)) : a=b := by
  exact tendsto_nhds_unique ha hb

#print axioms uniqueLimit
end GodelsEyeBaseline
