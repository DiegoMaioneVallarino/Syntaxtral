import Mathlib

open scoped BigOperators
open Filter

set_option warningAsError true
namespace GodelsEyeBaseline

theorem handshake {V : Type*} [Fintype V] (G : SimpleGraph V)
    [DecidableRel G.Adj] : (∑ v : V, G.degree v) = 2 * G.edgeFinset.card := by
  exact G.sum_degrees_eq_twice_card_edges

#print axioms handshake
end GodelsEyeBaseline
