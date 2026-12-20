export interface LeanDependency { name: string; revision: string | null; path: string | null; url: string | null }
export interface LeanEnvironment { toolchain: string; leanVersion: string | null; lakeVersion: string | null; environmentHash: string | null; dependencies: LeanDependency[] }
export interface LeanModule { name: string; sourcePath: string | null; compiledPath: string | null; imports: string[] }
export interface LeanProject { id: string; name: string; rootPath: string; revision: string | null; environment: LeanEnvironment; modules: LeanModule[] }
export type ExtractionStatus = 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
export interface ExtractionSession { id: string; projectId: string; status: ExtractionStatus; startedAt: string; finishedAt: string | null; extractedObjects: number; errors: string[] }
