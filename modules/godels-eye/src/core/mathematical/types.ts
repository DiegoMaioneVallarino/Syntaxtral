export type MathematicalKind = 'theorem' | 'definition' | 'axiom' | 'inductive' | 'constructor' | 'recursor' | 'opaque' | 'quotient';
export type MathematicalOrigin = 'fixture' | 'source-import' | 'lean-environment';
export type VerificationStatus = 'unchecked' | 'verified' | 'rejected';
export interface SourceReference { module: string; file: string | null; line: number | null; column: number | null; revision: string | null }
export interface MathematicalProvenance { origin: MathematicalOrigin; projectId: string; environmentHash: string | null; extractionId: string | null; source: SourceReference }
export interface FormalVerification { status: VerificationStatus; environmentHash: string | null; axioms: string[]; checkedAt: string | null }
export interface MathematicalObject { id: string; name: string; namespace: string; kind: MathematicalKind; type: string; universeParameters: string[]; hasValue: boolean; isStructure: boolean; isInstance: boolean; provenance: MathematicalProvenance; verification: FormalVerification }
