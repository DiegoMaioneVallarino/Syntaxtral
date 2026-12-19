export const baseline = [
  {
    "id": "odd-sum",
    "declaration": "GodelsEyeBaseline.oddSum",
    "scope": "candidate-statement",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem oddSum (n : ℕ) : (∑ k ∈ Finset.range n, (2*k+1)) = n^2 := by\n  induction n with\n  | zero => simp\n  | succ n ih => rw [Finset.sum_range_succ, ih]; ring\n\n#print axioms oddSum\nend GodelsEyeBaseline\n"
  },
  {
    "id": "difference",
    "declaration": "GodelsEyeBaseline.differenceSquares",
    "scope": "candidate-statement",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem differenceSquares (a b : ℝ) : a^2-b^2=(a-b)*(a+b) := by ring\n\n#print axioms differenceSquares\nend GodelsEyeBaseline\n"
  },
  {
    "id": "pythagoras",
    "declaration": "GodelsEyeBaseline.pythagorasAlgebra",
    "scope": "partial-model",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem pythagorasAlgebra (a b c : ℝ)\n    (h : (a+b)^2 = 4*(a*b/2)+c^2) : a^2+b^2=c^2 := by nlinarith\n\n#print axioms pythagorasAlgebra\nend GodelsEyeBaseline\n"
  },
  {
    "id": "sqrt-two",
    "declaration": "GodelsEyeBaseline.sqrtTwo",
    "scope": "candidate-statement",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem sqrtTwo : Irrational (Real.sqrt 2) := by\n  exact irrational_sqrt_two\n\n#print axioms sqrtTwo\nend GodelsEyeBaseline\n"
  },
  {
    "id": "pascal",
    "declaration": "GodelsEyeBaseline.pascal",
    "scope": "candidate-statement",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem pascal (n k : ℕ) : Nat.choose (n+1) (k+1) = Nat.choose n k + Nat.choose n (k+1) := by\n  rw [Nat.choose_succ_succ]\n\n#print axioms pascal\nend GodelsEyeBaseline\n"
  },
  {
    "id": "handshake",
    "declaration": "GodelsEyeBaseline.handshake",
    "scope": "candidate-statement",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem handshake {V : Type*} [Fintype V] (G : SimpleGraph V)\n    [DecidableRel G.Adj] : (∑ v : V, G.degree v) = 2 * G.edgeFinset.card := by\n  exact G.sum_degrees_eq_twice_card_edges\n\n#print axioms handshake\nend GodelsEyeBaseline\n"
  },
  {
    "id": "demorgan",
    "declaration": "GodelsEyeBaseline.deMorgan",
    "scope": "candidate-statement",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem deMorgan {α : Type*} (A B : Set α) : (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ := by\n  ext x\n  simp\n\n#print axioms deMorgan\nend GodelsEyeBaseline\n"
  },
  {
    "id": "identity",
    "declaration": "GodelsEyeBaseline.uniqueIdentity",
    "scope": "candidate-statement",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem uniqueIdentity {α : Type*} [Mul α] (e f : α)\n    (he : ∀ x : α, e*x=x) (hf : ∀ x : α, x*f=x) : e=f := by\n  calc\n    e = e*f := (hf e).symm\n    _ = f := he f\n\n#print axioms uniqueIdentity\nend GodelsEyeBaseline\n"
  },
  {
    "id": "limit",
    "declaration": "GodelsEyeBaseline.uniqueLimit",
    "scope": "candidate-statement",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem uniqueLimit (u : ℕ → ℝ) (a b : ℝ)\n    (ha : Filter.Tendsto u Filter.atTop (nhds a))\n    (hb : Filter.Tendsto u Filter.atTop (nhds b)) : a=b := by\n  exact tendsto_nhds_unique ha hb\n\n#print axioms uniqueLimit\nend GodelsEyeBaseline\n"
  },
  {
    "id": "probability",
    "declaration": "GodelsEyeBaseline.finiteAdditivity",
    "scope": "partial-model",
    "source": "import Mathlib\n\nopen scoped BigOperators\nopen Filter\n\nset_option warningAsError true\nnamespace GodelsEyeBaseline\n\ntheorem finiteAdditivity {ι Ω : Type*} [Fintype ι] [Fintype Ω]\n    (w : Ω → ℝ) (a : Ω → ℝ) (b : ι → Ω → ℝ)\n    (h : ∀ x, (∑ i, b i x) = 1) :\n    (∑ x, w x * a x) = ∑ i, ∑ x, w x * a x * b i x := by\n  rw [Finset.sum_comm]\n  apply Finset.sum_congr rfl\n  intro x hx\n  rw [← Finset.mul_sum, h x, mul_one]\n\n#print axioms finiteAdditivity\nend GodelsEyeBaseline\n"
  }
] as const
