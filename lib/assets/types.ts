/** Shape of the per-destination `manifest.json` produced by `npm run build-manifest`. */
export interface ManifestFile {
  /** Path relative to the destination folder, identical in the bucket and on disk. */
  path: string;
  bytes: number;
  sha256: string;
}

export interface Manifest {
  routeId: string;
  /** Changes whenever any file changes, so a stale download can be detected. */
  version: string;
  totalBytes: number;
  files: ManifestFile[];
}

export type DownloadPhase = "absent" | "downloading" | "ready" | "failed";

export interface DownloadState {
  phase: DownloadPhase;
  /** 0-1. Meaningful only while `phase` is "downloading". */
  progress: number;
  /** Bytes on disk once ready, or the manifest total while downloading. */
  bytes: number;
  error?: string;
}
