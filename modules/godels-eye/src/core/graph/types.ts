import type { MathematicalObject } from '../mathematical/types';
export type DependencyKind = 'type-reference' | 'value-reference';
/** Edges point from prerequisite to dependent. */
export interface MathematicalEdge { id: string; source: string; target: string; kind: DependencyKind }
export interface MathematicalGraph { schemaVersion: 1; id: string; projectId: string; environmentHash: string; nodes: MathematicalObject[]; edges: MathematicalEdge[] }
export interface GraphPosition { nodeId: string; x: number; y: number }
export interface GraphLayout { graphId: string; algorithm: 'deductive' | 'namespace' | 'community' | 'manual'; positions: GraphPosition[] }
export interface GraphSelection { graphId: string; nodeIds: string[] }
export interface GraphRegion { id: string; graphId: string; name: string; description: string; nodeIds: string[]; authorId: string | null }
